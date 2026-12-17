import {useDelayedPlayback} from './useDelayedPlayback';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { pauseOtherAudios } from './audioFade';

let nextWidgetInstanceId = 1;

export function buildYouTubeEmbedUrl(
  videoId: string,
  widgetId: number,
  startSeconds?: number,
  cacheBust?: string,
  autoplay = true
): string {
  const params = new URLSearchParams({
    enablejsapi: '1',
    controls: '0',
    rel: '0',
    modestbranding: '1',
    iv_load_policy: '3',
    playsinline: '1',
    disablekb: '1',
    widgetid: String(widgetId),
  });
  if (cacheBust) {
    params.set('cb', cacheBust);
  }
  if (typeof window !== 'undefined' && window.location.origin) {
    params.set('origin', window.location.origin);
    params.set('forigin', window.location.href);
  }
  if (typeof document !== 'undefined' && document.referrer) {
    params.set('widget_referrer', document.referrer.substring(0, 256));
  }
  if (typeof startSeconds === 'number') {
    params.set('start', String(Math.max(0, Math.floor(startSeconds))));
    if (autoplay) {
      params.set('autoplay', '1');
    }
  }
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function createRefreshToken(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

type PendingPlayerAction =
  | { type: 'play'; seconds: number }
  | { type: 'playFromStart' }
  | { type: 'seekWithFade'; seconds: number }
  | { type: 'seekDirect'; seconds: number; shouldPlay: boolean };

export interface YouTubeWorkPlayerController {
  isLoading: boolean;
  playbackError?: string;
  videoId: string;
  iframeSrc: string;
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  handleLoad: () => void;
  isPlaying: boolean;
  isBuffering: boolean;
  isCoverVisible: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  seekDirectTo: (seconds: number) => void;
  seekWithFade: (seconds: number) => void;
  playFromStart: () => void;
  setUserVolume: (volumePercent: number) => void;
  toggleMute: () => void;
}

export interface YouTubeWorkPlayerOptions {
  startOffsetSeconds?: number;
  endTrimSeconds?: number;
  fadeOutLastSeconds?: number;
}

export function useYouTubeWorkPlayer(
  videoId: string,
  onPlayStart?: () => void,
  options?: YouTubeWorkPlayerOptions
): YouTubeWorkPlayerController {
  const startOffset = Math.max(0, options?.startOffsetSeconds ?? 0);
  const endTrim = Math.max(0, options?.endTrimSeconds ?? 0);
  const fadeOutLast = Math.max(0, options?.fadeOutLastSeconds ?? 0);
  const widgetIdRef = useRef<number>(0);
  if (widgetIdRef.current === 0) {
    widgetIdRef.current = nextWidgetInstanceId++;
  }

  const [iframeSrc, setIframeSrc] = useState<string>(() => buildYouTubeEmbedUrl(videoId, widgetIdRef.current, startOffset, undefined, false));
  const [playbackError,setPlaybackError]=useState<string|undefined>();
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [isCoverVisible, setIsCoverVisible] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(100);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const isReadyRef = useRef<boolean>(false);
  const hasStartedPlaybackRef = useRef<boolean>(false);
  const hasPlayedRef = useRef<boolean>(false);
  const playerStateRef = useRef<number>(-1);
  const wantPlayingRef = useRef<boolean>(false);
  const currentTimeRef = useRef<number>(startOffset);
  const durationRef = useRef<number>(0);
  const targetVolumeRef = useRef<number>(100);
  const isMutedRef = useRef<boolean>(false);
  const isFadingRef = useRef<boolean>(false);
  const fadeStartedAtRef = useRef<number | null>(null);
  const awaitingPostSeekPlayRef = useRef<boolean>(false);
  const pendingSeekTargetRef = useRef<number | null>(null);
  const pendingActionRef = useRef<PendingPlayerAction | null>(null);
  const pendingFallbackFadeRef = useRef<boolean>(false);
  const seekingGuardUntilRef = useRef<number>(0);
  const lastUserSeekAtRef = useRef<number>(0);
  const lastResetAtRef = useRef<number>(0);
  const lastTimeSyncSecRef = useRef<number>(startOffset);
  const lastTimeSyncAtRef = useRef<number>(0);
  const endFadeActiveRef = useRef<boolean>(false);
  const lastEndFadeVolRef = useRef<number | null>(null);

  const fadeIntervalRef = useRef<number | null>(null);
  const handshakeIntervalRef = useRef<number | null>(null);
  const playFallbackTimerRef = useRef<number | null>(null);

  const onPlayStartRef = useRef(onPlayStart);
  onPlayStartRef.current = onPlayStart;

  const clearPlayFallbackTimer = useCallback(() => {
    if (playFallbackTimerRef.current !== null) {
      window.clearTimeout(playFallbackTimerRef.current);
      playFallbackTimerRef.current = null;
    }
  }, []);

  const postCommand = useCallback((func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func,
          args,
          id: widgetIdRef.current,
          channel: 'widget',
        }),
        '*'
      );
    } catch {
      // Ignore if iframe is unmounted
    }
  }, []);

  const sendListeningHandshake = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        JSON.stringify({
          event: 'listening',
          id: widgetIdRef.current,
          channel: 'widget',
        }),
        '*'
      );
    } catch {
      // Ignore
    }
  }, []);

  const registerWidgetEvents = useCallback(() => {
    postCommand('addEventListener', ['onReady']);
    postCommand('addEventListener', ['onStateChange']);
    postCommand('addEventListener', ['onAutoplayBlocked']);
    postCommand('addEventListener', ['onError']);
  }, [postCommand]);

  const cancelFade = useCallback(
    (restoreVolume = true) => {
      if (fadeIntervalRef.current !== null) {
        window.clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }
      isFadingRef.current = false;
      fadeStartedAtRef.current = null;
      awaitingPostSeekPlayRef.current = false;
      if (restoreVolume) {
        postCommand('setVolume', [isMutedRef.current ? 0 : targetVolumeRef.current]);
      }
    },
    [postCommand]
  );

  const runFadeOutThen = useCallback(
    (onComplete: () => void, fadeDurationMs = 450) => {
      if (fadeIntervalRef.current !== null) {
        window.clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }

      if (
        playerStateRef.current !== 1 ||
        isMutedRef.current ||
        targetVolumeRef.current === 0
      ) {
        onComplete();
        return;
      }

      const startVol = targetVolumeRef.current;
      isFadingRef.current = true;
      const startedAt = performance.now();

      fadeIntervalRef.current = window.setInterval(() => {
        if (!wantPlayingRef.current || playerStateRef.current === 0) {
          cancelFade(true);
          return;
        }

        const elapsed = performance.now() - startedAt;
        const progress = Math.min(1, elapsed / fadeDurationMs);
        const eased = Math.pow(1 - progress, 1.4);
        postCommand('setVolume', [Math.round(startVol * eased)]);

        if (progress >= 1) {
          if (fadeIntervalRef.current !== null) {
            window.clearInterval(fadeIntervalRef.current);
            fadeIntervalRef.current = null;
          }
          postCommand('setVolume', [0]);
          onComplete();
        }
      }, 25);
    },
    [cancelFade, postCommand]
  );

  const startFadeIn = useCallback(
    (fadeDurationMs = 2200) => {
      if (fadeIntervalRef.current !== null) {
        window.clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }

      if (isMutedRef.current || targetVolumeRef.current === 0) {
        isFadingRef.current = false;
        fadeStartedAtRef.current = null;
        awaitingPostSeekPlayRef.current = false;
        postCommand('setVolume', [0]);
        return;
      }

      const targetVol = targetVolumeRef.current;
      isFadingRef.current = true;
      fadeStartedAtRef.current = null;
      postCommand('setVolume', [0]);

      const initiatedAt = performance.now();
      let sawBuffering = false;
      let lastSentVol = 0;

      fadeIntervalRef.current = window.setInterval(() => {
        const now = performance.now();
        const state = playerStateRef.current;

        if (!wantPlayingRef.current || state === 0) {
          cancelFade(true);
          return;
        }

        if (state !== 1) {
          if (state === 3) {
            sawBuffering = true;
          }
          // Keep volume at 0 until playback genuinely starts (never fade up during buffering)
          if (fadeStartedAtRef.current === null) {
            postCommand('setVolume', [0]);
          }
          if (now - initiatedAt > 15000) {
            cancelFade(true);
          }
          return;
        }

        if (fadeStartedAtRef.current === null) {
          const isPlayingPostSeek =
            sawBuffering || !awaitingPostSeekPlayRef.current || now - initiatedAt >= 400;

          if (isPlayingPostSeek) {
            awaitingPostSeekPlayRef.current = false;
            fadeStartedAtRef.current = now;
            postCommand('setVolume', [0]);
            lastSentVol = 0;
            return;
          } else {
            postCommand('setVolume', [0]);
            return;
          }
        }

        const elapsed = now - fadeStartedAtRef.current;
        const progress = Math.min(1, elapsed / fadeDurationMs);
        const eased = Math.pow(progress, 1.8);
        const nextVol = Math.round(targetVol * eased);
        if (nextVol !== lastSentVol || progress >= 1) {
          lastSentVol = nextVol;
          postCommand('setVolume', [nextVol]);
        }

        if (progress >= 1) {
          cancelFade(true);
        }
      }, 30);
    },
    [cancelFade, postCommand]
  );

  // Retry commands on the same frame: replacing it loses the phone's tap activation.
  const scheduleAutoplayFallback = useCallback(
    (_targetSeconds: number, _withFade: boolean) => {
      clearPlayFallbackTimer();
      const retry = () => {
        if (!wantPlayingRef.current || playerStateRef.current === 1) return;
        sendListeningHandshake();
        if (isReadyRef.current && playerStateRef.current !== 3) postCommand('playVideo');
        playFallbackTimerRef.current = window.setTimeout(retry, 700);
      };
      playFallbackTimerRef.current = window.setTimeout(retry, 700);
    },
    [clearPlayFallbackTimer, sendListeningHandshake, postCommand]
  );

  const executeReadyAction = useCallback(
    (action: PendingPlayerAction) => {
      setPlaybackError(undefined);
      if (action.type === 'seekWithFade') {
        const clamped = Math.max(startOffset, action.seconds);
        const performSeek = () => {
          lastUserSeekAtRef.current = performance.now();
          awaitingPostSeekPlayRef.current = true;
          pendingSeekTargetRef.current = clamped;
          postCommand('setVolume', [0]);
          if (hasStartedPlaybackRef.current) {
            postCommand('seekTo', [clamped, true]);
            postCommand('playVideo');
          } else {
            postCommand('seekTo', [clamped, true]);
          postCommand('playVideo');
            postCommand('setVolume', [0]);
          }
          startFadeIn(2200);
          scheduleAutoplayFallback(clamped, true);
        };

        if (hasStartedPlaybackRef.current && playerStateRef.current === 1) {
          pendingSeekTargetRef.current = null;
          runFadeOutThen(performSeek, 450);
        } else {
          performSeek();
        }
      } else if (action.type === 'playFromStart') {
        const wasPlaying = hasStartedPlaybackRef.current && playerStateRef.current === 1;
        if (wasPlaying) {
          pendingSeekTargetRef.current = null;
          runFadeOutThen(() => {
            lastUserSeekAtRef.current = performance.now();
            awaitingPostSeekPlayRef.current = true;
            pendingSeekTargetRef.current = startOffset;
            postCommand('setVolume', [0]);
            postCommand('seekTo', [startOffset, true]);
            postCommand('playVideo');
            startFadeIn(1400);
            scheduleAutoplayFallback(startOffset, true);
          }, 450);
        } else {
          cancelFade(true);
          pendingSeekTargetRef.current = startOffset;
          postCommand('setVolume', [isMutedRef.current ? 0 : targetVolumeRef.current]);
          if (hasStartedPlaybackRef.current) {
            postCommand('seekTo', [startOffset, true]);
            postCommand('playVideo');
          } else if (startOffset > 0) {
            postCommand('loadVideoById', [videoId, startOffset]);
          } else {
            postCommand('playVideo');
          }
          scheduleAutoplayFallback(startOffset, false);
        }
      } else if (action.type === 'play') {
        const resumeAt = Math.max(startOffset, action.seconds);
        cancelFade(true);
        postCommand('setVolume', [isMutedRef.current ? 0 : targetVolumeRef.current]);
        if (!hasStartedPlaybackRef.current && resumeAt > 0.5) {
          pendingSeekTargetRef.current = resumeAt;
          postCommand('seekTo', [resumeAt, true]);
          postCommand('playVideo');
        } else {
          postCommand('playVideo');
        }
        scheduleAutoplayFallback(resumeAt, false);
      } else if (action.type === 'seekDirect') {
        const clamped = Math.max(startOffset, action.seconds);
        if (action.shouldPlay) {
          cancelFade(true);
          pendingSeekTargetRef.current = clamped;
          postCommand('setVolume', [isMutedRef.current ? 0 : targetVolumeRef.current]);
          if (hasStartedPlaybackRef.current) {
            postCommand('seekTo', [clamped, true]);
            postCommand('playVideo');
          } else {
            postCommand('seekTo', [clamped, true]);
          postCommand('playVideo');
          }
          scheduleAutoplayFallback(clamped, false);
        } else if (hasStartedPlaybackRef.current) {
          postCommand('seekTo', [clamped, true]);
          postCommand('pauseVideo');
        }
      }
    },
    [
      videoId,
      startOffset,
      cancelFade,
      postCommand,
      runFadeOutThen,
      startFadeIn,
      scheduleAutoplayFallback,
    ]
  );

  const resetToOriginal = useCallback(() => {
    const now = performance.now();
    if (now - lastResetAtRef.current < 800) return;
    lastResetAtRef.current = now;

    clearPlayFallbackTimer();
    cancelFade(false);
    pendingFallbackFadeRef.current = false;
    pendingActionRef.current = null;
    pendingSeekTargetRef.current = null;
    wantPlayingRef.current = false;

    setIsCoverVisible(true);
    setIsPlaying(false);
    setIsBuffering(false);
    setCurrentTime(0);
    currentTimeRef.current = startOffset;
    lastTimeSyncSecRef.current = startOffset;
    lastTimeSyncAtRef.current = 0;
    endFadeActiveRef.current = false;
    lastEndFadeVolRef.current = null;

    postCommand('stopVideo');
    postCommand('pauseVideo');

    isReadyRef.current = false;
    hasStartedPlaybackRef.current = false;
    hasPlayedRef.current = false;
    playerStateRef.current = -1;
    setIframeSrc(
      buildYouTubeEmbedUrl(
        videoId,
        widgetIdRef.current,
        startOffset > 0 ? startOffset : undefined,
        createRefreshToken(),
        false
      )
    );
  }, [videoId, startOffset, cancelFade, clearPlayFallbackTimer, postCommand]);

  const startHandshakePolling = useCallback(() => {
    if (handshakeIntervalRef.current !== null) {
      window.clearInterval(handshakeIntervalRef.current);
      handshakeIntervalRef.current = null;
    }

    let attempts = 0;
    sendListeningHandshake();

    handshakeIntervalRef.current = window.setInterval(() => {
      attempts += 1;
      if (isReadyRef.current || attempts > 50) {
        if (handshakeIntervalRef.current !== null) {
          window.clearInterval(handshakeIntervalRef.current);
          handshakeIntervalRef.current = null;
        }
        return;
      }
      sendListeningHandshake();
    }, 200);
  }, [sendListeningHandshake]);

  // Poll listening handshake until the iframe widget channel responds
  useEffect(() => {
    if(!iframeSrc)return;
    startHandshakePolling();
    return () => {
      if (handshakeIntervalRef.current !== null) {
        window.clearInterval(handshakeIntervalRef.current);
        handshakeIntervalRef.current = null;
      }
    };
  }, [iframeSrc, startHandshakePolling]);

  // Listen to YouTube postMessage telemetry from this iframe
  useEffect(() => {
    const handleMessage = (ev: MessageEvent) => {
      if (!iframeRef.current || ev.source !== iframeRef.current.contentWindow) return;
      if (typeof ev.data !== 'string') return;

      let payload: {
        event?: string;
        info?: unknown;
      };
      try {
        payload = JSON.parse(ev.data);
      } catch {
        return;
      }

      if (!payload || typeof payload !== 'object') return;

      // YouTube sends `readyToListen` when its embed script finishes booting and is
      // ready to receive `{ event: "listening" }`. Must reply and keep polling until
      // `initialDelivery` / `onReady` arrives.
      if (payload.event === 'readyToListen') {
        sendListeningHandshake();
        return;
      }

      if (
        payload.event === 'initialDelivery' ||
        payload.event === 'alreadyInitialized' ||
        payload.event === 'onReady' ||
        payload.event === 'infoDelivery' ||
        payload.event === 'onStateChange'
      ) {
        if (handshakeIntervalRef.current !== null) {
          window.clearInterval(handshakeIntervalRef.current);
          handshakeIntervalRef.current = null;
        }

        if (payload.event === 'initialDelivery' || payload.event === 'alreadyInitialized') {
          registerWidgetEvents();
        }

        if (!isReadyRef.current) {
          isReadyRef.current = true;

          if (pendingFallbackFadeRef.current) {
            pendingFallbackFadeRef.current = false;
            awaitingPostSeekPlayRef.current = false;
            startFadeIn();
          }

          if (pendingActionRef.current) {
            const queued = pendingActionRef.current;
            pendingActionRef.current = null;
            executeReadyAction(queued);
          }
        }
      }

      if (payload.event === 'onAutoplayBlocked' || payload.event === 'onError') {
        clearPlayFallbackTimer();
        pendingActionRef.current = null;
        wantPlayingRef.current = false;
        cancelFade(true);
        setIsPlaying(false);
        setIsBuffering(false);
        setPlaybackError(payload.event === 'onAutoplayBlocked'
          ? 'Please tap the YouTube play button to start playback.'
          : 'YouTube could not play this recording. Please retry.');
        return;
      }
      const info = payload.info;
      let stateUpdate: number | undefined;

      if (payload.event === 'onStateChange' && typeof info === 'number') {
        stateUpdate = info;
      } else if (info && typeof info === 'object') {
        const infoObj = info as {
          playerState?: number;
          currentTime?: number;
          duration?: number;
          volume?: number;
          muted?: boolean;
          videoData?: { video_id?: string };
          videoUrl?: string;
        };

        const loadedId = infoObj.videoData?.video_id;
        if (typeof loadedId === 'string' && loadedId.length > 0 && loadedId !== videoId) {
          resetToOriginal();
          return;
        }

        if (typeof infoObj.videoUrl === 'string' && infoObj.videoUrl.length > 0) {
          try {
            const urlVideoId = new URL(infoObj.videoUrl).searchParams.get('v');
            if (urlVideoId && urlVideoId !== videoId) {
              resetToOriginal();
              return;
            }
          } catch {
            // Ignore malformed URL
          }
        }

        if (typeof infoObj.duration === 'number' && infoObj.duration > 0) {
          if (Math.abs(infoObj.duration - durationRef.current) > 0.5) {
            durationRef.current = infoObj.duration;
            setDuration(Math.max(0, infoObj.duration - startOffset - endTrim));
          }
        }

        if (typeof infoObj.playerState === 'number') {
          stateUpdate = infoObj.playerState;
        }

        if (typeof infoObj.currentTime === 'number' && infoObj.currentTime >= 0) {
          const msSinceSeek = performance.now() - lastUserSeekAtRef.current;
          const effectiveState =
            typeof stateUpdate === 'number' ? stateUpdate : playerStateRef.current;

          if (
            startOffset > 0 &&
            effectiveState === 1 &&
            infoObj.currentTime < startOffset - 0.35 &&
            msSinceSeek > 250
          ) {
            postCommand('seekTo', [startOffset, true]);
            pendingSeekTargetRef.current = null;
            lastUserSeekAtRef.current = performance.now();
          } else if (
            pendingSeekTargetRef.current !== null &&
            effectiveState === 1 &&
            msSinceSeek > 350
          ) {
            const target = pendingSeekTargetRef.current;
            const tolerance = target === startOffset && startOffset > 0 ? 1.5 : 4;
            if (Math.abs(infoObj.currentTime - target) > tolerance) {
              if (isFadingRef.current) {
                fadeStartedAtRef.current = null;
                awaitingPostSeekPlayRef.current = true;
                postCommand('setVolume', [0]);
              }
              postCommand('seekTo', [target, true]);
              pendingSeekTargetRef.current = null;
              lastUserSeekAtRef.current = performance.now();
            } else {
              pendingSeekTargetRef.current = null;
              awaitingPostSeekPlayRef.current = false;
            }
          }

          if (
            endTrim > 0 &&
            durationRef.current > startOffset + endTrim &&
            effectiveState === 1 &&
            infoObj.currentTime >= durationRef.current - endTrim &&
            msSinceSeek > 250
          ) {
            postCommand('setVolume', [0]);
            resetToOriginal();
            return;
          }

          if (msSinceSeek > 550) {
            const effectiveEnd =
              durationRef.current > startOffset + endTrim
                ? durationRef.current - endTrim
                : Infinity;
            const clampedRaw = Math.max(startOffset, Math.min(effectiveEnd, infoObj.currentTime));
            currentTimeRef.current = clampedRaw;
            lastTimeSyncSecRef.current = clampedRaw;
            lastTimeSyncAtRef.current = performance.now();
            setCurrentTime(Math.max(0, clampedRaw - startOffset));
          }
        }

        if (typeof infoObj.muted === 'boolean') {
          isMutedRef.current = infoObj.muted;
          setIsMuted(infoObj.muted);
        }
      }

      if (typeof stateUpdate === 'number') {
        const prevState = playerStateRef.current;
        playerStateRef.current = stateUpdate;

        if (stateUpdate === 1 || stateUpdate === 2 || stateUpdate === 3) {
          hasStartedPlaybackRef.current = true;
        }

        if (stateUpdate === 0) {
          resetToOriginal();
          return;
        }

        if (stateUpdate === 1) {
          setPlaybackError(undefined);
          hasPlayedRef.current = true;
          clearPlayFallbackTimer();
          if (isFadingRef.current && fadeStartedAtRef.current === null) {
            postCommand('setVolume', [0]);
          }
          awaitingPostSeekPlayRef.current = false;
          wantPlayingRef.current = true;
          lastTimeSyncSecRef.current = currentTimeRef.current;
          lastTimeSyncAtRef.current = performance.now();
          setIsPlaying(true);
          setIsBuffering(false);
          setIsCoverVisible(false);

          if (prevState !== 1) {
            pauseOtherAudios(iframeRef.current);
            onPlayStartRef.current?.();
          }
        } else if (stateUpdate === 3) {
          // Buffering is not successful playback; retain startup recovery.
          if (isFadingRef.current) {
            postCommand('setVolume', [0]);
          }
          if (wantPlayingRef.current) {
            setIsBuffering(true);
          }
          if (wantPlayingRef.current && prevState !== 3 && prevState !== 1) {
            pauseOtherAudios(iframeRef.current);
            onPlayStartRef.current?.();
          }
        } else if (stateUpdate === 2) {
          // A cued/paused notification during first load does not cancel the tap.
          // An explicit Pause already clears wantPlayingRef before sending its command.
          if (wantPlayingRef.current && !hasPlayedRef.current) {
            setIsBuffering(true);
            postCommand('playVideo');
            return;
          }
          clearPlayFallbackTimer();
          // Ignore momentary pause emitted during active seek while playing
          if (wantPlayingRef.current && performance.now() < seekingGuardUntilRef.current) {
            return;
          }
          wantPlayingRef.current = false;
          setIsCoverVisible(true);
          setIsPlaying(false);
          setIsBuffering(false);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [
    videoId,
    startOffset,
    endTrim,
    resetToOriginal,
    startFadeIn,
    clearPlayFallbackTimer,
    sendListeningHandshake,
    registerWidgetEvents,
    cancelFade,
    executeReadyAction,
    postCommand,
  ]);

  const pause = useCallback(() => {
    clearPlayFallbackTimer();
    pendingActionRef.current = null;
    pendingSeekTargetRef.current = null;
    wantPlayingRef.current = false;
    setIsCoverVisible(true);
    setIsPlaying(false);
    setIsBuffering(false);
    cancelFade(true);
    postCommand('pauseVideo');
  }, [cancelFade, clearPlayFallbackTimer, postCommand]);

  // Listen to synchronous cross-player pause events from pauseOtherAudios
  useEffect(() => {
    const handleCrossPause = (ev: Event) => {
      const customEv = ev as CustomEvent<{ except?: HTMLAudioElement | HTMLIFrameElement | null }>;
      if (customEv.detail?.except !== iframeRef.current && wantPlayingRef.current) {
        pause();
      }
    };
    window.addEventListener('fc-pause-other-youtube', handleCrossPause);
    return () => {
      window.removeEventListener('fc-pause-other-youtube', handleCrossPause);
    };
  }, [pause]);

  // Smoothly fade out audio over the final `fadeOutLast` seconds and stop cleanly at `endTrim`
  useEffect(() => {
    if ((fadeOutLast <= 0 && endTrim <= 0) || !isPlaying) {
      endFadeActiveRef.current = false;
      lastEndFadeVolRef.current = null;
      return;
    }

    const intervalId = window.setInterval(() => {
      if (playerStateRef.current !== 1 || isFadingRef.current) {
        return;
      }
      const totalDur = durationRef.current;
      const effectiveEnd = totalDur - endTrim;
      if (totalDur <= 0 || effectiveEnd <= startOffset || lastTimeSyncAtRef.current === 0) {
        return;
      }

      const elapsedSinceSync = Math.max(0, (performance.now() - lastTimeSyncAtRef.current) / 1000);
      const estTime = lastTimeSyncSecRef.current + elapsedSinceSync;
      const remaining = effectiveEnd - estTime;

      if (endTrim > 0 && remaining <= 0) {
        postCommand('setVolume', [0]);
        resetToOriginal();
        return;
      }

      if (fadeOutLast > 0 && !isMutedRef.current) {
        if (remaining <= fadeOutLast) {
          const ratio = Math.max(0, Math.min(1, remaining / fadeOutLast));
          const eased = Math.pow(ratio, 1.4);
          const nextVol = Math.round(targetVolumeRef.current * eased);
          endFadeActiveRef.current = true;
          if (nextVol !== lastEndFadeVolRef.current) {
            lastEndFadeVolRef.current = nextVol;
            postCommand('setVolume', [nextVol]);
          }
        } else if (endFadeActiveRef.current) {
          endFadeActiveRef.current = false;
          lastEndFadeVolRef.current = null;
          postCommand('setVolume', [targetVolumeRef.current]);
        }
      }
    }, 40);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [startOffset, endTrim, fadeOutLast, isPlaying, postCommand, resetToOriginal]);

  useEffect(() => {
    return () => {
      clearPlayFallbackTimer();
      cancelFade(false);
    };
  }, [cancelFade, clearPlayFallbackTimer]);

  const play = useCallback(() => {
    setPlaybackError(undefined);
    pauseOtherAudios(iframeRef.current);
    onPlayStartRef.current?.();
    wantPlayingRef.current = true;
    setIsBuffering(true);

    const resumeAt = Math.max(startOffset, currentTimeRef.current);
    const action: PendingPlayerAction = { type: 'play', seconds: resumeAt };

    if (isReadyRef.current) {
      executeReadyAction(action);
    } else {
      pendingActionRef.current = action;
      // Send during the original tap as well as replaying once the frame is ready.
      postCommand('playVideo');
      sendListeningHandshake();
      scheduleAutoplayFallback(resumeAt, false);
    }
  }, [startOffset, executeReadyAction, scheduleAutoplayFallback]);

  const togglePlay = useCallback(() => {
    if (wantPlayingRef.current || isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const seekDirectTo = useCallback(
    (displayedSeconds: number) => {
      const maxDur =
        durationRef.current > startOffset + endTrim
          ? durationRef.current - endTrim
          : durationRef.current > 0
            ? durationRef.current
            : Infinity;
      const clampedRaw = Math.max(startOffset, Math.min(maxDur, displayedSeconds + startOffset));
      lastUserSeekAtRef.current = performance.now();
      currentTimeRef.current = clampedRaw;
      lastTimeSyncSecRef.current = clampedRaw;
      lastTimeSyncAtRef.current = performance.now();
      setCurrentTime(Math.max(0, clampedRaw - startOffset));

      const shouldPlay = wantPlayingRef.current;
      if (shouldPlay) {
        seekingGuardUntilRef.current = performance.now() + 1200;
      }

      const action: PendingPlayerAction = {
        type: 'seekDirect',
        seconds: clampedRaw,
        shouldPlay,
      };

      if (isReadyRef.current) {
        executeReadyAction(action);
      } else if (shouldPlay) {
        pendingActionRef.current = action;
        scheduleAutoplayFallback(clampedRaw, false);
      }
    },
    [startOffset, endTrim, executeReadyAction, scheduleAutoplayFallback]
  );

  const seekWithFade = useCallback(
    (seconds: number) => {
      const maxDur =
        durationRef.current > startOffset + endTrim
          ? durationRef.current - endTrim
          : durationRef.current > 0
            ? durationRef.current
            : Infinity;
      const clampedRaw = Math.max(startOffset, Math.min(maxDur, seconds));
      pauseOtherAudios(iframeRef.current);
      onPlayStartRef.current?.();

      wantPlayingRef.current = true;
      lastUserSeekAtRef.current = performance.now();
      seekingGuardUntilRef.current = performance.now() + 2200;
      currentTimeRef.current = clampedRaw;
      lastTimeSyncSecRef.current = clampedRaw;
      lastTimeSyncAtRef.current = performance.now();
      setCurrentTime(Math.max(0, clampedRaw - startOffset));
      setIsBuffering(true);

      const action: PendingPlayerAction = { type: 'seekWithFade', seconds: clampedRaw };

      if (isReadyRef.current) {
        executeReadyAction(action);
      } else {
        pendingActionRef.current = action;
        scheduleAutoplayFallback(clampedRaw, true);
      }
    },
    [startOffset, endTrim, executeReadyAction, scheduleAutoplayFallback]
  );

  const playFromStart = useCallback(() => {
    pauseOtherAudios(iframeRef.current);
    onPlayStartRef.current?.();

    wantPlayingRef.current = true;
    lastUserSeekAtRef.current = performance.now();
    seekingGuardUntilRef.current = performance.now() + 2200;
    currentTimeRef.current = startOffset;
    setCurrentTime(0);
    setIsBuffering(true);

    const action: PendingPlayerAction = { type: 'playFromStart' };

    if (isReadyRef.current) {
      executeReadyAction(action);
    } else {
      pendingActionRef.current = action;
      scheduleAutoplayFallback(startOffset, false);
    }
  }, [startOffset, executeReadyAction, scheduleAutoplayFallback]);

  const setUserVolume = useCallback(
    (volumePercent: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(volumePercent)));
      cancelFade(false);
      targetVolumeRef.current = clamped;
      setVolume(clamped);

      if (clamped > 0 && isMutedRef.current) {
        isMutedRef.current = false;
        setIsMuted(false);
        postCommand('unMute');
      }
      postCommand('setVolume', [clamped]);
    },
    [cancelFade, postCommand]
  );

  const toggleMute = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (nextMuted) {
      cancelFade(false);
      postCommand('mute');
      postCommand('setVolume', [0]);
    } else {
      const restored = targetVolumeRef.current > 0 ? targetVolumeRef.current : 100;
      targetVolumeRef.current = restored;
      setVolume(restored);
      postCommand('unMute');
      postCommand('setVolume', [restored]);
    }
  }, [cancelFade, postCommand]);

  const handleLoad = useCallback(() => {
    if(!iframeSrc)return;
    if (!isReadyRef.current) {
      startHandshakePolling();
    }
  }, [iframeSrc, startHandshakePolling]);

  // A buffering response must never leave the interface loading indefinitely.
  useEffect(()=>{
    if(!isBuffering)return;
    const timeout=window.setTimeout(()=>{
      pause();
      setPlaybackError('Playback did not start. Please retry.');
    },15000);
    return()=>window.clearTimeout(timeout);
  },[isBuffering,pause]);

  return useDelayedPlayback({
    playbackError,
    videoId,
    iframeSrc,
    iframeRef,
    handleLoad,
    isPlaying,
    isBuffering,
    isCoverVisible,
    currentTime,
    duration,
    volume,
    isMuted,
    play,
    pause,
    togglePlay,
    seekDirectTo,
    seekWithFade,
    playFromStart,
    setUserVolume,
    toggleMute,
  });
}
