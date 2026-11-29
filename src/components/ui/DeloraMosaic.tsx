import {motion} from 'motion/react';

/**
 * DeloraMosaicBackdrop
 * Mozaik geometris khas Delora terinspirasi dari ornamen geometris modern & tenun Toba,
 * dirancang dalam palet Navy (#17324D), Biru (#2563A6), Teal (#168C8C), dan Sky (#EAF2FA).
 */
export function DeloraMosaicBackdrop({className = ''}: {className?: string}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#17324D] ${className}`}
      aria-hidden="true"
    >
      {/* Tiling Geometric Mosaic Pattern */}
      <svg
        className="h-full w-full opacity-95"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="delora-mosaic-tile"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            {/* Tile 1 (0,0): Navy square with rotated teal diamond & sky center */}
            <rect x="0" y="0" width="80" height="80" fill="#17324D" />
            <polygon points="40,6 74,40 40,74 6,40" fill="#2563A6" />
            <polygon points="40,18 62,40 40,62 18,40" fill="#2DD4BF" />
            <circle cx="40" cy="40" r="10" fill="#17324D" />

            {/* Tile 2 (80,0): Diagonal split + quarter circle */}
            <rect x="80" y="0" width="80" height="80" fill="#EAF2FA" />
            <polygon points="80,0 160,0 80,80" fill="#168C8C" />
            <path d="M160 80 L160 20 A60 60 0 0 0 100 80 Z" fill="#2563A6" />
            <circle cx="140" cy="60" r="10" fill="#FFFFFF" />

            {/* Tile 3 (0,80): Arch & Concentric Ring */}
            <rect x="0" y="80" width="80" height="80" fill="#2563A6" />
            <path d="M0 160 A80 80 0 0 1 80 80 L80 160 Z" fill="#17324D" />
            <circle cx="52" cy="132" r="20" fill="#168C8C" />
            <circle cx="52" cy="132" r="9" fill="#EAF2FA" />

            {/* Tile 4 (80,80): Bauhaus Geometric Cross & Triangle */}
            <rect x="80" y="80" width="80" height="80" fill="#168C8C" />
            <polygon points="80,80 160,80 120,120" fill="#2DD4BF" />
            <polygon points="80,160 160,160 120,120" fill="#17324D" />
            <rect x="108" y="108" width="24" height="24" rx="5" fill="#FFFFFF" />
            <rect x="115" y="115" width="10" height="10" rx="2" fill="#2563A6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#delora-mosaic-tile)" />
      </svg>

      {/* Subtle Floating Animated Geometric Highlights */}
      <motion.div
        animate={{y: [0, -8, 0], rotate: [0, 6, 0]}}
        transition={{duration: 8, repeat: Infinity, ease: 'easeInOut'}}
        className="absolute -top-6 -right-6 h-32 w-32 rounded-3xl bg-[#2DD4BF]/20 blur-[1px]"
      />
      <motion.div
        animate={{y: [0, 10, 0], rotate: [0, -8, 0]}}
        transition={{duration: 10, repeat: Infinity, ease: 'easeInOut'}}
        className="absolute bottom-6 -left-8 h-36 w-36 rounded-full bg-[#7CC4FA]/15"
      />
    </div>
  );
}

/**
 * DeloraMosaicOrnament
 * Ornamen sudut mozaik halus untuk Hero Card / Banner di Beranda & Mobile Sheet.
 */
export function DeloraMosaicOrnament({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Top-right geometric cluster */}
      <rect x="110" y="0" width="55" height="55" fill="#2563A6" fillOpacity="0.45" />
      <polygon points="165,0 220,0 220,55" fill="#2DD4BF" fillOpacity="0.35" />
      <polygon points="165,0 165,55 220,55" fill="#168C8C" fillOpacity="0.45" />

      {/* Center diamond tile */}
      <rect x="165" y="55" width="55" height="55" fill="#1E3F60" fillOpacity="0.6" />
      <polygon points="192.5,63 212,82.5 192.5,102 173,82.5" fill="#7CC4FA" fillOpacity="0.32" />
      <circle cx="192.5" cy="82.5" r="7" fill="#2DD4BF" fillOpacity="0.55" />

      {/* Quarter circle & arch */}
      <path
        d="M110 55 L165 55 A55 55 0 0 1 110 110 Z"
        fill="#168C8C"
        fillOpacity="0.35"
      />
      <path
        d="M165 165 A55 55 0 0 1 220 110 L220 165 Z"
        fill="#2563A6"
        fillOpacity="0.4"
      />
      <circle cx="196" cy="146" r="11" fill="#FFFFFF" fillOpacity="0.16" />

      {/* Subtle Toba contour arc */}
      <path
        d="M10 190 C60 155 110 205 165 168 C190 152 205 158 220 148"
        stroke="#2DD4BF"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M35 212 C85 180 130 218 185 186"
        stroke="#FFFFFF"
        strokeOpacity="0.14"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * DeloraMosaicStrip
 * Pita mozaik tipis untuk aksen header drawer mobile & kartu profil.
 */
export function DeloraMosaicStrip({className = ''}: {className?: string}) {
  return (
    <div className={`h-2.5 w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg className="h-full w-full" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="delora-strip" width="48" height="10" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="12" height="10" fill="#17324D" />
            <polygon points="12,0 24,0 18,10" fill="#2563A6" />
            <polygon points="12,10 24,0 24,10" fill="#168C8C" />
            <rect x="24" y="0" width="12" height="10" fill="#2DD4BF" />
            <polygon points="36,0 48,5 36,10" fill="#7CC4FA" />
            <polygon points="48,0 48,10 36,5" fill="#2563A6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#delora-strip)" />
      </svg>
    </div>
  );
}
