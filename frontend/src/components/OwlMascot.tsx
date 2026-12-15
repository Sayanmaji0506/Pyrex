import type { ReactNode } from 'react';

export type OwlMood = 'happy' | 'thinking' | 'celebrating' | 'wink';

interface OwlMascotProps {
  size?: number;
  mood?: OwlMood;
  className?: string;
  label?: string;
}

/**
 * Custom SVG of the Pyrex mascot: an orange cartoon owl wearing
 * round spectacles and a crisp blue bowtie.
 */
export function OwlMascot({
  size = 80,
  mood = 'happy',
  className = '',
  label = 'Pyrex Owl Mascot',
}: OwlMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={label}
    >
      {/* Subtle ground shadow */}
      <ellipse cx="60" cy="112" rx="34" ry="5" fill="#050814" fillOpacity="0.45" />

      {/* Talons / Feet */}
      <path d="M44 103 L40 110 M46 103 L46 111 M48 103 L52 110" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M72 103 L68 110 M74 103 L74 111 M76 103 L80 110" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />

      {/* Left & Right Wings */}
      <path
        d={
          mood === 'celebrating'
            ? 'M22 52 C8 40, 10 26, 24 34 L30 62 Z'
            : 'M24 52 C12 60, 13 84, 27 89 L32 64 Z'
        }
        fill="#EA580C"
        stroke="#9A3412"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d={
          mood === 'celebrating'
            ? 'M98 52 C112 40, 110 26, 96 34 L90 62 Z'
            : 'M96 52 C108 60, 107 84, 93 89 L88 64 Z'
        }
        fill="#EA580C"
        stroke="#9A3412"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Ear Tufts */}
      <path d="M28 30 L21 12 L42 22 Z" fill="#FF9600" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M92 30 L99 12 L78 22 Z" fill="#FF9600" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Main Round Owl Body */}
      <rect x="23" y="20" width="74" height="84" rx="36" fill="#FF9600" stroke="#9A3412" strokeWidth="3" />

      {/* Belly Patch */}
      <ellipse cx="60" cy="81" rx="22" ry="18" fill="#FED7AA" />
      {/* Belly Feather Chevrons */}
      <path d="M51 78 Q55 82 59 78 M61 78 Q65 82 69 78" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
      <path d="M54 86 Q60 90 66 86" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />

      {/* Face Eye Discs */}
      <circle cx="44" cy="48" r="15" fill="#FFF7ED" />
      <circle cx="76" cy="48" r="15" fill="#FFF7ED" />

      {/* Eyes */}
      {mood === 'wink' ? (
        <>
          <circle cx="44" cy="48" r="7" fill="#0F172A" />
          <circle cx="46.5" cy="45.5" r="2.4" fill="#FFFFFF" />
          <path d="M68 48 Q76 41 84 48" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </>
      ) : mood === 'celebrating' ? (
        <>
          <path d="M36 49 Q44 40 52 49" stroke="#0F172A" strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <path d="M68 49 Q76 40 84 49" stroke="#0F172A" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx={mood === 'thinking' ? 46 : 44} cy={mood === 'thinking' ? 46 : 48} r="7" fill="#0F172A" />
          <circle cx={mood === 'thinking' ? 48 : 46.5} cy={mood === 'thinking' ? 44 : 45.5} r="2.4" fill="#FFFFFF" />
          <circle cx={mood === 'thinking' ? 78 : 76} cy={mood === 'thinking' ? 46 : 48} r="7" fill="#0F172A" />
          <circle cx={mood === 'thinking' ? 80 : 78.5} cy={mood === 'thinking' ? 44 : 45.5} r="2.4" fill="#FFFFFF" />
        </>
      )}

      {/* Round Glasses */}
      <circle cx="44" cy="48" r="16.5" stroke="#1E293B" strokeWidth="3.6" fill="#38BDF8" fillOpacity="0.1" />
      <circle cx="76" cy="48" r="16.5" stroke="#1E293B" strokeWidth="3.6" fill="#38BDF8" fillOpacity="0.1" />
      {/* Glasses Bridge & Temples */}
      <path d="M59.5 47 H60.5" stroke="#1E293B" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M23 45 L27.5 47" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <path d="M97 45 L92.5 47" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      {/* Lens Glints */}
      <path d="M34 40 L38 36" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
      <path d="M66 40 L70 36" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />

      {/* Golden Beak */}
      <path d="M55 56 L65 56 L60 65 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />

      {/* Signature Blue Bowtie */}
      <path d="M60 71 L45 64 V78 Z" fill="#1CB0F6" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 71 L75 64 V78 Z" fill="#1CB0F6" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
      <rect x="56" y="67" width="8" height="8" rx="2.5" fill="#0284C7" stroke="#075985" strokeWidth="1.8" />
    </svg>
  );
}

interface MascotBubbleProps {
  children: ReactNode;
  mood?: OwlMood;
  owlSize?: number;
  className?: string;
  align?: 'left' | 'right';
}

/**
 * Owl mascot paired with a Duolingo-inspired rounded-2xl border-2 speech bubble.
 */
export function MascotSpeechBubble({
  children,
  mood = 'happy',
  owlSize = 68,
  className = '',
  align = 'left',
}: MascotBubbleProps) {
  return (
    <div
      className={`flex items-center gap-4 ${
        align === 'right' ? 'flex-row-reverse' : 'flex-row'
      } ${className}`}
    >
      <OwlMascot size={owlSize} mood={mood} className="shrink-0 drop-shadow-lg" />
      <div className="relative rounded-2xl border-2 border-[#334155] bg-[#131F24] px-4 py-3 text-sm leading-relaxed text-slate-100 shadow-lg">
        <span
          aria-hidden="true"
          className={`absolute top-1/2 -translate-y-1/2 h-3.5 w-3.5 rotate-45 border-[#334155] bg-[#131F24] ${
            align === 'right'
              ? '-right-2 border-t-2 border-r-2'
              : '-left-2 border-b-2 border-l-2'
          }`}
        />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
