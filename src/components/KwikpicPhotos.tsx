import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Film, Play } from 'lucide-react';
import { ThemePalette, FontPair } from '../data/themes';
import { InvitationData } from '../types/invitation';
import { GlowSpaceText, LotusBloom, useSafeReveal, useWeddingAnimation } from './animation';
import { FairyLights, FloralCluster, GoldDivider, LotusJasmineGarland } from './Ornaments';

interface KwikpicPhotosProps {
  photos: InvitationData['photos'];
  palette: ThemePalette;
  fontPair: FontPair;
}

const ENGAGEMENT_REELS = [
  {
    id: 'reel-1',
    label: 'Watch Engagement Reel 1',
    url: 'https://www.instagram.com/reel/DYM8-0jsnQfA3_qS9C4x4n5Jcu3exIKl4kMphk0/?jplx=NXRzY3U5dWFiN2I=',
  },
  {
    id: 'reel-2',
    label: 'Watch Engagement Reel 2',
    url: 'https://www.instagram.com/reel/DYOVw7ZsJTP/?dmpr=ejNpOG1qdGw4NnFp',
  },
];

export const KwikpicPhotos: React.FC<KwikpicPhotosProps> = ({
  palette,
  fontPair,
}) => {
  const { isOff, prefersReducedMotion } = useWeddingAnimation();
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { isRevealed, isForced } = useSafeReveal(contentRef);

  return (
    <section
      id="photos"
      className="scene-section relative overflow-hidden flex flex-col justify-center py-20 sm:py-24 px-5 sm:px-8"
      style={{
        background: `linear-gradient(180deg, ${palette.bg} 0%, ${palette.bgSecondary} 50%, ${palette.bg} 100%)`,
      }}
    >
      <div className="absolute top-0 left-0 right-0 pointer-events-none opacity-75">
        <FairyLights color={palette.accent} />
      </div>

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

      <motion.div
        ref={contentRef}
        initial={isOff || isForced ? false : { opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
        animate={isRevealed || isForced ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl mx-auto text-center w-full"
        style={isForced || isOff ? { opacity: 1, transform: 'none' } : undefined}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{
            backgroundColor: palette.accentSoft,
            color: palette.accent,
          }}
        >
          <Film className="w-7 h-7" />
        </div>

        <GlowSpaceText
          as="p"
          className="text-xs uppercase tracking-[0.26em] mb-2"
          finalLetterSpacing="0.26em"
          style={{ color: palette.accent }}
        >
          Engagement Highlights
        </GlowSpaceText>

        <GlowSpaceText
          as="h2"
          delay={0.08}
          className="text-4xl sm:text-5xl font-medium tracking-tight text-balance"
          style={{ fontFamily: fontPair.headingFont, color: palette.primary }}
        >
          Our Engagement
        </GlowSpaceText>

        <GoldDivider color={palette.accent} />

        <p
          className="text-base sm:text-lg leading-relaxed max-w-xl mx-auto mt-3 mb-9"
          style={{ color: palette.textMuted }}
        >
          Relive the laughter, blessings, and golden moments from our engagement celebration.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {ENGAGEMENT_REELS.map((reel, idx) => (
            <a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[50px] px-7 py-3.5 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2.5 shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
              style={
                idx === 0
                  ? {
                      backgroundColor: palette.primary,
                      color: palette.primaryText,
                    }
                  : {
                      backgroundColor: palette.surface,
                      color: palette.primary,
                      border: `1.5px solid ${palette.accent}88`,
                    }
              }
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{reel.label}</span>
              <ExternalLink className="w-4 h-4 opacity-75" />
            </a>
          ))}
        </div>

        <LotusBloom color={palette.accent} className="mt-10" />
      </motion.div>
    </section>
  );
};
