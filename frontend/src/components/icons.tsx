import React from 'react';

/**
 * Shared inline SVG icon set — keeps CogniGuard free of emoji glyphs and
 * external icon dependencies. Strokes inherit `currentColor` so icons adapt
 * to every theme (light, dark, high contrast) automatically.
 */

interface IconProps {
  className?: string;
}

const iconBase = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

export const ArrowRightIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2.6} {...iconBase}>
    <path d="M4.5 12h15" />
    <path d="M13.5 6l6 6-6 6" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2.6} {...iconBase}>
    <path d="M6 6l12 12" />
    <path d="M18 6L6 18" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={3} {...iconBase}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const XMarkIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={3} {...iconBase}>
    <path d="M6 6l12 12" />
    <path d="M18 6L6 18" />
  </svg>
);

export const FileTextIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="M8 13h8M8 17h5" />
  </svg>
);

export const ContrastIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2.2} {...iconBase}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3a9 9 0 010 18z" fill="currentColor" stroke="none" />
  </svg>
);

export const SpeakerIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2.2} {...iconBase}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.5 8.5a5 5 0 010 7" />
    <path d="M19 5a9.5 9.5 0 010 14" />
  </svg>
);

export const GlobeIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2.1} {...iconBase}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a15 15 0 014 9 15 15 0 01-4 9 15 15 0 01-4-9 15 15 0 014-9z" />
  </svg>
);

/* ---- Wizard choice-card icons (replace emojis; inherit currentColor) ---- */

export const SproutIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M12 21v-8" />
    <path d="M12 13C12 8 8.5 5 4 5c0 5 3.5 8 8 8z" />
    <path d="M12 10c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5z" />
  </svg>
);

export const SchoolIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M2 9l10-5 10 5-10 5L2 9z" />
    <path d="M6 11.5V17c0 1.2 2.7 2.5 6 2.5s6-1.3 6-2.5v-5.5" />
    <path d="M22 9v6" />
  </svg>
);

export const GradCapIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M2 9l10-5 10 5-10 5L2 9z" />
    <path d="M6 11.5V17c0 1.2 2.7 2.5 6 2.5s6-1.3 6-2.5v-5.5" />
    <path d="M22 9v6" />
    <path d="M12 14v5" />
  </svg>
);

export const BooksIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    <path d="M9 7h7" />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <circle cx="12" cy="12" r="9" />
    <polyline points="8.5 12.2 11 14.7 15.5 9.5" />
  </svg>
);

export const DnaIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M6 3c0 6 12 6 12 12 0 2.5-2 4-4 4s-4-1.5-4-4c0-6-12-6-12-12" transform="translate(4 1) scale(0.85)" />
    <path d="M5 5.5h5M14 18.5h5" />
  </svg>
);

export const BrainIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M9.5 3a3 3 0 00-3 3 3 3 0 00-2 2.8c0 .8.3 1.5.8 2A3 3 0 005 16a3 3 0 003 3 3 3 0 003 2.5h1v-18h-2.5z" />
    <path d="M14.5 3a3 3 0 013 3 3 3 0 012 2.8c0 .8-.3 1.5-.8 2A3 3 0 0119 16a3 3 0 01-3 3 3 3 0 01-3 2.5h-1" />
  </svg>
);

export const ThoughtIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M17 13a5 5 0 10-9.6-2H5a3 3 0 000 6h3.4A5 5 0 0017 13z" />
    <path d="M8 20.5h.01M11.5 21.5h.01" />
  </svg>
);

export const CalmIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 10h.01M15.5 10h.01" />
    <path d="M8.5 15.5c1 .8 2.2 1.2 3.5 1.2s2.5-.4 3.5-1.2" />
  </svg>
);

export const WorriedIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 10h.01M15.5 10h.01" />
    <path d="M8.5 16c1-.8 2.2-1.2 3.5-1.2s2.5.4 3.5 1.2" />
  </svg>
);

