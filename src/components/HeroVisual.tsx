import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

export const HeroVisual: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  // Subtle multi-plane parallax offsets
  const layer1X = useTransform(smoothX, [-1, 1], [-10, 10]);
  const layer1Y = useTransform(smoothY, [-1, 1], [-10, 10]);
  const layer2X = useTransform(smoothX, [-1, 1], [14, -14]);
  const layer2Y = useTransform(smoothY, [-1, 1], [14, -14]);
  const layer3X = useTransform(smoothX, [-1, 1], [-18, 18]);
  const layer3Y = useTransform(smoothY, [-1, 1], [-18, 18]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-square max-w-[520px] mx-auto lg:ml-auto lg:mr-0 select-none"
      aria-label="Abstract geometric diagram representing Crevello connecting strategy, digital technology, marketing, and AI automation"
      role="img"
    >
      {/* Background drafting square frame */}
      <div className="absolute inset-0 border border-[#151515]/12 bg-[#EFEFE8]/55">
        {/* Corner precision registration ticks */}
        <span className="absolute -top-px -left-px w-4 h-px bg-[#151515]" />
        <span className="absolute -top-px -left-px w-px h-4 bg-[#151515]" />
        <span className="absolute -top-px -right-px w-4 h-px bg-[#151515]" />
        <span className="absolute -top-px -right-px w-px h-4 bg-[#151515]" />
        <span className="absolute -bottom-px -left-px w-4 h-px bg-[#151515]" />
        <span className="absolute -bottom-px -left-px w-px h-4 bg-[#151515]" />
        <span className="absolute -bottom-px -right-px w-4 h-px bg-[#151515]" />
        <span className="absolute -bottom-px -right-px w-px h-4 bg-[#151515]" />
      </div>

      {/* Top perimeter technical metadata */}
      <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-[#929292]">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-[#FFC400]" />
          SYS.04 // CONNECTED
        </span>
        <span className="tabular-nums-strict">43.85°N · 79.02°W</span>
      </div>

      {/* Bottom perimeter technical metadata */}
      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-[#929292]">
        <span>AJAX / PICKERING</span>
        <span>EST. ONTARIO</span>
      </div>

      {/* Architectural SVG Composition */}
      <svg
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full z-10 overflow-visible"
      >
        {/* Static drafting grid crosshairs */}
        <line
          x1="240"
          y1="40"
          x2="240"
          y2="440"
          stroke="#151515"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="40"
          y1="240"
          x2="440"
          y2="240"
          stroke="#151515"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="88"
          y1="88"
          x2="392"
          y2="392"
          stroke="#151515"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <line
          x1="392"
          y1="88"
          x2="88"
          y2="392"
          stroke="#151515"
          strokeOpacity="0.06"
          strokeWidth="1"
        />

        {/* Layer 1: Outer orbital calibration ring */}
        <motion.g
          style={{
            x: layer1X,
            y: layer1Y,
            transformOrigin: '240px 240px',
            transformBox: 'view-box',
          }}
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 68, repeat: Infinity, ease: 'linear' }
          }
          initial={{ rotate: 0 }}
        >
          <circle
            cx="240"
            cy="240"
            r="168"
            stroke="#151515"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          {/* Segmented bold arc accent */}
          <path
            d="M 240 72 A 168 168 0 0 1 398 182"
            stroke="#151515"
            strokeWidth="2.5"
            strokeLinecap="butt"
          />
          <path
            d="M 102 336 A 168 168 0 0 1 78 198"
            stroke="#FFC400"
            strokeWidth="3.5"
            strokeLinecap="butt"
          />
          {/* Compass tick marks around outer circle */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const inner = i % 3 === 0 ? 159 : 163;
            const outer = 168;
            return (
              <line
                key={i}
                x1={240 + inner * Math.cos(angle)}
                y1={240 + inner * Math.sin(angle)}
                x2={240 + outer * Math.cos(angle)}
                y2={240 + outer * Math.sin(angle)}
                stroke="#151515"
                strokeOpacity={i % 3 === 0 ? 0.5 : 0.2}
                strokeWidth="1"
              />
            );
          })}
        </motion.g>

        {/* Layer 2: Interlocking geometric architectural rectangles & arc */}
        <motion.g
          style={{ x: layer2X, y: layer2Y }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Large tilted wireframe square representing structure */}
          <motion.rect
            x="148"
            y="148"
            width="184"
            height="184"
            stroke="#151515"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 92, repeat: Infinity, ease: 'linear' }
            }
            style={{ transformOrigin: '240px 240px', transformBox: 'view-box' }}
          />

          {/* Crevello C mark (transparent background cut from C.jpg) */}
          <motion.image
            href={`${import.meta.env.BASE_URL}images/c-mark.png`}
            x="152"
            y="144"
            width="176"
            height="192"
            preserveAspectRatio="xMidYMid meet"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '240px 240px', transformBox: 'view-box' }}
          />

          {/* Secondary thin offset arc */}
          <path
            d="M 240 124 A 116 116 0 0 1 356 240"
            stroke="#151515"
            strokeWidth="1.2"
            strokeOpacity="0.35"
            strokeDasharray="6 4"
          />
        </motion.g>

        {/* Layer 3: Precision Amber fulcrum & connected vectors */}
        <motion.g
          style={{ x: layer3X, y: layer3Y }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Connection vector rays from fulcrum to 4 cardinal points */}
          <line
            x1="240"
            y1="240"
            x2="240"
            y2="112"
            stroke="#151515"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <line
            x1="240"
            y1="240"
            x2="358"
            y2="240"
            stroke="#151515"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <line
            x1="240"
            y1="240"
            x2="240"
            y2="368"
            stroke="#151515"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <line
            x1="240"
            y1="240"
            x2="122"
            y2="240"
            stroke="#151515"
            strokeWidth="1"
            strokeOpacity="0.4"
          />

          {/* Electric Amber solid accent block / period fulcrum */}
          <motion.circle
            cx="296"
            cy="240"
            r="26"
            fill="#FFC400"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.72,
              type: 'spring',
              stiffness: 260,
              damping: 20,
            }}
          />

          {/* Crisp center ink pin */}
          <circle cx="240" cy="240" r="6" fill="#151515" />
          <circle
            cx="240"
            cy="240"
            r="14"
            stroke="#151515"
            strokeWidth="1"
            strokeOpacity="0.5"
          />

          {/* Subtle breathing pulse halo on the amber dot */}
          {!prefersReducedMotion && (
            <motion.circle
              cx="296"
              cy="240"
              r="26"
              stroke="#FFC400"
              strokeWidth="1.5"
              fill="none"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 1.75, opacity: 0 }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              style={{ transformOrigin: '296px 240px', transformBox: 'view-box' }}
            />
          )}

          {/* Cardinal discipline nodes */}
          {/* Top: Strategy */}
          <g transform="translate(240, 108)">
            <rect
              x="-4"
              y="-4"
              width="8"
              height="8"
              fill="#151515"
              transform="rotate(45)"
            />
            <text
              y="-14"
              textAnchor="middle"
              fill="#151515"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.16em"
            >
              STRATEGY
            </text>
          </g>

          {/* Right: Digital */}
          <g transform="translate(362, 240)">
            <rect x="-4" y="-4" width="8" height="8" fill="#151515" />
            <text
              x="12"
              y="3.5"
              textAnchor="start"
              fill="#151515"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.16em"
            >
              TECH
            </text>
          </g>

          {/* Bottom: Marketing */}
          <g transform="translate(240, 372)">
            <circle r="4" fill="#151515" />
            <text
              y="20"
              textAnchor="middle"
              fill="#151515"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.16em"
            >
              MARKETING
            </text>
          </g>

          {/* Left: AI & Automation */}
          <g transform="translate(118, 240)">
            <circle r="4" fill="#F7F7F2" stroke="#151515" strokeWidth="2" />
            <text
              x="-12"
              y="3.5"
              textAnchor="end"
              fill="#151515"
              fontSize="10"
              fontWeight="700"
              letterSpacing="0.16em"
            >
              AI
            </text>
          </g>
        </motion.g>
      </svg>
    </div>
  );
};
