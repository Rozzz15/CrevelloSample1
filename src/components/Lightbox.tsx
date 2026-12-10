import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { LightboxItem } from '../data/content';
import { SmartImage } from './SmartImage';

interface LightboxProps {
  items: LightboxItem[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = items.length > 0 && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'Tab' && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], video, [tabindex]:not([tabindex="-1"])'
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, activeIndex, hasMultiple, items.length, onClose, onChangeIndex]);

  if (!isOpen || !current) return null;

  const isPortrait = current.height > current.width;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${current.title} — ${current.category}`}
      data-surface="dark"
      className="fixed inset-0 z-[180] bg-[#141516]/98 text-[#F7F7F7] flex flex-col justify-between p-4 sm:p-8 overflow-y-auto"
    >
      {/* Header bar */}
      <div className="flex items-start sm:items-center justify-between gap-4 border-b border-[#F7F7F7]/15 pb-4 shrink-0">
        <div className="min-w-0">
          <p className="type-label text-[#C9A85C] text-[11px]">{current.category}</p>
          <h3 className="font-display text-lg sm:text-2xl font-semibold text-[#F7F7F7] mt-1 truncate">
            {current.title}
          </h3>
          {current.subtitle && (
            <p className="text-xs sm:text-sm text-[#F7F7F7]/70 mt-0.5">{current.subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {current.externalUrl && (
            <a
              href={current.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 border border-[#C9A85C] text-[#C9A85C] hover:bg-[#C9A85C] hover:text-[#141516] type-label text-[11px] transition-colors"
            >
              <span>{current.externalLabel || 'Visit Site'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <span className="type-label text-[11px] text-[#F7F7F7]/70 tabular-nums px-2">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close exhibition viewer"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#F7F7F7]/25 text-[#F7F7F7] hover:border-[#C9A85C] hover:text-[#C9A85C] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-5 min-h-[260px]"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous item"
            className="hidden md:inline-flex items-center justify-center w-12 h-12 border border-[#F7F7F7]/25 text-[#F7F7F7] hover:border-[#C9A85C] hover:bg-[#C9A85C] hover:text-[#141516] transition-colors shrink-0 mr-6 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 stroke-[1.5]" />
          </button>
        )}

        <div
          key={current.id}
          className={`relative flex items-center justify-center border border-[#F7F7F7]/15 bg-[#141516] overflow-hidden ${
            isPortrait
              ? 'max-h-[70svh] max-w-[90vw] sm:max-w-[540px]'
              : 'max-h-[70svh] max-w-[1180px] w-full'
          }`}
        >
          {current.type === 'video' && current.videoUrl ? (
            <video
              key={current.videoUrl}
              src={current.videoUrl}
              poster={current.src}
              controls
              playsInline
              autoPlay
              className="max-h-[70svh] w-auto max-w-full object-contain bg-[#141516]"
            >
              Your browser does not support embedded video playback.
            </video>
          ) : (
            <SmartImage
              src={current.src}
              avif={current.avif}
              fallback={current.fallback}
              alt={current.alt}
              width={current.width}
              height={current.height}
              loading="eager"
              className="flex items-center justify-center max-h-[70svh] w-full"
              imgClassName="max-h-[70svh] w-auto max-w-full object-contain"
            />
          )}
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next item"
            className="hidden md:inline-flex items-center justify-center w-12 h-12 border border-[#F7F7F7]/25 text-[#F7F7F7] hover:border-[#C9A85C] hover:bg-[#C9A85C] hover:text-[#141516] transition-colors shrink-0 ml-6 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5 stroke-[1.5]" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail / Controls Strip */}
      <div className="border-t border-[#F7F7F7]/15 pt-4 flex items-center justify-between gap-4 shrink-0">
        {hasMultiple ? (
          <>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
              {items.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeIndex(i)}
                  aria-label={`View slide ${i + 1}: ${item.title}`}
                  aria-current={i === activeIndex ? 'true' : undefined}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                    i === activeIndex
                      ? 'border-[#C9A85C] opacity-100 scale-100'
                      : 'border-[#F7F7F7]/20 opacity-45 hover:opacity-85'
                  }`}
                >
                  <img
                    src={item.src}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  {item.type === 'video' && (
                    <span className="absolute inset-0 flex items-center justify-center bg-[#141516]/40 text-[9px] font-display font-bold text-[#C9A85C]">
                      ▶
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="flex md:hidden items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous item"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#F7F7F7]/25"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next item"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#F7F7F7]/25"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <p className="type-label text-[11px] text-[#F7F7F7]/55">
            Press Esc to close exhibition view
          </p>
        )}
      </div>
    </div>
  );
};
