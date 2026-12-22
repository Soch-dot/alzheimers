import React from 'react';
import { motion } from 'framer-motion';

/**
 * Custom editorial vector illustrations built inline so CogniGuard stays
 * 100% offline-capable with zero external copyright or CDN dependencies.
 * All strokes/fills bind directly to CSS theme tokens (consistent across
 * light, dark, and high-contrast themes) and framer-motion layers on gentle
 * ambient animation.
 */

export const HeroCognitiveVector: React.FC = () => {
  return (
    <div className="relative w-full max-w-[400px] mx-auto select-none">
      <svg
        viewBox="0 0 380 320"
        className="w-full h-auto"
        role="img"
        aria-label="CogniGuard calm cognitive check-up illustration"
      >
        <defs>
          <linearGradient id="cgRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--accent)" />
          </linearGradient>
          <linearGradient id="cgTabletGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--bg-card)" />
            <stop offset="100%" stopColor="var(--bg-subtle)" />
          </linearGradient>
        </defs>

        {/* Soft architectural backdrop with breathing halo */}
        <motion.circle
          cx="190"
          cy="158"
          r="126"
          fill="var(--accent-soft)"
          animate={{ opacity: [0.45, 0.68, 0.45], scale: [1, 1.03, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '190px 158px' }}
        />
        <motion.circle
          cx="190"
          cy="158"
          r="112"
          fill="none"
          stroke="url(#cgRingGradient)"
          strokeWidth="1.8"
          strokeDasharray="6 8"
          opacity="0.4"
          animate={{ rotate: 360 }}
          transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '190px 158px' }}
        />

        {/* Orbiting satellite dot */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '190px 158px' }}
        >
          <circle cx="190" cy="46" r="5" fill="var(--accent)" opacity="0.85" />
          <circle cx="190" cy="46" r="9" fill="none" stroke="var(--accent)" strokeWidth="1.5" opacity="0.3" />
        </motion.g>

        {/* Floating medical plus sparks */}
        {[
          { x: 62, y: 60, d: 0 },
          { x: 318, y: 96, d: 0.9 },
          { x: 84, y: 258, d: 1.7 },
          { x: 312, y: 250, d: 2.4 },
        ].map((s) => (
          <motion.path
            key={`${s.x}-${s.y}`}
            d={`M${s.x} ${s.y - 7}v14M${s.x - 7} ${s.y}h14`}
            stroke="var(--primary)"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
            animate={{ opacity: [0.18, 0.55, 0.18], scale: [0.9, 1.08, 0.9] }}
            transition={{ duration: 3.6, delay: s.d, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${s.x}px ${s.y}px` }}
          />
        ))}

        {/* Stylized tablet / screening card */}
        <motion.g
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <rect
            x="108"
            y="58"
            width="164"
            height="204"
            rx="24"
            fill="url(#cgTabletGradient)"
            stroke="var(--border-subtle)"
            strokeWidth="2.5"
          />
          <rect x="164" y="72" width="52" height="5" rx="2.5" fill="var(--border-subtle)" />
        </motion.g>

        {/* Calm brain-shield emblem inside card */}
        <motion.g
          animate={{ scale: [1, 1.035, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '190px 138px' }}
        >
          <circle cx="190" cy="138" r="42" fill="var(--accent-soft)" />
          <g stroke="var(--primary)" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M190 108c-14 0-25 10-26 24-7 2-12 9-12 18 0 9 6 17 14 19 2 10 10 17 20 17h4v-78z" />
            <path d="M190 108c14 0 25 10 26 24 7 2 12 9 12 18 0 9-6 17-14 19-2 10-10 17-20 17h-4v-78z" />
            <path d="M172 132c5 2 8 7 8 13" opacity="0.7" />
            <path d="M208 132c-5 2-8 7-8 13" opacity="0.7" />
          </g>
        </motion.g>

        {/* Subtle progress bars that fill in on reveal */}
        <rect x="132" y="198" width="116" height="9" rx="4.5" fill="var(--bg-subtle)" />
        <motion.rect
          x="132"
          y="198"
          height="9"
          rx="4.5"
          fill="var(--primary)"
          initial={{ width: 0 }}
          whileInView={{ width: 88 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
        />
        <rect x="132" y="218" width="116" height="9" rx="4.5" fill="var(--bg-subtle)" />
        <motion.rect
          x="132"
          y="218"
          height="9"
          rx="4.5"
          fill="var(--success)"
          initial={{ width: 0 }}
          whileInView={{ width: 66 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
        />

        {/* Live heartbeat trace */}
        <motion.path
          d="M132 246h20l6-11 9 21 7-15 5 5h24"
          fill="none"
          stroke="var(--success)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
        />

        {/* Floating Score Pill */}
        <motion.g
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
        >
          <motion.g
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect
              x="14"
              y="78"
              width="128"
              height="56"
              rx="16"
              fill="var(--bg-card)"
              stroke="var(--border-subtle)"
              strokeWidth="2"
            />
            <text x="30" y="100" fill="var(--text-muted)" fontSize="9.5" fontWeight="800" letterSpacing="0.5">
              MEMORY CHECK
            </text>
            <text x="30" y="121" fill="var(--text-main)" fontSize="16" fontWeight="900">
              28 / 30
            </text>
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 18 }}
              style={{ transformOrigin: '124px 106px' }}
            >
              <circle cx="124" cy="106" r="9" fill="var(--success)" />
              <path
                d="M119.8 106l3 3 5.4-6"
                stroke="var(--bg-card)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </motion.g>
          </motion.g>
        </motion.g>

        {/* Floating Offline Pill */}
        <motion.g
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
        >
          <motion.g
            animate={{ y: [4, -4, 4] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect
              x="246"
              y="188"
              width="116"
              height="54"
              rx="16"
              fill="var(--bg-card)"
              stroke="var(--border-subtle)"
              strokeWidth="2"
            />
            <path
              d="M341 197l7 2.8v5c0 4.3-2.9 7.9-7 9-4.1-1.1-7-4.7-7-9v-5l7-2.8z"
              fill="var(--soft-emerald)"
              stroke="var(--success)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <text x="262" y="209" fill="var(--text-muted)" fontSize="9.5" fontWeight="800" letterSpacing="0.5">
              PRIVACY
            </text>
            <text x="262" y="229" fill="var(--primary)" fontSize="14.5" fontWeight="900">
              100% Offline
            </text>
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
};

export const PentagonVisionVector: React.FC = () => {
  return (
    <svg viewBox="0 0 260 120" className="w-full max-w-[260px] h-28 mx-auto" aria-hidden="true">
      <defs>
        <linearGradient id="cgPentCanvas" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--bg-card)" />
          <stop offset="100%" stopColor="var(--bg-subtle)" />
        </linearGradient>
      </defs>
      {/* Canvas card frame */}
      <rect
        x="18"
        y="8"
        width="224"
        height="104"
        rx="18"
        fill="url(#cgPentCanvas)"
        stroke="var(--border-subtle)"
        strokeWidth="2"
      />
      {/* Soft drawing grid dots */}
      {[56, 96, 136, 176, 216].map((x) =>
        [34, 60, 86].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="var(--border-strong)" opacity="0.5" />
        ))
      )}
      <motion.polygon
        points="92,26 128,50 114,90 70,90 56,50"
        fill="var(--accent-soft)"
        stroke="var(--primary)"
        strokeWidth="3"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />
      <motion.polygon
        points="156,30 192,54 178,94 134,94 120,54"
        fill="var(--soft-emerald)"
        stroke="var(--success)"
        strokeWidth="3"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.25 }}
      />
      {/* Intersection highlight nodes */}
      <motion.circle
        cx="122"
        cy="70"
        r="5"
        fill="var(--primary)"
        stroke="var(--bg-card)"
        strokeWidth="2"
        animate={{ scale: [1, 1.22, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '122px 70px' }}
      />
      <motion.circle
        cx="131"
        cy="54"
        r="5"
        fill="var(--success)"
        stroke="var(--bg-card)"
        strokeWidth="2"
        animate={{ scale: [1, 1.22, 1] }}
        transition={{ duration: 2.2, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '131px 54px' }}
      />
    </svg>
  );
};

export const VoiceWaveVector: React.FC = () => {
  const bars = [16, 28, 22, 40, 30, 44, 24, 34, 18];
  return (
    <svg viewBox="0 0 180 64" className="w-40 h-14" aria-hidden="true">
      {/* Mini speaker badge */}
      <circle cx="24" cy="32" r="16" fill="var(--accent-soft)" />
      <path
        d="M17 29h4l5-4v14l-5-4h-4z"
        fill="var(--primary)"
      />
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={52 + i * 13}
          y={(64 - h) / 2}
          width="7"
          height={h}
          rx="3.5"
          fill={i % 2 === 0 ? 'var(--primary)' : 'var(--success)'}
          animate={{ scaleY: [0.55, 1.1, 0.55] }}
          transition={{
            duration: 1.5,
            delay: i * 0.1,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: `${55.5 + i * 13}px 32px` }}
        />
      ))}
    </svg>
  );
};

/* Mini illustrations for the 3-step journey cards */

export const StepLanguageVector: React.FC = () => (
  <svg viewBox="0 0 96 56" className="w-24 h-14" aria-hidden="true">
    <circle cx="30" cy="28" r="17" fill="var(--accent-soft)" stroke="var(--primary)" strokeWidth="2.2" />
    <path d="M13.5 28h33" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.65" />
    <path
      d="M30 11.5c7.5 5 7.5 28 0 33M30 11.5c-7.5 5-7.5 28 0 33"
      stroke="var(--primary)"
      strokeWidth="1.8"
      strokeLinecap="round"
      fill="none"
      opacity="0.65"
    />
    <rect x="56" y="6" width="32" height="18" rx="8" fill="var(--bg-card)" stroke="var(--success)" strokeWidth="2" />
    <circle cx="65" cy="15" r="1.9" fill="var(--success)" />
    <circle cx="72" cy="15" r="1.9" fill="var(--success)" />
    <circle cx="79" cy="15" r="1.9" fill="var(--success)" />
    <path d="M60 24l-4 6 8-4" fill="var(--bg-card)" stroke="var(--success)" strokeWidth="2" strokeLinejoin="round" />
    <rect x="62" y="32" width="28" height="16" rx="8" fill="var(--soft-emerald)" stroke="var(--success)" strokeWidth="2" />
    <rect x="68" y="38" width="16" height="3.5" rx="1.75" fill="var(--success)" opacity="0.8" />
  </svg>
);

export const StepCardsVector: React.FC = () => (
  <svg viewBox="0 0 96 56" className="w-24 h-14" aria-hidden="true">
    <rect
      x="42"
      y="6"
      width="46"
      height="34"
      rx="9"
      fill="var(--bg-card)"
      stroke="var(--border-strong)"
      strokeWidth="2"
      transform="rotate(6 65 23)"
    />
    <rect x="8" y="12" width="46" height="34" rx="9" fill="var(--accent-soft)" stroke="var(--primary)" strokeWidth="2.2" />
    <circle cx="22" cy="23" r="5.5" fill="none" stroke="var(--primary)" strokeWidth="2.2" />
    <path
      d="M13 41l10-11 8 8 6-6 9 9"
      fill="none"
      stroke="var(--primary)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M70 14l2.2 5.6 5.6 2.2-5.6 2.2-2.2 5.6-2.2-5.6-5.6-2.2 5.6-2.2z"
      fill="var(--warm-amber)"
    />
  </svg>
);

export const StepReportVector: React.FC = () => (
  <svg viewBox="0 0 96 56" className="w-24 h-14" aria-hidden="true">
    <rect x="26" y="6" width="44" height="44" rx="9" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="2.2" />
    <rect x="34" y="15" width="22" height="4" rx="2" fill="var(--border-subtle)" />
    <rect x="34" y="24" width="28" height="4" rx="2" fill="var(--border-subtle)" />
    <rect x="34" y="33" width="16" height="4" rx="2" fill="var(--border-subtle)" />
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 240, damping: 16, delay: 0.2 }}
      style={{ transformOrigin: '66px 44px' }}
    >
      <circle cx="66" cy="44" r="10" fill="var(--success)" />
      <path
        d="M61.5 44l3 3 5.5-6"
        stroke="var(--bg-card)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </motion.g>
  </svg>
);
