import React from 'react';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
  sizeClass?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  inverted = false,
  sizeClass = 'text-2xl',
}) => {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold tracking-[-0.045em] leading-none select-none ${sizeClass} ${
        inverted ? 'text-[#F7F7F2]' : 'text-[#151515]'
      } ${className}`}
    >
      <span>crevello</span>
      <span
        className="inline-block rounded-full bg-[#FFC400] ml-[0.04em] translate-y-[-0.02em]"
        style={{
          width: '0.22em',
          height: '0.22em',
        }}
        aria-hidden="true"
      />
      <span className="sr-only">.</span>
    </span>
  );
};
