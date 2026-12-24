import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { FontPair, ThemePalette } from '../data/themes';
import {
  FloatingLanterns,
  GlowSpaceText,
  LotusBloom,
  useSafeReveal,
  useWeddingAnimation,
} from './animation';
import { FloralCluster, GoldDivider, LotusJasmineGarland } from './Ornaments';

interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
}

interface MemoryAlbum {
  id: 'engagement' | 'moments';
  title: string;
  subtitle: string;
  coverSrc: string;
  coverPosition: string;
  photos: MemoryPhoto[];
}

const MEMORY_ALBUMS: MemoryAlbum[] = [
  {
    id: 'engagement',
    title: 'Engagement',
    subtitle: 'The day we said yes to forever',
    coverSrc: '/assets/aistudio/IMG_3444.JPG_e0574d67.jpeg',
    coverPosition: 'object-[50%_60%]',
    photos: [
      {
        id: 'eng-1',
        src: '/assets/aistudio/IMG_3444.JPG_e0574d67.jpeg',
        alt: 'Engagement portrait smiling together',
      },
      {
        id: 'eng-2',
        src: '/assets/aistudio/IMG_3526.JPG_cab38166.jpeg',
        alt: 'Engagement portrait holding hands',
      },
    ],
  },
  {
    id: 'moments',
    title: 'Cheerful Moments',
    subtitle: 'Laughter, travels, and everyday magic together',
    coverSrc: '/assets/aistudio/IMG_4302.JPG_bb69c861.jpeg',
    coverPosition: 'object-top',
    photos: [
      {
        id: 'mom-1',
        src: '/assets/aistudio/IMG_4302.JPG_bb69c861.jpeg',
        alt: 'Smiling together on a sunny walk',
      },
      {
        id: 'mom-3',
        src: '/assets/aistudio/IMG_5854.JPG_db173eb3.jpeg',
        alt: 'Evening date under blue lights',
      },
      {
        id: 'mom-4',
        src: '/assets/aistudio/IMG_4579.JPG_9851a344.jpeg',
        alt: 'Couple portrait outdoors',
      },
      {
        id: 'mom-5',
        src: '/assets/aistudio/IMG_9854.JPG_016d2a39.jpeg',
        alt: 'Looking out over the misty green hills',
      },
      {
        id: 'eng-3',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.29.25_AM_df3e5666.jpeg',
        alt: 'Couple in yellow festive attire',
      },
      {
        id: 'eng-4',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.33.08_AM_3bd6feb3.jpeg',
        alt: 'Couple by red floral arch',
      },
      {
        id: 'eng-5',
        src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_11.31.15_AM_7fab3a34.jpeg',
        alt: 'Engagement evening portrait',
      },
      {
        id: 'mom-6',
        src: '/assets/aistudio/IMG-20250302-WA0006.jpg__1__4c50d5d1.jpeg',
        alt: 'Couple smiling together at Mangalnath temple in Ujjain',
      },
    ],
  },
];

interface MemoriesProps {
  palette: ThemePalette;
  fontPair: FontPair;
}