export const DistressedIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 9.5l2 1M15.5 9.5l-2 1" />
    <path d="M8.5 16.5c1.2-1.5 5.8-1.5 7 0" />
  </svg>
);

export const NeutralIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 10h.01M15.5 10h.01" />
    <path d="M8.5 15.5h7" />
  </svg>
);

export const SmileIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 10h.01M15.5 10h.01" />
    <path d="M8 14c1.1 1.3 2.5 2 4 2s2.9-.7 4-2" />
  </svg>
);

export const SleepingIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 10.5c.7-.6 1.8-.6 2.5 0M13 10.5c.7-.6 1.8-.6 2.5 0" />
    <path d="M9 15.5h6" />
    <path d="M15.5 4.5l2.5-2v3l2.5-1" strokeWidth="1.8" />
  </svg>
);

export const SofaIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M4 11V8a2 2 0 012-2h12a2 2 0 012 2v3" />
    <path d="M2.5 13a1.5 1.5 0 013 0v2h13v-2a1.5 1.5 0 013 0v3a1.5 1.5 0 01-1.5 1.5h-16A1.5 1.5 0 012.5 16v-3z" />
    <path d="M5 19.5V21M19 19.5V21" />
  </svg>
);

export const WalkIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <circle cx="13" cy="4.5" r="1.8" />
    <path d="M10 21l1.5-6L9 12l1-4.5 3.5 1L16 11l2 .8" />
    <path d="M11.5 15L10 17.5 8 21M12 9l-3 1.5M13.5 13.5L16 15l1 3.5" />
  </svg>
);

export const RunIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <circle cx="15" cy="4.5" r="1.8" />
    <path d="M10 21l1.5-5.5L9 13l1.5-5 4 1.5L17 12l2.5.5" />
    <path d="M11.5 15.5L9.5 18l-2 3M12.5 12l3 1.5 2.5 3.5" />
  </svg>
);

export const StrengthIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M6.5 6.5v11M17.5 6.5v11" />
    <path d="M3.5 9v6M20.5 9v6" />
    <path d="M6.5 12h11" />
  </svg>
);

export const HandshakeIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M11 17l-1.5-1.5a2 2 0 010-2.8l2.3-2.3a2 2 0 012.8 0L16 12" />
    <path d="M2 8l4-3 4 1.5L13 5l5 2.5L21 8" />
    <path d="M6 5l3.5 8.5 2 5M21 8l-3 9" />
  </svg>
);

export const PuzzleIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M4 9h3a2.5 2.5 0 015 0h3v3a2.5 2.5 0 010 5v3H4V9z" transform="scale(0.92) translate(1 0.5)" />
    <path d="M17 4.5h3.5V8" strokeWidth="1.8" />
  </svg>
);

export const StarIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <polygon points="12 3 14.5 8.6 20.5 9.3 16 13.4 17.3 19.4 12 16.3 6.7 19.4 8 13.4 3.5 9.3 9.5 8.6" />
  </svg>
);

export const CaneIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M15 21V8a4 4 0 00-8 0" />
    <circle cx="15" cy="21.2" r="0.01" />
  </svg>
);

export const HomeHeartIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M3 11l9-8 9 8" />
    <path d="M5.5 9.5V20a1 1 0 001 1h11a1 1 0 001-1V9.5" />
    <path d="M12 17.5s-3.5-2.1-3.5-4.4c0-1.2 1-2.1 2.1-2.1.9 0 1.4.5 1.4.5s.5-.5 1.4-.5c1.1 0 2.1.9 2.1 2.1 0 2.3-3.5 4.4-3.5 4.4z" />
  </svg>
);

export const StethoscopeIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 24 24" strokeWidth={2} {...iconBase}>
    <path d="M5 3v6a5 5 0 0010 0V3" />
    <path d="M10 14v2.5a4.5 4.5 0 009 0v-2" />
    <circle cx="19" cy="12" r="2" />
  </svg>
);
