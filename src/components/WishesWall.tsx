import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Compass,
  Crown,
  Flame,
  Heart,
  Home,
  Sparkles,
  Sun,
  Wine,
} from 'lucide-react';
import { FontPair, ThemePalette } from '../data/themes';
import {
  FloatingLanterns,
  GlowSpaceText,
  LotusBloom,
  useSafeReveal,
  useWeddingAnimation,
} from './animation';
import { FloralCluster, GoldDivider, LotusJasmineGarland } from './Ornaments';

interface WishOption {
  id: string;
  label: string;
  sublabel: string;
  icon: 'heart' | 'sparkles' | 'sun' | 'crown' | 'compass' | 'home' | 'flame' | 'wine';
}

const WISH_OPTIONS: WishOption[] = [
  {
    id: 'love-laughter',
    label: 'Love & Laughter',
    sublabel: 'A lifetime of warmth, smiles, and joy',
    icon: 'heart',
  },
  {
    id: 'best-friends',
    label: 'Forever Best Friends',
    sublabel: 'Growing together through every season',
    icon: 'sparkles',
  },
  {
    id: 'endless-happiness',
    label: 'Endless Happiness',
    sublabel: 'Bright days and peaceful nights ahead',
    icon: 'sun',
  },
  {
    id: 'prosperity-success',
    label: 'Prosperity & Success',
    sublabel: 'Blessings in every dream you chase',
    icon: 'crown',
  },
  {
    id: 'world-adventures',
    label: 'Joyful Adventures',
    sublabel: 'Countless memories across the world',
    icon: 'compass',
  },
  {
    id: 'warm-home',
    label: 'A Blessed Home',
    sublabel: 'Filled with harmony, family, and grace',
    icon: 'home',
  },
  {
    id: 'saat-janam',
    label: 'Saat Phere, Saat Janam',
    sublabel: 'An eternal bond of trust and devotion',
    icon: 'flame',
  },
  {
    id: 'yaro-cheers',
    label: 'Cheers to #YaRo',
    sublabel: 'Raising a toast to the newlyweds',
    icon: 'wine',
  },
];

const WISHES_STORAGE_KEY = 'wedding_wishes_counts_v1';

function loadWishCounts(): Record<string, number> {
  const empty: Record<string, number> = {};
  for (const option of WISH_OPTIONS) {
    empty[option.id] = 0;
  }
  try {
    const raw = localStorage.getItem(WISHES_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    for (const option of WISH_OPTIONS) {
      const value = parsed[option.id];
      if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
        empty[option.id] = Math.floor(value);
      }
    }
    return empty;
  } catch {
    return empty;
  }
}

