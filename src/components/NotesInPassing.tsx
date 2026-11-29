import React, { useState, useRef, useEffect } from 'react';
import { BookOpen, PenLine, Volume2 } from 'lucide-react';
import { HolePunchMargin } from './HolePunchMargin';
import { ListenToItAllLink } from './ListenToItAllLink';

export interface NoteTimestampProps {
  label: string;
  onClick: () => void;
}

export const NoteTimestamp: React.FC<NoteTimestampProps> = ({ label, onClick }) => {
  const [isActive, setIsActive] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsActive(true);
    onClick();
    timeoutRef.current = setTimeout(() => {
      setIsActive(false);
    }, 2400);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center gap-1 ml-1.5 px-1.5 py-0.5 rounded font-mono text-sm sm:text-base font-semibold transition-colors cursor-pointer align-baseline ${
        isActive
          ? 'bg-amber-200/90 text-amber-950 ring-1 ring-amber-800'
          : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-800/30'
      }`}
      title={`Jump to ${label} in the recording`}
    >
      <Volume2 className="w-3.5 h-3.5 text-amber-900 shrink-0" />
      <span>{label}</span>
    </button>
  );
};

export interface NotesListenTarget {
  targetId: string;
  onPlayFromStart?: () => void;
  isPlaying?: boolean;
  label?: string;
}

interface NotesInPassingProps {
  id?: string;
  listenTargets?: NotesListenTarget[];
  children: React.ReactNode;
}

export const NotesInPassing: React.FC<NotesInPassingProps> = ({
  id,
  listenTargets = [],
  children,
}) => {
  return (
    <section id={id} className="mt-10 scroll-mt-20">
      <div className="flex items-center gap-2.5 pt-2">
        <h3 className="font-serif italic text-xl sm:text-2xl font-bold text-amber-950 tracking-tight">
          Some notes in passing ...
        </h3>
        <span className="inline-flex items-center text-amber-900" aria-label="Book with pen">
          <BookOpen className="w-5 h-5 text-amber-900" />
          <PenLine className="w-4 h-4 text-amber-800 -ml-1" />
        </span>
      </div>

      <div className="my-5 relative bg-white border border-stone-300 rounded-md shadow-sm font-serif font-normal text-stone-900 text-lg sm:text-xl leading-relaxed pl-12 sm:pl-16 pr-5 sm:pr-7 py-5 sm:py-6 space-y-4 text-left overflow-hidden">
        <HolePunchMargin />
        <div
          className="absolute left-8 sm:left-10 -top-1 -bottom-1 w-[1.5px] bg-amber-800/40 pointer-events-none"
          aria-hidden="true"
        />

        {children}

        {listenTargets.length === 1 && (
          <ListenToItAllLink
            targetId={listenTargets[0].targetId}
            onPlayFromStart={listenTargets[0].onPlayFromStart}
            isPlaying={listenTargets[0].isPlaying}
            label={listenTargets[0].label}
          />
        )}

        {listenTargets.length > 1 && (
          <div className="pt-3 mt-2 border-t border-stone-200/80 flex flex-wrap items-center gap-x-6 gap-y-2">
            {listenTargets.map((target) => (
              <ListenToItAllLink
                key={target.targetId}
                targetId={target.targetId}
                onPlayFromStart={target.onPlayFromStart}
                isPlaying={target.isPlaying}
                label={target.label}
                hideDivider
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
