import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  GALLERY_PLATES,
  WORK_CATEGORIES,
  type GalleryPlate,
  type LightboxItem,
  type WorkCategoryKey,
} from '../data/content';
import { gsap, ScrollTrigger, prefersReducedMotion, MOTION } from '../lib/motion';
import { SmartImage } from './SmartImage';

interface SelectedWorkProps {
  onOpenLightbox: (items: LightboxItem[], index?: number) => void;
  onScrollToY: (y: number) => void;
}

const CATEGORY_JUMP_INDICES: { label: string; plateIndex: number }[] = [
  { label: 'Commercial & Ads', plateIndex: 0 },
  { label: 'Campaign Strategy', plateIndex: 3 },
  { label: 'Infographics', plateIndex: 4 },
  { label: 'Photography', plateIndex: 5 },
];

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onOpenLightbox, onScrollToY }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activePlateIdx, setActivePlateIdx] = useState(0);
  const [mobileFilter, setMobileFilter] = useState<WorkCategoryKey>('All');
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    setIsReducedMotion(prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const pinEl = pinContainerRef.current;
      const trackEl = trackRef.current;
      if (!pinEl || !trackEl) return;

      const getScrollDistance = () => {
        const totalWidth = trackEl.scrollWidth;
        const viewportWidth = window.innerWidth;
        return Math.max(0, totalWidth - viewportWidth + 64);
      };

      const tween = gsap.to(trackEl, {
        x: () => -getScrollDistance(),
        ease: MOTION.ease.linear,
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${Math.max(getScrollDistance() * 0.88, 1200)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const idx = Math.min(
              GALLERY_PLATES.length - 1,
              Math.floor(self.progress * GALLERY_PLATES.length)
            );
            setActivePlateIdx(idx);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger || null;

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        scrollTriggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const handleJumpToPlate = (plateIndex: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const progress =
      GALLERY_PLATES.length > 1 ? plateIndex / (GALLERY_PLATES.length - 1) : 0;
    const targetY = st.start + (st.end - st.start) * progress;
    onScrollToY(targetY);
  };

  const renderDesktopPlateVisual = (plate: GalleryPlate) => {
    switch (plate.layout) {
      case 'cinema-wide': {
        const item = plate.items[0];
        return (
          <button
            type="button"
            onClick={() => onOpenLightbox(plate.items, 0)}
            data-cursor="Play"
            aria-label={`Play ${item.title}`}
            className="group relative block w-full h-full overflow-hidden border border-[#C9A85C]/30 bg-[#141516] cursor-pointer text-left"
          >
            <SmartImage
              src={item.src}
              avif={item.avif}
              fallback={item.fallback}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="72vw"
              className="block w-full h-full"
              imgClassName="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-[#141516]/25 group-hover:bg-[#141516]/10 transition-colors duration-300" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#141516]/88 border border-[#C9A85C]/60 text-[#F7F7F7] type-label text-[10px]">
                <Play className="w-3 h-3 fill-[#C9A85C] text-[#C9A85C]" aria-hidden="true" />
                <span>Watch Film &mdash; {item.duration}</span>
              </span>
              <span className="hidden sm:inline-block type-label text-[10px] text-[#F7F7F7] bg-[#141516]/75 px-3 py-1.5">
                16:9 Commercial Production
              </span>
            </div>
          </button>
        );
      }

      case 'reel-triptych': {
        const featured = plate.items.slice(0, 3);
        return (
          <div className="grid grid-cols-3 gap-5 h-full">
            {featured.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(plate.items, i)}
                data-cursor="Play"
                aria-label={`Play ${item.title}`}
                className={`group relative block w-full h-full overflow-hidden border border-[#F7F7F7]/18 bg-[#141516] cursor-pointer text-left ${
                  i === 1 ? 'translate-y-3' : ''
                }`}
              >
                <SmartImage
                  src={item.src}
                  fallback={item.fallback}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="24vw"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#141516]/92 via-[#141516]/45 to-transparent flex items-end justify-between gap-2">
                  <span className="font-display text-xs font-medium text-[#F7F7F7] truncate">
                    {item.title}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-display text-[#C9A85C] shrink-0 tabular-nums">
                    <Play className="w-2.5 h-2.5 fill-[#C9A85C]" aria-hidden="true" />
                    {item.duration}
                  </span>
                </div>
              </button>
            ))}
          </div>
        );
      }

      case 'editorial-diptych': {
        const [a, b, c] = plate.items;
        return (
          <div className="grid grid-cols-12 gap-5 h-full items-stretch">
            <button
              type="button"
              onClick={() => onOpenLightbox(plate.items, 0)}
              data-cursor="View"
              aria-label={`Inspect ${a.title}`}
              className="group col-span-6 relative overflow-hidden border border-[#C9A85C]/30 bg-[#141516] cursor-pointer"
            >
              <SmartImage
                src={a.src}
                avif={a.avif}
                fallback={a.fallback}
                alt={a.alt}
                width={a.width}
                height={a.height}
                sizes="34vw"
                className="block w-full h-full"
                imgClassName="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </button>
            <div className="col-span-6 grid grid-rows-2 gap-5 h-full">
              {[b, c].map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(plate.items, idx + 1)}
                  data-cursor="View"
                  aria-label={`Inspect ${item.title}`}
                  className="group relative overflow-hidden border border-[#F7F7F7]/18 bg-[#141516] cursor-pointer"
                >
                  <SmartImage
                    src={item.src}
                    fallback={item.fallback}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="30vw"
                    className="block w-full h-full"
                    imgClassName="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </button>
              ))}
            </div>
          </div>
        );
      }

      case 'strategy-spread': {
        const [brief, red, mono, vid] = plate.items;
        return (
          <div className="grid grid-cols-12 gap-5 h-full">
            <button
              type="button"
              onClick={() => onOpenLightbox(plate.items, 0)}
              data-cursor="View"
              aria-label={`Inspect ${brief.title}`}
              className="group col-span-5 relative overflow-hidden border border-[#C9A85C]/40 bg-[#141516] cursor-pointer"
            >
              <SmartImage
                src={brief.src}
                fallback={brief.fallback}
                alt={brief.alt}
                width={brief.width}
                height={brief.height}
                sizes="30vw"
                className="block w-full h-full"
                imgClassName="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#141516]/90 border border-[#C9A85C]/50 type-label text-[9px] text-[#C9A85C]">
                Sample Document
              </span>
            </button>
            <div className="col-span-7 grid grid-cols-3 gap-4 h-full">
              {[red, mono, vid].map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(plate.items, idx + 1)}
                  data-cursor={item.type === 'video' ? 'Play' : 'View'}
                  aria-label={`Inspect ${item.title}`}
                  className="group relative overflow-hidden border border-[#F7F7F7]/18 bg-[#141516] cursor-pointer"
                >
                  <SmartImage
                    src={item.src}
                    fallback={item.fallback}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="18vw"
                    className="block w-full h-full"
                    imgClassName="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                  {item.type === 'video' && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-1 bg-[#141516]/85 text-[#C9A85C] type-label text-[9px]">
                      <Play className="w-2.5 h-2.5 fill-[#C9A85C]" aria-hidden="true" />
                      {item.duration}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        );
      }

      case 'infographic-series': {
        const showcaseIndices = [0, 1, 3, 7];
        return (
          <div className="grid grid-cols-4 gap-4 h-full items-center">
            {showcaseIndices.map((itemIdx, pos) => {
              const item = plate.items[itemIdx];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(plate.items, itemIdx)}
                  data-cursor="View"
                  aria-label={`Inspect infographic: ${item.title}`}
                  className={`group relative block w-full aspect-[4/5] max-h-full overflow-hidden border border-[#F7F7F7]/20 bg-[#141516] cursor-pointer ${
                    pos % 2 === 1 ? 'translate-y-3' : '-translate-y-2'
                  }`}
                >
                  <SmartImage
                    src={item.src}
                    fallback={item.fallback}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="20vw"
                    className="block w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </button>
              );
            })}
          </div>
        );
      }

      case 'photo-landscape': {
        const [coast, watch] = plate.items;
        return (
          <div className="grid grid-cols-12 gap-5 h-full items-stretch">
            <button
              type="button"
              onClick={() => onOpenLightbox(plate.items, 0)}
              data-cursor="View"
              aria-label={`Inspect ${coast.title}`}
              className="group col-span-8 relative overflow-hidden border border-[#F7F7F7]/18 bg-[#141516] cursor-pointer"
            >
              <SmartImage
                src={coast.src}
                avif={coast.avif}
                fallback={coast.fallback}
                alt={coast.alt}
                width={coast.width}
                height={coast.height}
                sizes="48vw"
                className="block w-full h-full"
                imgClassName="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </button>
            <button
              type="button"
              onClick={() => onOpenLightbox(plate.items, 1)}
              data-cursor="View"
              aria-label={`Inspect ${watch.title}`}
              className="group col-span-4 relative overflow-hidden border border-[#C9A85C]/30 bg-[#141516] cursor-pointer"
            >
              <SmartImage
                src={watch.src}
                avif={watch.avif}
                fallback={watch.fallback}
                alt={watch.alt}
                width={watch.width}
                height={watch.height}
                sizes="26vw"
                className="block w-full h-full"
                imgClassName="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </button>
          </div>
        );
      }

      case 'photo-collage': {
        const [dusk, columns, duo1, duo2] = plate.items;
        return (
          <div className="grid grid-cols-12 gap-4 h-full">
            <div className="col-span-8 grid grid-rows-2 gap-4 h-full">
              <button
                type="button"
                onClick={() => onOpenLightbox(plate.items, 0)}
                data-cursor="View"
                aria-label={`Inspect ${dusk.title}`}
                className="group relative overflow-hidden border border-[#F7F7F7]/18 bg-[#141516] cursor-pointer"
              >
                <SmartImage
                  src={dusk.src}
                  fallback={dusk.fallback}
                  alt={dusk.alt}
                  width={dusk.width}
                  height={dusk.height}
                  sizes="48vw"
                  className="block w-full h-full"
                  imgClassName="w-full h-full object-cover object-[center_22%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </button>
              <div className="grid grid-cols-2 gap-4 h-full">
                {[duo1, duo2].map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenLightbox(plate.items, idx + 2)}
                    data-cursor="View"
                    aria-label={`Inspect ${item.title}`}
                    className="group relative overflow-hidden border border-[#F7F7F7]/18 bg-[#141516] cursor-pointer"
                  >
                    <SmartImage
                      src={item.src}
                      fallback={item.fallback}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="24vw"
                      className="block w-full h-full"
                      imgClassName="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenLightbox(plate.items, 1)}
              data-cursor="View"
              aria-label={`Inspect ${columns.title}`}
              className="group col-span-4 relative overflow-hidden border border-[#C9A85C]/30 bg-[#141516] cursor-pointer"
            >
              <SmartImage
                src={columns.src}
                fallback={columns.fallback}
                alt={columns.alt}
                width={columns.width}
                height={columns.height}
                sizes="25vw"
                className="block w-full h-full"
                imgClassName="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </button>
          </div>
        );
      }
    }
  };

  const activePlate = GALLERY_PLATES[activePlateIdx] || GALLERY_PLATES[0];
  const filteredMobilePlates =
    mobileFilter === 'All'
      ? GALLERY_PLATES
      : GALLERY_PLATES.filter((p) => p.category === mobileFilter);

  return (
    <section
      ref={sectionRef}
      id="selected-work"
      data-surface="dark"
      aria-labelledby="selected-work-heading"
      className="relative z-10 surface-dark overflow-x-clip"
    >
      {/* DESKTOP PINNED HORIZONTAL GALLERY */}
      {!isReducedMotion && (
        <div
          ref={pinContainerRef}
          className="hidden lg:flex flex-col justify-between h-screen pt-20 pb-8 overflow-hidden"
        >
          {/* Gallery Top Header + Category Quick-Jump */}
          <div className="crevello-container shrink-0 flex items-end justify-between gap-6 pb-4 border-b border-[#F7F7F7]/15">
            <div>
              <span className="type-label text-[#C9A85C] tabular-nums block mb-1.5">
                08 / Selected Work &mdash; Exhibition
              </span>
              <h2
                id="selected-work-heading"
                className="font-display font-bold text-[clamp(2rem,3.4vw,3.3rem)] leading-none tracking-[-0.03em] text-[#F7F7F7]"
              >
                Selected{' '}
                <span className="font-editorial italic font-normal text-[#C9A85C] text-[1.12em]">
                  Work
                </span>
              </h2>
            </div>

            <nav aria-label="Jump to portfolio category" className="flex items-center gap-6">
              {CATEGORY_JUMP_INDICES.map((cat) => {
                const isCatActive = activePlate.shortCategory === cat.label;
                return (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => handleJumpToPlate(cat.plateIndex)}
                    className={`editorial-link type-label text-[10px] transition-colors cursor-pointer ${
                      isCatActive
                        ? 'text-[#C9A85C]'
                        : 'text-[#F7F7F7]/60 hover:text-[#F7F7F7]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Horizontal Scrolling Track */}
          <div
            ref={trackRef}
            className="flex items-stretch gap-12 xl:gap-16 pl-[var(--gutter)] pr-[var(--gutter)] my-6 flex-1 min-h-0 will-change-transform"
          >
            {GALLERY_PLATES.map((plate) => (
              <article
                key={plate.id}
                className={`shrink-0 ${plate.desktopWidthClass} h-full flex flex-col justify-between`}
              >
                {/* Plate Visual Composition */}
                <div className="relative flex-1 min-h-0 py-2">
                  {renderDesktopPlateVisual(plate)}
                </div>

                {/* Plate Readable Footer Metadata */}
                <div className="shrink-0 pt-4 mt-2 border-t border-[#F7F7F7]/15 flex items-end justify-between gap-6">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="type-label text-[10px] text-[#C9A85C] tabular-nums">
                        {plate.plateNumber}
                      </span>
                      <span className="type-label text-[10px] text-[#F7F7F7]/65 truncate">
                        {plate.category}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-xl xl:text-2xl text-[#F7F7F7] mt-1">
                      {plate.title}{' '}
                      {plate.italicAccent && (
                        <span className="font-editorial italic font-normal text-[#C9A85C] text-[1.12em]">
                          {plate.italicAccent}
                        </span>
                      )}
                    </h3>
                    <p className="text-xs xl:text-sm text-[#F7F7F7]/70 mt-0.5 max-w-[64ch]">
                      {plate.caption}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLightbox(plate.items, 0)}
                    data-cursor="Open"
                    className="group shrink-0 inline-flex items-center gap-2 px-4 py-2 border border-[#C9A85C]/60 text-[#F7F7F7] hover:bg-[#C9A85C] hover:text-[#141516] type-label text-[10px] transition-colors cursor-pointer"
                  >
                    <span>
                      {plate.items.length > 1
                        ? `Open (${plate.items.length})`
                        : 'Open'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Discreet Animated Progress Indicator */}
          <div className="crevello-container shrink-0 flex items-center gap-6">
            <span className="type-label text-[11px] text-[#C9A85C] tabular-nums shrink-0">
              {String(activePlateIdx + 1).padStart(2, '0')} /{' '}
              {String(GALLERY_PLATES.length).padStart(2, '0')}
            </span>
            <div className="relative flex-1 h-[1.5px] bg-[#F7F7F7]/15 overflow-hidden">
              <div
                ref={progressBarRef}
                className="absolute inset-0 bg-[#C9A85C] origin-left scale-x-0 will-change-transform"
              />
            </div>
            <span className="type-label text-[10px] text-[#F7F7F7]/65 shrink-0">
              {activePlate.category}
            </span>
          </div>
        </div>
      )}

      {/* MOBILE / TABLET (AND REDUCED-MOTION) VERTICAL EDITORIAL PORTFOLIO */}
      <div
        className={`${
          isReducedMotion ? 'block' : 'lg:hidden'
        } crevello-section crevello-container`}
      >
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F7F7F7]/15 mb-10">
          <span className="type-label text-[#C9A85C] tabular-nums">08 / Selected Work</span>
          <span className="type-label text-[#F7F7F7]/65">Portfolio Archive</span>
        </div>

        <h2
          id={isReducedMotion ? 'selected-work-heading' : undefined}
          className="type-section text-[#F7F7F7] mb-8"
        >
          Selected{' '}
          <span className="font-editorial italic font-normal text-[#C9A85C] text-[1.12em]">
            Work
          </span>
        </h2>

        {/* Accessible Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="flex flex-wrap gap-2 mb-12"
        >
          {WORK_CATEGORIES.map((cat) => {
            const active = mobileFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileFilter(cat)}
                className={`px-3.5 py-2 border text-xs font-display font-semibold tracking-wide transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#C9A85C] text-[#141516] border-[#C9A85C]'
                    : 'bg-transparent text-[#F7F7F7]/80 border-[#F7F7F7]/22 hover:border-[#C9A85C]'
                }`}
              >
                {cat === 'Commercial Projects and Ad Campaigns' ? 'Commercial & Ads' : cat}
              </button>
            );
          })}
        </div>

        {/* Natural Vertical Plates */}
        <div className="space-y-16">
          {filteredMobilePlates.map((plate) => {
            const primary = plate.items[0];
            const isWide = primary.width > primary.height;
            return (
              <article key={plate.id} className="border-b border-[#F7F7F7]/15 pb-12">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="type-label text-[10px] text-[#C9A85C] tabular-nums">
                    {plate.plateNumber} / {plate.category}
                  </span>
                  <span className="type-label text-[10px] text-[#F7F7F7]/60 tabular-nums">
                    {plate.items.length} {plate.items.length === 1 ? 'Item' : 'Items'}
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F7F7F7] mb-3">
                  {plate.title}{' '}
                  {plate.italicAccent && (
                    <span className="font-editorial italic font-normal text-[#C9A85C] text-[1.12em]">
                      {plate.italicAccent}
                    </span>
                  )}
                </h3>
                <p className="type-body text-sm sm:text-base text-[#F7F7F7]/78 mb-6 max-w-[54ch]">
                  {plate.caption}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(plate.items, 0)}
                  aria-label={`Open ${plate.title} in viewer`}
                  className={`relative block w-full overflow-hidden border border-[#C9A85C]/30 bg-[#141516] cursor-pointer ${
                    isWide ? 'aspect-[16/9]' : 'aspect-[4/5] max-w-[440px]'
                  }`}
                >
                  <SmartImage
                    src={primary.src}
                    avif={primary.avif}
                    fallback={primary.fallback}
                    alt={primary.alt}
                    width={primary.width}
                    height={primary.height}
                    sizes="92vw"
                    className="block w-full h-full"
                    imgClassName="w-full h-full object-cover object-top"
                  />
                  {primary.type === 'video' && (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 bg-[#141516]/90 border border-[#C9A85C]/60 type-label text-[10px] text-[#F7F7F7]">
                      <Play className="w-3 h-3 fill-[#C9A85C] text-[#C9A85C]" aria-hidden="true" />
                      <span>Play {primary.duration}</span>
                    </span>
                  )}
                </button>

                {plate.items.length > 1 && (
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {plate.items.slice(1, 5).map((sub, sIdx) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => onOpenLightbox(plate.items, sIdx + 1)}
                          aria-label={`Inspect ${sub.title}`}
                          className="relative w-16 h-16 shrink-0 overflow-hidden border border-[#F7F7F7]/20 bg-[#141516] cursor-pointer"
                        >
                          <img
                            src={sub.src}
                            alt=""
                            loading="lazy"
                            className="w-full h-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenLightbox(plate.items, 0)}
                      className="editorial-link type-label text-[10px] text-[#C9A85C] shrink-0 cursor-pointer"
                    >
                      <span>View All ({plate.items.length})</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
