interface LandscapeProps {
  className?: string;
}

/**
 * Codédex-inspired retro pixel-art mountain & starry night landscape backdrop.
 */
export function PixelHeroLandscape({ className = '' }: LandscapeProps) {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070B19" />
          <stop offset="55%" stopColor="#0F1C3A" />
          <stop offset="100%" stopColor="#172A54" />
        </linearGradient>
      </defs>
      <rect width="1440" height="420" fill="url(#skyGrad)" />

      {/* Pixel Stars */}
      <g fill="#FDE68A">
        <rect x="110" y="54" width="6" height="6" />
        <rect x="230" y="92" width="4" height="4" opacity="0.7" />
        <rect x="340" y="38" width="6" height="6" opacity="0.85" />
        <rect x="490" y="76" width="4" height="4" />
        <rect x="610" y="42" width="6" height="6" opacity="0.6" />
        <rect x="780" y="64" width="4" height="4" opacity="0.9" />
        <rect x="920" y="34" width="6" height="6" />
        <rect x="1060" y="88" width="4" height="4" opacity="0.75" />
        <rect x="1220" y="48" width="6" height="6" />
        <rect x="1350" y="102" width="4" height="4" opacity="0.7" />
      </g>

      {/* Pixel Moon */}
      <g transform="translate(1160 56)">
        <rect x="16" y="0" width="48" height="8" fill="#FEF08A" />
        <rect x="8" y="8" width="64" height="8" fill="#FEF08A" />
        <rect x="0" y="16" width="80" height="48" fill="#FDE047" />
        <rect x="8" y="64" width="64" height="8" fill="#FACC15" />
        <rect x="16" y="72" width="48" height="8" fill="#FACC15" />
        <rect x="20" y="24" width="12" height="12" fill="#EAB308" opacity="0.45" />
        <rect x="46" y="42" width="14" height="10" fill="#EAB308" opacity="0.45" />
      </g>

      {/* Far Mountains (Stepped Pixel Silhouettes) */}
      <path
        d="M0 320 H80 V280 H150 V240 H220 V200 H300 V240 H370 V280 H460 V250 H540 V210 H620 V170 H700 V210 H780 V260 H880 V220 H960 V180 H1060 V220 H1140 V270 H1260 V230 H1350 V260 H1440 V420 H0 Z"
        fill="#1E293B"
      />

      {/* Snow Caps on Peaks */}
      <path d="M220 200 H300 V220 H240 V212 H220 Z" fill="#94A3B8" opacity="0.5" />
      <path d="M620 170 H700 V192 H640 V184 H620 Z" fill="#CBD5E1" opacity="0.55" />
      <path d="M960 180 H1060 V200 H980 V190 H960 Z" fill="#CBD5E1" opacity="0.5" />

      {/* Lush Pixel Hills */}
      <path
        d="M0 350 H140 V330 H320 V310 H520 V330 H720 V345 H940 V320 H1160 V335 H1320 V315 H1440 V420 H0 Z"
        fill="#14532D"
      />
      <path
        d="M0 375 H220 V360 H480 V380 H820 V360 H1080 V375 H1440 V420 H0 Z"
        fill="#166534"
      />

      {/* Foreground Pine Trees (Pixel Style) */}
      <g fill="#22C55E">
        <rect x="92" y="330" width="12" height="12" />
        <rect x="84" y="342" width="28" height="12" />
        <rect x="76" y="354" width="44" height="12" />
        <rect x="132" y="338" width="10" height="10" />
        <rect x="126" y="348" width="22" height="12" />
        <rect x="1290" y="324" width="12" height="12" />
        <rect x="1282" y="336" width="28" height="12" />
        <rect x="1274" y="348" width="44" height="12" />
      </g>

      {/* Bottom Ground Transition */}
      <rect x="0" y="396" width="1440" height="24" fill="#0B101E" />
    </svg>
  );
}

/**
 * Pixel-art RPG chapter thumbnail badge for Curriculum Preview Grid.
 */
