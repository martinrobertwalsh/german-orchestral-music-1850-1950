import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ArchivalImageModalProps {
  src: string;
  title?: React.ReactNode;
  alt?: string;
  onClose: () => void;
  zIndexClass?: string;
  imgClassName?: string;
  children?: React.ReactNode;
}

export const ArchivalImageModal: React.FC<ArchivalImageModalProps> = ({
  src,
  title,
  alt,
  onClose,
  zIndexClass = 'z-[60]',
  imgClassName = '',
  children,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 ${zIndexClass} bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white border-2 border-[#765B37] rounded-lg max-w-4xl w-auto min-w-[min(90vw,22rem)] max-h-[92vh] flex flex-col overflow-hidden shadow-2xl relative cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-stone-200 shrink-0 gap-3">
          <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900 text-left min-w-0 truncate">
            {title || ''}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-3 flex-1 bg-stone-50/40">
          <div className="rounded border border-stone-200 bg-[#FAF8F5] overflow-hidden flex justify-center">
            <img
              src={src}
              alt={alt || (typeof title === 'string' ? title : 'Archival document')}
              referrerPolicy="no-referrer"
              className={`max-w-full w-auto h-auto max-h-[78vh] object-contain mx-auto ${imgClassName}`.trim()}
            />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};
