import React, { useState, useRef, useEffect, useContext } from 'react';
import { InAboutPopup } from './ReadOnPopup';
import { Volume2 } from 'lucide-react';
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
  const inContext = useContext(InAboutPopup);
  return (
    <section id={id} className="mt-10 scroll-mt-20">
      {!inContext && <div data-inline-work-overview className="flex items-center gap-2.5 pt-2">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-950 tracking-tight">
          Work notes
        </h3>
      </div>}

      <div className="my-5 font-serif font-normal text-stone-900 text-lg sm:text-xl leading-relaxed space-y-4 text-left">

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