function renderWishIcon(icon: WishOption['icon'], color: string) {
  const props = { className: 'w-5 h-5 shrink-0', style: { color } };
  switch (icon) {
    case 'heart':
      return <Heart {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'sun':
      return <Sun {...props} />;
    case 'crown':
      return <Crown {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'wine':
    default:
      return <Wine {...props} />;
  }
}

interface WishesWallProps {
  coupleLabel: string;
  palette: ThemePalette;
  fontPair: FontPair;
}

export const WishesWall: React.FC<WishesWallProps> = ({
  coupleLabel,
  palette,
  fontPair,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { isOff, prefersReducedMotion } = useWeddingAnimation();
  const { isRevealed, isForced } = useSafeReveal(contentRef);

  const [counts, setCounts] = useState<Record<string, number>>(loadWishCounts);
  const [recentBurst, setRecentBurst] = useState<{ id: string; seq: number } | null>(null);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const burstSeqRef = useRef(0);

  useEffect(() => {
    try {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(counts));
    } catch {
      // ignore storage quota errors
    }
  }, [counts]);

  const totalBlessings = WISH_OPTIONS.reduce((sum, opt) => sum + (counts[opt.id] || 0), 0);
  const maxCount = Math.max(
    1,
    ...WISH_OPTIONS.map((opt) => counts[opt.id] || 0)
  );

  const handleSelectWish = (wishId: string) => {
    burstSeqRef.current += 1;
    const seq = burstSeqRef.current;

    setCounts((prev) => ({
      ...prev,
      [wishId]: (prev[wishId] || 0) + 1,
    }));
    setSelectedIds((prev) => ({
      ...prev,
      [wishId]: true,
    }));
    setRecentBurst({ id: wishId, seq });
  };

  return (
    <section
      ref={sectionRef}
      id="wishes"
      className="scene-section relative overflow-hidden flex flex-col justify-center py-20 sm:py-24 px-5 sm:px-8"
      style={{
        background: `linear-gradient(180deg, ${palette.bgSecondary} 0%, ${palette.bg} 55%, ${palette.bgSecondary} 100%)`,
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
      <LotusJasmineGarland
        className="hidden sm:block absolute top-0 left-10 opacity-75"
        heightClass="h-40"
      />
      <LotusJasmineGarland
        className="hidden sm:block absolute top-0 right-10 opacity-75"
        heightClass="h-40"
      />

      <FloatingLanterns color={palette.accent} count={5} />

      <motion.div
        ref={contentRef}
        initial={isOff || isForced ? false : { opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
        animate={isRevealed || isForced ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto w-full"
        style={isForced || isOff ? { opacity: 1, transform: 'none' } : undefined}
      >
        <div className="text-center mb-10 sm:mb-12">
          <GlowSpaceText
            as="p"
            className="text-xs uppercase tracking-[0.26em] mb-2"
            finalLetterSpacing="0.26em"
            style={{ color: palette.accent }}
          >
            Send Your Blessings
          </GlowSpaceText>
          <GlowSpaceText
            as="h2"
            delay={0.08}
            className="text-4xl sm:text-5xl font-medium tracking-tight text-balance"
            style={{ fontFamily: fontPair.headingFont, color: palette.primary }}
          >
            Congratulate the Couple
          </GlowSpaceText>
          <GoldDivider color={palette.accent} />
          <p
            className="text-sm sm:text-base max-w-xl mx-auto mt-3 leading-relaxed"
            style={{ color: palette.textMuted }}
          >
            Select a greeting or best wish below to bless {coupleLabel}. Every tap adds a point
            to that wish.
          </p>
          <p
            className="mt-3 text-xs sm:text-sm font-medium tracking-wide tabular-nums"
            style={{ color: palette.accent }}
          >
            {totalBlessings === 0
              ? 'Be the first to send a blessing'
              : `${totalBlessings} ${totalBlessings === 1 ? 'blessing' : 'blessings'} shared so far`}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {WISH_OPTIONS.map((option) => {
            const count = counts[option.id] || 0;
            const sharePercent = totalBlessings > 0 ? Math.round((count / maxCount) * 100) : 0;
            const isSelected = Boolean(selectedIds[option.id]);
            const isBursting = recentBurst?.id === option.id;

            return (
              <motion.button
                key={option.id}
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => handleSelectWish(option.id)}
                className="group relative w-full text-left rounded-2xl p-4 sm:p-5 overflow-hidden cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: palette.surface,
                  border: `1.5px solid ${
                    isSelected ? palette.accent : `${palette.accent}42`
                  }`,
                  boxShadow: isSelected
                    ? `0 10px 26px -14px ${palette.primary}45`
                    : `0 6px 18px -14px ${palette.primary}2E`,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: `${palette.accent}1A`,
                        border: `1px solid ${palette.accent}40`,
                      }}
                    >
                      {renderWishIcon(option.icon, palette.accent)}
                    </div>
                    <div className="min-w-0">
                      <h3
                        className="text-base sm:text-lg font-semibold leading-snug"
                        style={{
                          fontFamily: fontPair.headingFont,
                          color: palette.primary,
                        }}
                      >
                        {option.label}
                      </h3>
                      <p
                        className="text-xs sm:text-sm mt-0.5 leading-snug"
                        style={{ color: palette.textMuted }}
                      >
                        {option.sublabel}
                      </p>
                    </div>
                  </div>

                  <div className="relative shrink-0 flex flex-col items-end">
                    <motion.span
                      key={`${option.id}-${count}`}
                      initial={count > 0 && !prefersReducedMotion ? { scale: 1.28 } : false}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="min-w-[2.6rem] px-2.5 py-1 rounded-full text-center text-xs sm:text-sm font-semibold tabular-nums"
                      style={{
                        backgroundColor:
                          count > 0 ? palette.primary : `${palette.accent}18`,
                        color: count > 0 ? '#FFFDF7' : palette.primary,
                      }}
                    >
                      {count}
                    </motion.span>
                    <span
                      className="mt-1 text-[10px] uppercase tracking-[0.14em]"
                      style={{ color: palette.textMuted }}
                    >
                      {count === 1 ? 'pt' : 'pts'}
                    </span>

                    <AnimatePresence>
                      {isBursting && recentBurst && !prefersReducedMotion && (
                        <motion.span
                          key={recentBurst.seq}
                          aria-hidden="true"
                          initial={{ opacity: 0, y: 4, scale: 0.85 }}
                          animate={{ opacity: [0, 1, 0], y: -22, scale: 1.05 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.75, ease: 'easeOut' }}
                          className="pointer-events-none absolute -top-2 right-1 text-xs font-bold"
                          style={{ color: palette.accent }}
                        >
                          +1
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Progress bar showing relative share of blessings */}
                <div
                  className="mt-4 h-1.5 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: `${palette.accent}1F` }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${palette.primary} 0%, ${palette.accent} 100%)`,
                    }}
                    initial={false}
                    animate={{ width: `${sharePercent}%` }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        <p
          className="text-center text-xs mt-6"
          style={{ color: palette.textMuted }}
        >
          Saved on this device so you can see your blessings anytime.
        </p>

        <LotusBloom color={palette.accent} className="mt-10" />
      </motion.div>
    </section>
  );
};
