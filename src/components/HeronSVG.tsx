/**
 * Stylised UMak Heron illustrations.
 * HeronMark  — small square icon (used inside the Logo box)
 * HeronHero  — large standalone heron for landing page and auth split panel
 */

/** Compact geometric heron mark — fits inside a rounded square icon box */
export function HeronMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Navy background */}
      <rect width="64" height="64" rx="14" fill="#111c4e" />
      {/* Body — large teardrop */}
      <ellipse cx="32" cy="40" rx="10" ry="13" fill="#f5ec3a" />
      {/* Neck */}
      <rect
        x="29.5"
        y="19"
        width="6"
        height="22"
        rx="3"
        fill="#f5ec3a"
        transform="rotate(-6 32 30)"
      />
      {/* Head */}
      <circle cx="30" cy="16" r="5.5" fill="#f5ec3a" />
      {/* Beak pointing right */}
      <polygon points="33,14.5 46,16 33,17.5" fill="#f5ec3a" />
      {/* Crest feather */}
      <path d="M26.5 12 Q22 4 17 7 Q23 9 26 14Z" fill="#f5ec3a" />
      {/* Left leg */}
      <rect x="27" y="51" width="3.5" height="9" rx="1.75" fill="#f5ec3a" />
      {/* Right leg */}
      <rect x="34" y="51" width="3.5" height="9" rx="1.75" fill="#f5ec3a" />
      {/* Left foot */}
      <path d="M27 60 L23 62 M27 60 L27 62 M27 60 L31 62" stroke="#f5ec3a" strokeWidth="1.4" strokeLinecap="round" />
      {/* Right foot */}
      <path d="M34 60 L30 62 M34 60 L34 62 M34 60 L38 62" stroke="#f5ec3a" strokeWidth="1.4" strokeLinecap="round" />
      {/* Wing fold line */}
      <path d="M23 36 Q32 32 41 36" stroke="#ddd311" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Large elegant heron illustration for the landing page hero and auth panels */
export function HeronHero({ height = 280, className = "" }: { height?: number; className?: string }) {
  const w = Math.round(height * 0.6);
  return (
    <svg
      width={w}
      height={height}
      viewBox="0 0 120 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      {/* Body — large elegant oval */}
      <ellipse cx="62" cy="140" rx="28" ry="38" fill="#f5ec3a" />
      {/* Wing fold — shadow line gives depth */}
      <path
        d="M36 130 Q62 118 88 130 Q75 138 62 140 Q48 138 36 130Z"
        fill="#ddd311"
        opacity="0.6"
      />
      {/* Tail feathers */}
      <path d="M50 175 Q55 190 46 196 Q52 185 54 177Z" fill="#f5ec3a" />
      <path d="M62 178 Q64 194 58 198 Q61 186 62 178Z" fill="#f5ec3a" />
      <path d="M72 174 Q78 188 74 194 Q70 183 70 176Z" fill="#f5ec3a" />
      {/* Neck — long, slightly curved */}
      <path
        d="M56 108 Q52 85 54 60 Q55 50 60 44"
        stroke="#f5ec3a"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      {/* Neck inner */}
      <path
        d="M56 108 Q52 85 54 60 Q55 50 60 44"
        stroke="#fff989"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
      />
      {/* Head */}
      <ellipse cx="62" cy="38" rx="13" ry="11" fill="#f5ec3a" />
      {/* Eye */}
      <circle cx="67" cy="35" r="2.5" fill="#111c4e" />
      <circle cx="67.8" cy="34.3" r="0.8" fill="#f5ec3a" />
      {/* Beak — long, pointed right */}
      <path d="M72 36 L100 38 L72 41Z" fill="#f5ec3a" />
      <path d="M72 38 L100 38" stroke="#ddd311" strokeWidth="0.8" strokeLinecap="round" />
      {/* Crest feathers — long plumes going left/back */}
      <path d="M54 30 Q44 18 32 20 Q42 24 52 32Z" fill="#f5ec3a" />
      <path d="M54 33 Q42 24 28 28 Q40 29 52 36Z" fill="#ddd311" opacity="0.7" />
      {/* Chest plume detail */}
      <path
        d="M54 108 Q46 118 44 130 Q50 120 56 112Z"
        fill="#f5ec3a"
        opacity="0.8"
      />
      {/* Left leg */}
      <path
        d="M55 176 Q53 185 52 196"
        stroke="#f5ec3a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Right leg */}
      <path
        d="M68 177 Q68 186 70 196"
        stroke="#f5ec3a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Left foot */}
      <path d="M52 196 L45 200 M52 196 L52 200 M52 196 L58 200" stroke="#f5ec3a" strokeWidth="2.2" strokeLinecap="round" />
      {/* Right foot */}
      <path d="M70 196 L63 200 M70 196 L70 200 M70 196 L76 200" stroke="#f5ec3a" strokeWidth="2.2" strokeLinecap="round" />
      {/* Wing detail lines */}
      <path d="M36 136 Q62 126 88 136" stroke="#ddd311" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M40 144 Q62 136 84 144" stroke="#ddd311" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.5" />
    </svg>
  );
}
