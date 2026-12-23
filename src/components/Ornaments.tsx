import React from 'react';

interface MotifProps {
  color: string;
  className?: string;
}

export const CornerMotif: React.FC<MotifProps> = ({ color, className = '' }) => (
  <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
    <path
      d="M4 76V26C4 13.85 13.85 4 26 4H76"
      stroke={color}
      strokeWidth="1.2"
      strokeOpacity="0.55"
    />
    <path
      d="M12 76V30C12 20.06 20.06 12 30 12H76"
      stroke={color}
      strokeWidth="0.8"
      strokeOpacity="0.35"
    />
    <path
      d="M22 22C22 14.5 29.5 11 33 15C36.5 19 31 28 24 27C22.2 26.7 22 24.5 22 22Z"
      stroke={color}
      strokeWidth="1"
      strokeOpacity="0.65"
    />
    <circle cx="16" cy="16" r="2.2" fill={color} fillOpacity="0.6" />
    <circle cx="29" cy="16" r="1.2" fill={color} fillOpacity="0.45" />
    <circle cx="16" cy="29" r="1.2" fill={color} fillOpacity="0.45" />
  </svg>
);

export const GoldDivider: React.FC<MotifProps> = ({ color, className = '' }) => (
  <div className={`flex items-center justify-center gap-3 my-4 ${className}`} aria-hidden="true">
    <span
      className="h-px w-16 sm:w-28 opacity-45"
      style={{ background: `linear-gradient(to left, ${color}, transparent)` }}
    />
    <svg width="28" height="18" viewBox="0 0 28 18" fill="none">
      <path
        d="M14 2L17.2 7.5L23 9L17.2 10.5L14 16L10.8 10.5L5 9L10.8 7.5L14 2Z"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.85"
      />
      <circle cx="14" cy="9" r="1.7" fill={color} fillOpacity="0.8" />
      <circle cx="2.5" cy="9" r="1" fill={color} fillOpacity="0.5" />
      <circle cx="25.5" cy="9" r="1" fill={color} fillOpacity="0.5" />
    </svg>
    <span
      className="h-px w-16 sm:w-28 opacity-45"
      style={{ background: `linear-gradient(to right, ${color}, transparent)` }}
    />
  </div>
);

export const MandalaCrest: React.FC<MotifProps> = ({ color, className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
    <circle cx="50" cy="50" r="44" stroke={color} strokeWidth="0.9" strokeOpacity="0.35" />
    <circle cx="50" cy="50" r="36" stroke={color} strokeWidth="0.75" strokeDasharray="3 4" strokeOpacity="0.45" />
    <circle cx="50" cy="50" r="18" stroke={color} strokeWidth="1" strokeOpacity="0.5" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <g key={angle} transform={`rotate(${angle} 50 50)`}>
        <path
          d="M50 8C53.5 16 53.5 22 50 28C46.5 22 46.5 16 50 8Z"
          stroke={color}
          strokeWidth="0.95"
          strokeOpacity="0.6"
        />
        <circle cx="50" cy="33" r="1.3" fill={color} fillOpacity="0.55" />
      </g>
    ))}
  </svg>
);

