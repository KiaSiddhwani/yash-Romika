import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Link2, MessageCircle } from 'lucide-react';
import { ThemePalette, FontPair } from '../data/themes';
import { InvitationData } from '../types/invitation';
import { formatReadableDate, getOrderedCouple } from '../utils/helpers';
import {
  FloatingLanterns,
  GlowSpaceText,
  useElementOnScreen,
  useSafeReveal,
  useWeddingAnimation,
} from './animation';
import {
  DiyaMarker,
  FairyLights,
  FloralCluster,
  GoldDivider,
  LotusJasmineGarland,
  WaveDivider,
} from './Ornaments';

interface FooterProps {
  couple: InvitationData['couple'];
  wedding: InvitationData['wedding'];
  isDateRevealed: boolean;
  palette: ThemePalette;
  fontPair: FontPair;
}

export const Footer: React.FC<FooterProps> = ({
  couple,
  wedding,
  isDateRevealed,
  palette,
  fontPair,
}) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const isOnScreen = useElementOnScreen(footerRef, '80px 0px');
  const { isRevealed: footerRevealed, isForced: footerForced } = useSafeReveal(footerRef);
  const { canReveal, canAmbient, isOff, prefersReducedMotion, isMobileViewport } =
    useWeddingAnimation();
  const [copiedLink, setCopiedLink] = useState(false);
  const ordered = getOrderedCouple(couple);

  const twinkleDots = useMemo(() => {
    const count = isMobileViewport ? 12 : 18;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: 5 + ((i * 90) / Math.max(1, count - 1)),
      top: 10 + (i % 4) * 14,
      duration: 2.2 + (i % 4) * 0.65,
      delay: (i % 5) * 0.4,
    }));
  }, [isMobileViewport]);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const datePart = isDateRevealed ? ` on ${formatReadableDate(wedding.date)}` : '';
  const shareText = `You are warmly invited to the wedding of ${ordered.firstName} & ${ordered.secondName}${datePart} in ${wedding.city}. View our invitation: ${shareUrl}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden py-20 sm:py-24 px-5 sm:px-8 text-center"
      style={{
        background:
          'linear-gradient(155deg, #FDF2F4 0%, #FAD6DF 38%, #F6DFC9 76%, #FBEAE0 100%)',
        color: '#3D1622',
      }}
    >
      <div className="absolute top-0 left-0 right-0 -translate-y-[1px] rotate-180 pointer-events-none">
        <WaveDivider fill={palette.bg} />
      </div>

      <div className="pointer-events-none absolute top-2 left-0 right-0 opacity-75">
        <FairyLights color={palette.accent} />
      </div>

      {canAmbient && isOnScreen && !prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          {twinkleDots.map((dot) => (
            <motion.span
              key={dot.id}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                left: `${dot.left}%`,
                top: `${dot.top}%`,
                backgroundColor: palette.accent,
              }}
              animate={{ opacity: [0.12, 0.55, 0.12], scale: [0.8, 1.2, 0.8] }}
              transition={{
                duration: dot.duration,
                delay: dot.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      <FloatingLanterns color={palette.accent} count={6} />

      <LotusJasmineGarland className="hidden sm:block absolute top-0 left-10 opacity-85" heightClass="h-44" />
      <LotusJasmineGarland className="hidden sm:block absolute top-0 right-10 opacity-85" heightClass="h-44" />

      <FloralCluster
        accentColor={palette.accent}
        className="w-28 h-28 sm:w-44 sm:h-44 absolute bottom-0 left-0 -rotate-90 pointer-events-none opacity-85"
      />
      <FloralCluster
        accentColor={palette.accent}
        className="w-28 h-28 sm:w-44 sm:h-44 absolute bottom-0 right-0 rotate-180 pointer-events-none opacity-85"
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Diyas lighting sequentially */}
        <div className="flex items-center justify-center gap-3 mb-5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((idx) => (
            <motion.div
              key={idx}
              initial={
                canReveal && !isOff && !prefersReducedMotion && !footerForced
                  ? { opacity: 0.15, scale: 0.72 }
                  : false
              }
              animate={footerRevealed || footerForced ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 0.5, delay: idx * 0.13, ease: 'easeOut' }}
              style={footerForced || isOff ? { opacity: 1, transform: 'none' } : undefined}
            >
              <DiyaMarker color={palette.accent} className="w-7 h-7" />
            </motion.div>
          ))}
        </div>

        <GlowSpaceText
          as="p"
          className="text-xs uppercase tracking-[0.28em] mb-3 font-semibold"
          finalLetterSpacing="0.28em"
          style={{ color: '#B87E22' }}
        >
          With Love &amp; Gratitude
        </GlowSpaceText>

        <h2
          className="text-4xl sm:text-5xl font-normal"
          style={{ fontFamily: fontPair.scriptFont, color: '#6E1E36' }}
        >
          {couple.hashtag || '#YaRo ki Yaari'}
        </h2>

        <p
          className="mt-3 text-sm sm:text-base tracking-widest font-medium"
          style={{ color: '#5A313D' }}
        >
          {ordered.firstName} &amp; {ordered.secondName}
        </p>

        <GoldDivider color="#C68E2E" />

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] px-7 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 shadow-lg transition-transform hover:scale-[1.03]"
            style={{
              background: 'linear-gradient(135deg, #7B223C 0%, #A13250 100%)',
              color: '#FFF9F5',
            }}
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="min-h-[46px] px-7 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2 shadow-sm transition-transform hover:scale-[1.03] cursor-pointer"
            style={{
              backgroundColor: palette.surface,
              color: palette.primary,
              border: `1.5px solid ${palette.accent}66`,
            }}
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4" style={{ color: palette.accent }} />
                <span>Invitation Link Copied</span>
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" />
                <span>Copy Invitation Link</span>
              </>
            )}
          </button>
        </div>

        {/* Event Curated Credit & Logos */}
        <motion.div
          initial={
            canReveal && !isOff && !prefersReducedMotion && !footerForced
              ? { opacity: 0, y: 14 }
              : false
          }
          animate={footerRevealed || footerForced ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 pt-8 border-t"
          style={{
            borderColor: `${palette.accent}38`,
            ...(footerForced || isOff ? { opacity: 1, transform: 'none' } : {}),
          }}
        >
          <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
            <div
              className="rounded-xl bg-white/90 px-3 py-2 shadow-sm flex items-center justify-center"
              style={{ border: `1px solid ${palette.accent}30` }}
            >
              <img
                src="/assets/aistudio/h20_logo_5b76e56b.jpg"
                alt="H2O Events logo"
                loading="lazy"
                className="h-14 sm:h-[72px] w-auto object-contain mix-blend-multiply"
              />
            </div>
            <div
              className="rounded-xl bg-white/90 px-3 py-2 shadow-sm flex items-center justify-center"
              style={{ border: `1px solid ${palette.accent}30` }}
            >
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-11-30_at_5.08.39_PM_384f57c7.jpeg"
                alt="InviteVid logo"
                loading="lazy"
                className="h-14 sm:h-[72px] w-auto object-contain rounded-lg mix-blend-multiply"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