export const Memories: React.FC<MemoriesProps> = ({ palette, fontPair }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const wheelLockRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const { isOff, prefersReducedMotion } = useWeddingAnimation();
  const { isRevealed, isForced } = useSafeReveal(contentRef);

  const [activeAlbum, setActiveAlbum] = useState<MemoryAlbum | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const openAlbum = (album: MemoryAlbum) => {
    setActiveAlbum(album);
    setSlideIndex(0);
    setDirection(1);
  };

  const goStep = useCallback(
    (step: 1 | -1) => {
      if (!activeAlbum) return;
      const total = activeAlbum.photos.length;
      setDirection(step);
      setSlideIndex((prev) => (prev + step + total) % total);
    },
    [activeAlbum]
  );

  const goToIndex = (nextIdx: number) => {
    if (!activeAlbum || nextIdx === slideIndex) return;
    setDirection(nextIdx > slideIndex ? 1 : -1);
    setSlideIndex(nextIdx);
  };

  useEffect(() => {
    if (!activeAlbum) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveAlbum(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goStep(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goStep(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeAlbum, goStep]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 18) return;
    wheelLockRef.current = now;
    goStep(delta > 0 ? 1 : -1);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = start.x - t.clientX;
    const dy = start.y - t.clientY;
    if (Math.abs(dx) > 40 || Math.abs(dy) > 45) {
      const primary = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
      goStep(primary > 0 ? 1 : -1);
    }
  };

  const currentPhoto = activeAlbum ? activeAlbum.photos[slideIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="memories"
      className="scene-section relative overflow-hidden flex flex-col justify-center py-20 sm:py-24 px-5 sm:px-8"
      style={{
        background: `linear-gradient(180deg, ${palette.bg} 0%, ${palette.bgSecondary} 55%, ${palette.bg} 100%)`,
      }}
    >
      <FloralCluster
        accentColor={palette.accent}
        className="w-24 h-24 sm:w-36 sm:h-36 absolute top-4 left-0 pointer-events-none opacity-75"
      />
      <FloralCluster
        accentColor={palette.accent}
        className="w-24 h-24 sm:w-36 sm:h-36 absolute bottom-2 right-0 rotate-180 pointer-events-none opacity-75"
      />
      <LotusJasmineGarland className="hidden sm:block absolute top-0 left-10 opacity-75" heightClass="h-40" />
      <LotusJasmineGarland className="hidden sm:block absolute top-0 right-10 opacity-75" heightClass="h-40" />

      <FloatingLanterns color={palette.accent} count={5} />

      <motion.div
        ref={contentRef}
        initial={isOff || isForced ? false : { opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
        animate={isRevealed || isForced ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto w-full"
        style={isForced || isOff ? { opacity: 1, transform: 'none' } : undefined}
      >
        <div className="text-center mb-12">
          <GlowSpaceText
            as="p"
            className="text-xs uppercase tracking-[0.26em] mb-2"
            finalLetterSpacing="0.26em"
            style={{ color: palette.accent }}
          >
            Our Journey
          </GlowSpaceText>
          <GlowSpaceText
            as="h2"
            delay={0.08}
            className="text-4xl sm:text-5xl font-medium tracking-tight text-balance"
            style={{ fontFamily: fontPair.headingFont, color: palette.primary }}
          >
            Memories
          </GlowSpaceText>
          <GoldDivider color={palette.accent} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {MEMORY_ALBUMS.map((album) => (
            <button
              key={album.id}
              type="button"
              onClick={() => openAlbum(album)}
              className="group relative aspect-[3/4] w-full rounded-[2rem] overflow-hidden text-left cursor-pointer shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{
                backgroundColor: palette.bgSecondary,
                border: `1.5px solid ${palette.accent}55`,
              }}
            >
              <img
                src={album.coverSrc}
                alt={album.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${album.coverPosition} transition-transform duration-700 ease-out group-hover:scale-105`}
              />

              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(22,7,12,0) 42%, rgba(22,7,12,0.58) 72%, rgba(22,7,12,0.88) 100%)',
                }}
              />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-amber-50">
                <h3
                  className="text-3xl sm:text-4xl font-normal leading-tight text-amber-50"
                  style={{ fontFamily: fontPair.scriptFont }}
                >
                  {album.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-amber-100/85">
                  {album.subtitle}
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-amber-200">
                  <Images className="w-3.5 h-3.5" />
                  <span>{album.photos.length} Photos · Tap to view</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <LotusBloom color={palette.accent} className="mt-12" />
      </motion.div>

      <AnimatePresence>
        {activeAlbum && currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onWheel={handleWheel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={() => setActiveAlbum(null)}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between select-none"
          >
            {/* Top Bar */}
            <div
              className="relative z-10 flex items-center justify-between px-4 sm:px-8 py-4 bg-black/60 backdrop-blur-md border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3
                  className="text-2xl sm:text-3xl font-normal text-amber-100 leading-none"
                  style={{ fontFamily: fontPair.scriptFont }}
                >
                  {activeAlbum.title}
                </h3>
                <p className="text-xs text-amber-200/75 mt-1 tabular-nums">
                  {slideIndex + 1} / {activeAlbum.photos.length} · Scroll or swipe to browse
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveAlbum(null)}
                aria-label="Close carousel"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Carousel Stage */}
            <div
              className="relative flex-1 flex items-center justify-center px-3 sm:px-14 py-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => goStep(-1)}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer transition-colors backdrop-blur-xs"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={currentPhoto.id}
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  referrerPolicy="no-referrer"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: direction * 36, scale: 0.97 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -direction * 36, scale: 0.97 }
                  }
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="max-h-[72svh] max-w-[88vw] rounded-2xl object-contain shadow-2xl"
                  style={{ border: `1px solid ${palette.accent}40` }}
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={() => goStep(1)}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center cursor-pointer transition-colors backdrop-blur-xs"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Dot Indicators */}
            <div
              className="relative z-10 flex items-center justify-center gap-2.5 pb-6 pt-2"
              onClick={(e) => e.stopPropagation()}
            >
              {activeAlbum.photos.map((photo, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    aria-label={`View photo ${idx + 1}`}
                    onClick={() => goToIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      isActive ? 'w-7 bg-amber-300' : 'w-2 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
