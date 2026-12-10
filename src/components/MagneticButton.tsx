import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, isFinePointer, prefersReducedMotion, MOTION } from '../lib/motion';

interface MagneticButtonProps {
  label: string;
  hoverLabel?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: 'on-dark' | 'solid-gold' | 'on-gold';
  external?: boolean;
  className?: string;
  cursorLabel?: string;
  ariaLabel?: string;
  strength?: number; // max px offset (6..12)
  icon?: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  label,
  hoverLabel,
  href,
  onClick,
  variant = 'on-dark',
  external = false,
  className = '',
  cursorLabel = 'Open',
  ariaLabel,
  strength = 9,
  icon,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapperRef.current || prefersReducedMotion() || !isFinePointer()) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const maxOffset = Math.min(Math.max(strength, 6), 12);

    gsap.to(wrapperRef.current, {
      x: relX * maxOffset,
      y: relY * maxOffset,
      duration: 0.35,
      ease: MOTION.ease.primary,
      overwrite: 'auto',
    });

    if (innerRef.current) {
      gsap.to(innerRef.current, {
        x: relX * (maxOffset * 0.35),
        y: relY * (maxOffset * 0.35),
        duration: 0.35,
        ease: MOTION.ease.primary,
        overwrite: 'auto',
      });
    }
  };

  const handleMouseLeave = () => {
    if (!wrapperRef.current || prefersReducedMotion()) return;
    gsap.to(wrapperRef.current, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: MOTION.ease.expo,
      overwrite: 'auto',
    });
    if (innerRef.current) {
      gsap.to(innerRef.current, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: MOTION.ease.expo,
        overwrite: 'auto',
      });
    }
  };

  const variantClass =
    variant === 'solid-gold'
      ? 'cta-sweep--solid-gold'
      : variant === 'on-gold'
      ? 'cta-sweep--on-gold'
      : 'cta-sweep--on-dark';

  const content = (
    <span ref={innerRef} className="inline-flex items-center justify-between gap-5 w-full">
      <span className="cta-sweep-label">
        <span>{label}</span>
        <span aria-hidden="true">{hoverLabel || label}</span>
      </span>
      <span className="cta-arrow" aria-hidden="true">
        {icon || <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />}
      </span>
    </span>
  );

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block will-change-transform"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={ariaLabel || label}
          data-cursor={cursorLabel}
          className={`cta-sweep ${variantClass} ${className}`}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel || label}
          data-cursor={cursorLabel}
          className={`cta-sweep ${variantClass} ${className}`}
        >
          {content}
        </button>
      )}
    </div>
  );
};