export function ChapterPixelArt({ chapter, color }: { chapter: number; color: string }) {
  return (
    <svg viewBox="0 0 160 96" className="h-24 w-full rounded-xl bg-[#0B101E]" aria-hidden="true">
      <rect width="160" height="96" fill="#0F172A" />
      {/* Grid horizon */}
      <rect x="0" y="68" width="160" height="28" fill="#131F24" />
      <rect x="0" y="66" width="160" height="4" fill={color} fillOpacity="0.45" />

      {chapter === 1 && (
        <g>
          {/* Terminal campfire / scroll */}
          <rect x="34" y="24" width="92" height="38" rx="4" fill="#1E293B" stroke={color} strokeWidth="3" />
          <rect x="44" y="34" width="38" height="6" fill={color} />
          <rect x="44" y="46" width="58" height="6" fill="#38BDF8" />
          <rect x="108" y="44" width="8" height="10" fill="#58CC02" />
        </g>
      )}
      {chapter === 2 && (
        <g>
          {/* Branching dungeon signposts */}
          <rect x="76" y="22" width="8" height="44" fill="#94A3B8" />
          <rect x="40" y="24" width="44" height="14" fill={color} />
          <rect x="76" y="40" width="48" height="14" fill="#FF9600" />
          <rect x="24" y="54" width="16" height="12" fill="#22C55E" />
          <rect x="120" y="54" width="16" height="12" fill="#22C55E" />
        </g>
      )}
      {chapter === 3 && (
        <g>
          {/* Loop crystal / gear */}
          <rect x="58" y="20" width="44" height="36" fill="none" stroke={color} strokeWidth="6" />
          <rect x="72" y="14" width="16" height="12" fill="#FF9600" />
          <rect x="72" y="50" width="16" height="12" fill="#1CB0F6" />
        </g>
      )}
      {chapter >= 4 && (
        <g>
          {/* Treasure chest & stacked data blocks */}
          <rect x="46" y="28" width="68" height="34" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="3" />
          <rect x="54" y="36" width="16" height="16" fill="#FF9600" />
          <rect x="74" y="36" width="16" height="16" fill="#1CB0F6" />
          <rect x="94" y="36" width="12" height="16" fill="#58CC02" />
        </g>
      )}
    </svg>
  );
}

/**
 * Dark pixel-town skyline banner displayed above the site footer.
 */
export function PixelTownBanner({ className = '' }: LandscapeProps) {
  return (
    <svg
      viewBox="0 0 1440 130"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
    >
      <rect width="1440" height="130" fill="#0B101E" />
      {/* Distant silhouette buildings */}
      <path
        d="M0 130 V84 H60 V62 H120 V84 H190 V48 H260 V84 H330 V70 H410 V92 H500 V40 H580 V92 H660 V64 H750 V84 H840 V50 H920 V84 H1000 V68 H1090 V88 H1180 V44 H1260 V88 H1340 V60 H1440 V130 Z"
        fill="#131F24"
      />
      {/* Lit pixel town windows */}
      <g fill="#FF9600" opacity="0.85">
        <rect x="78" y="76" width="10" height="12" />
        <rect x="208" y="64" width="10" height="12" />
        <rect x="230" y="64" width="10" height="12" />
        <rect x="520" y="56" width="10" height="12" />
        <rect x="544" y="56" width="10" height="12" />
        <rect x="860" y="66" width="10" height="12" />
        <rect x="1200" y="60" width="10" height="12" />
        <rect x="1224" y="60" width="10" height="12" />
      </g>
      <g fill="#1CB0F6" opacity="0.7">
        <rect x="352" y="84" width="10" height="10" />
        <rect x="684" y="78" width="10" height="10" />
        <rect x="1024" y="82" width="10" height="10" />
        <rect x="1364" y="76" width="10" height="10" />
      </g>
      <rect x="0" y="116" width="1440" height="14" fill="#090D16" />
    </svg>
  );
}
