import React from 'react';
import { MARQUEE_PHRASES } from '../data/crevello';

const AsteriskMark: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[0.72em] h-[0.72em] shrink-0 text-[#FFC400] mx-6 sm:mx-9"
    aria-hidden="true"
  >
    <path
      d="M12 2V22M3.34 7L20.66 17M20.66 7L3.34 17"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="butt"
    />
  </svg>
);

const MarqueeGroup: React.FC<{ duplicate?: boolean }> = ({
  duplicate = false,
}) => (
  <div
    className="flex items-center shrink-0 pr-0"
    aria-hidden={duplicate ? 'true' : undefined}
  >
    {/* Repeat sequence twice per group so ultra-wide displays stay completely filled */}
    {[0, 1].map((copyIdx) => (
      <div key={copyIdx} className="flex items-center shrink-0">
        {MARQUEE_PHRASES.map((phrase, idx) => (
          <span
            key={`${copyIdx}-${idx}`}
            className="inline-flex items-center shrink-0 whitespace-nowrap text-[clamp(1.35rem,2.6vw,2.2rem)] font-bold uppercase tracking-[0.04em] text-[#F7F7F2] leading-none"
          >
            <span>{phrase}</span>
            <AsteriskMark />
          </span>
        ))}
      </div>
    ))}
  </div>
);

export const Marquee: React.FC = () => {
  return (
    <section
      aria-label="Core capabilities ticker"
      className="marquee-wrapper relative w-full bg-[#151515] border-y border-[#252525] overflow-hidden py-5 sm:py-6 select-none"
    >
      <div className="sr-only">
        Strategy, Digital Solutions, Marketing, AI and Automation.
      </div>
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup duplicate />
      </div>
    </section>
  );
};