/** Sacred Kalash + Lotus Mandala crest for Story & Blessings */
export const KalashCrest: React.FC<MotifProps> = ({ color, className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
    <circle cx="60" cy="60" r="54" stroke={color} strokeWidth="0.8" strokeDasharray="2 4" strokeOpacity="0.4" />
    {/* Mango leaves & coconut top */}
    <path
      d="M60 22C54 22 49 27 49 33C49 38 53 42 60 42C67 42 71 38 71 33C71 27 66 22 60 22Z"
      stroke={color}
      strokeWidth="1.2"
      strokeOpacity="0.75"
    />
    <path d="M48 34C39 28 33 32 30 38C38 40 44 39 48 37" stroke={color} strokeWidth="1.1" strokeOpacity="0.65" />
    <path d="M72 34C81 28 87 32 90 38C82 40 76 39 72 37" stroke={color} strokeWidth="1.1" strokeOpacity="0.65" />
    <path d="M60 15V22" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
    {/* Kalash pot */}
    <path
      d="M46 44H74L70 50C80 56 83 68 77 79C73 86 67 90 60 90C53 90 47 86 43 79C37 68 40 56 50 50L46 44Z"
      stroke={color}
      strokeWidth="1.3"
      strokeOpacity="0.85"
    />
    {/* Swastik / Lotus dot */}
    <circle cx="60" cy="69" r="5" stroke={color} strokeWidth="1" strokeOpacity="0.75" />
    <circle cx="60" cy="69" r="1.8" fill={color} fillOpacity="0.8" />
    {/* Base stand */}
    <path d="M47 96H73" stroke={color} strokeWidth="1.2" strokeOpacity="0.65" strokeLinecap="round" />
  </svg>
);

/** Hanging White Jasmine (Mogra), Pink Lotus Bud & Banana-Leaf Toran matching the hero arch */
export const MarigoldToran: React.FC<{ className?: string; goldColor?: string }> = ({
  className = '',
  goldColor = '#B5863C',
}) => {
  const swags = [0, 1, 2, 3, 4, 5];
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 108"
        preserveAspectRatio="none"
        className="w-full h-14 sm:h-20 block"
        fill="none"
      >
        {swags.map((i) => {
          const x0 = i * 200;
          const xm = x0 + 100;
          const x1 = x0 + 200;
          return (
            <g key={i}>
              {/* Antique gold cord */}
              <path
                d={`M${x0} 4 Q${xm} 64 ${x1} 4`}
                stroke={goldColor}
                strokeWidth="1.4"
                strokeOpacity="0.65"
              />
              {/* Botanical banana-leaf accents */}
              <path
                d={`M${x0 + 36} 18 Q${x0 + 24} 34 ${x0 + 38} 44 Q${x0 + 50} 32 ${x0 + 36} 18Z`}
                fill="#4D7738"
                fillOpacity="0.72"
              />
              <path
                d={`M${x0 + 164} 18 Q${x0 + 150} 32 ${x0 + 162} 44 Q${x0 + 176} 34 ${x0 + 164} 18Z`}
                fill="#4D7738"
                fillOpacity="0.72"
              />
              {/* Creamy white jasmine (mogra) blossoms along the swag */}
              <circle cx={x0 + 20} cy="13" r="6" fill="#FFFDF5" fillOpacity="0.92" stroke="#E5D5B8" strokeWidth="0.7" />
              <circle cx={x0 + 48} cy="25" r="5.5" fill="#FFF8E8" fillOpacity="0.92" stroke="#E5D5B8" strokeWidth="0.7" />
              <circle cx={x0 + 72} cy="32" r="6.5" fill="#FFFDF5" fillOpacity="0.95" stroke="#E5D5B8" strokeWidth="0.7" />
              <circle cx={xm} cy="36" r="7.5" fill="#FFFDF5" fillOpacity="0.96" stroke="#DFCCB0" strokeWidth="0.8" />
              <circle cx={xm} cy="36" r="2.8" fill="#E8B872" fillOpacity="0.7" />
              <circle cx={x0 + 128} cy="32" r="6.5" fill="#FFFDF5" fillOpacity="0.95" stroke="#E5D5B8" strokeWidth="0.7" />
              <circle cx={x0 + 152} cy="25" r="5.5" fill="#FFF8E8" fillOpacity="0.92" stroke="#E5D5B8" strokeWidth="0.7" />
              <circle cx={x0 + 180} cy="13" r="6" fill="#FFFDF5" fillOpacity="0.92" stroke="#E5D5B8" strokeWidth="0.7" />
              {/* Vertical jasmine strand dropping to a blush pink lotus bud */}
              <line x1={xm} y1="43" x2={xm} y2="66" stroke="#EFE4CE" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx={xm} cy="49" r="3.6" fill="#FFFDF5" fillOpacity="0.95" />
              <circle cx={xm} cy="56" r="3.6" fill="#FFF9EC" fillOpacity="0.95" />
              <circle cx={xm} cy="63" r="3.4" fill="#FFFDF5" fillOpacity="0.95" />
              {/* Small green calyx */}
              <path d={`M${xm - 4} 67 Q${xm} 64 ${xm + 4} 67 L${xm} 71 Z`} fill="#587E40" fillOpacity="0.85" />
              {/* Hanging pink lotus bud */}
              <path
                d={`M${xm} 68 C${xm - 8} 74 ${xm - 8} 86 ${xm} 93 C${xm + 8} 86 ${xm + 8} 74 ${xm} 68Z`}
                fill="#EE9FB2"
                fillOpacity="0.92"
              />
              <path
                d={`M${xm} 70 C${xm - 4} 76 ${xm - 4} 85 ${xm} 91 C${xm + 4} 85 ${xm + 4} 76 ${xm} 70Z`}
                fill="#F8CED8"
                fillOpacity="0.9"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Lush Pink Lotus, White Jasmine (Mogra) & Banana-Leaf Corner Cluster matching the hero portrait */
export const FloralCluster: React.FC<{
  className?: string;
  accentColor?: string;
}> = ({ className = '', accentColor = '#B5863C' }) => (
  <svg viewBox="0 0 150 150" fill="none" aria-hidden="true" className={className}>
    {/* Tall banana-leaf blades */}
    <path
      d="M14 58 C28 34 52 28 68 38 C52 54 30 62 14 58Z"
      fill="#4D7738"
      fillOpacity="0.62"
    />
    <path
      d="M18 55 C34 45 50 41 64 39"
      stroke="#85AC68"
      strokeWidth="0.9"
      strokeOpacity="0.55"
    />
    <path
      d="M42 10 C58 24 62 46 50 64 C38 48 34 26 42 10Z"
      fill="#5E8A46"
      fillOpacity="0.54"
    />
    <path
      d="M44 16 C48 32 49 46 49 60"
      stroke="#96BA78"
      strokeWidth="0.9"
      strokeOpacity="0.5"
    />
    <path
      d="M66 26 C84 18 100 22 108 32 C92 40 76 38 66 26Z"
      fill="#4D7738"
      fillOpacity="0.46"
    />
    <path
      d="M10 88 C16 70 30 60 44 64 C34 80 22 88 10 88Z"
      fill="#5E8A46"
      fillOpacity="0.44"
    />
    {/* Open pink lotus blossom */}
    <g transform="translate(36 38)">
      <ellipse cx="0" cy="-12" rx="6.5" ry="13" fill="#E389A0" fillOpacity="0.82" />
      <ellipse cx="-11" cy="-6" rx="6" ry="12" transform="rotate(-38 -11 -6)" fill="#EE9FB2" fillOpacity="0.84" />
      <ellipse cx="11" cy="-6" rx="6" ry="12" transform="rotate(38 11 -6)" fill="#EE9FB2" fillOpacity="0.84" />
      <ellipse cx="-14" cy="4" rx="5.5" ry="11" transform="rotate(-68 -14 4)" fill="#F3B8C6" fillOpacity="0.82" />
      <ellipse cx="14" cy="4" rx="5.5" ry="11" transform="rotate(68 14 4)" fill="#F3B8C6" fillOpacity="0.82" />
      <ellipse cx="-6" cy="-4" rx="5" ry="10" transform="rotate(-18 -6 -4)" fill="#FAD3DD" fillOpacity="0.92" />
      <ellipse cx="6" cy="-4" rx="5" ry="10" transform="rotate(18 6 -4)" fill="#FAD3DD" fillOpacity="0.92" />
      <circle cx="0" cy="0" r="4.5" fill="#E8B95B" fillOpacity="0.85" />
    </g>
    {/* White jasmine (mogra) flower cluster */}
    {[
      [62, 52, 6.2],
      [73, 47, 5.5],
      [68, 62, 5.8],
      [54, 64, 5.2],
      [22, 68, 5.6],
      [78, 22, 5.2],
      [88, 28, 4.6],
      [34, 78, 5.0],
    ].map(([cx, cy, r], idx) => (
      <g key={idx}>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="#FFFDF6"
          fillOpacity="0.94"
          stroke={accentColor}
          strokeWidth="0.45"
          strokeOpacity="0.45"
        />
        <circle cx={cx} cy={cy} r={r * 0.3} fill="#E6C57A" fillOpacity="0.55" />
      </g>
    ))}
    {/* Hanging pink lotus bud */}
    <path d="M58 76 C52 84 53 95 58 102 C63 95 64 84 58 76Z" fill="#EE9FB2" fillOpacity="0.88" />
    <path d="M58 79 C55 85 55 93 58 99 C61 93 61 85 58 79Z" fill="#FAD3DD" fillOpacity="0.88" />
    <path d="M54 75 Q58 72 62 75 L58 79 Z" fill="#4D7738" fillOpacity="0.78" />
  </svg>
);

/** Vertical Hanging White Jasmine & Pink Lotus Strand matching the hero arch drapes */
export const LotusJasmineGarland: React.FC<{
  className?: string;
  heightClass?: string;
}> = ({ className = '', heightClass = 'h-36 sm:h-48' }) => (
  <svg
    viewBox="0 0 36 180"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none w-7 sm:w-9 ${heightClass} ${className}`}
  >
    <line x1="18" y1="0" x2="18" y2="146" stroke="#EFE2CC" strokeWidth="2.4" />
    {[10, 22, 34, 46, 58, 70, 82, 94, 106, 118, 130, 142].map((y, idx) => (
      <g key={y}>
        <circle
          cx={idx % 2 === 0 ? 15 : 21}
          cy={y}
          r="5"
          fill="#FFFDF5"
          fillOpacity="0.92"
          stroke="#E0CFAF"
          strokeWidth="0.6"
        />
        <circle
          cx={idx % 2 === 0 ? 21 : 15}
          cy={y + 3}
          r="4.2"
          fill="#FFF8EA"
          fillOpacity="0.88"
        />
      </g>
    ))}
    {/* Green calyx & pink lotus bud drop */}
    <path d="M12 146 Q18 142 24 146 L18 152 Z" fill="#4D7738" fillOpacity="0.85" />
    <path d="M18 148 C9 156 9 169 18 178 C27 169 27 156 18 148Z" fill="#EE9FB2" fillOpacity="0.92" />
    <path d="M18 151 C13 158 13 168 18 175 C23 168 23 158 18 151Z" fill="#FAD3DD" fillOpacity="0.9" />
  </svg>
);

/** Glowing Fairy-Light String for celebratory atmosphere */
export const FairyLights: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#FCD34D',
}) => (
  <svg
    viewBox="0 0 800 56"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none w-full h-10 sm:h-14 ${className}`}
  >
    <path
      d="M0 10 Q200 46 400 12 Q600 46 800 10"
      stroke={color}
      strokeWidth="0.9"
      strokeOpacity="0.45"
    />
    {[60, 140, 220, 310, 400, 490, 580, 660, 740].map((cx, i) => {
      const cy = i === 4 ? 14 : i % 2 === 0 ? 22 : 28;
      return (
        <g key={cx}>
          <circle cx={cx} cy={cy} r="7" fill={color} fillOpacity="0.18" />
          <circle cx={cx} cy={cy} r="2.6" fill="#FFFBEB" fillOpacity="0.85" />
        </g>
      );
    })}
  </svg>
);

/** Glowing Diya icon for timeline markers */
export const DiyaMarker: React.FC<{ color: string; className?: string }> = ({
  color,
  className = 'w-7 h-7',
}) => (
  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
    <circle cx="18" cy="11" r="7" fill="#FBBF24" fillOpacity="0.28" className="diya-glow" />
    <path
      d="M18 5C20.5 9 21.5 12 18 15C14.5 12 15.5 9 18 5Z"
      fill="#F59E0B"
    />
    <path d="M18 8.5C19.2 10.5 19.4 12 18 13.5C16.6 12 16.8 10.5 18 8.5Z" fill="#FEF3C7" />
    <path
      d="M7 20C7 25.5 11.8 29 18 29C24.2 29 29 25.5 29 20H7Z"
      fill={color}
      stroke="#D4AF37"
      strokeWidth="1"
    />
  </svg>
);

/** Organic scalloped / curved wave section divider */
export const WaveDivider: React.FC<{
  fill: string;
  flip?: boolean;
  className?: string;
}> = ({ fill, flip = false, className = '' }) => (
  <div
    aria-hidden="true"
    className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
      flip ? 'rotate-180' : ''
    } ${className}`}
  >
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className="w-full h-9 sm:h-14 block"
    >
      <path
        d="M0,32 C240,72 480,0 720,34 C960,68 1200,4 1440,36 L1440,72 L0,72 Z"
        fill={fill}
      />
    </svg>
  </div>
);
