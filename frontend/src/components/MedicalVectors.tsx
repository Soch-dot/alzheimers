import React from 'react';
import { motion } from 'framer-motion';

export const HeroCognitiveVector: React.FC = () => {
  return (
    <div className="relative w-full max-w-[380px] mx-auto select-none">
      <svg
        viewBox="0 0 360 320"
        className="w-full h-auto"
        role="img"
        aria-label="CogniGuard on-device cognitive screening illustration"
      >
        {/* Outer medical radar rings */}
        <motion.circle
          cx="180"
          cy="160"
          r="128"
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '180px 160px' }}
        />
        <motion.circle
          cx="180"
          cy="160"
          r="98"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeWidth="2"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '180px 160px' }}
        />

        {/* Stylized Brain / Neural Hemisphere */}
        <g stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M180 96c-22 0-40 16-42 38-12 4-20 16-20 30 0 14 9 27 22 31 3 16 17 28 34 28h6V96z" />
          <path d="M180 96c22 0 40 16 42 38 12 4 20 16 20 30 0 14-9 27-22 31-3 16-17 28-34 28h-6V96z" />
          {/* Sulci / Neural pathways */}
          <path d="M150 132c8 4 14 12 14 22" opacity="0.7" />
          <path d="M144 168c10-2 18 4 22 12" opacity="0.7" />
          <path d="M210 132c-8 4-14 12-14 22" opacity="0.7" />
          <path d="M216 168c-10-2-18 4-22 12" opacity="0.7" />
        </g>

        {/* Pulsing Neural Nodes */}
        {[
          { cx: 152, cy: 132, delay: 0 },
          { cx: 208, cy: 132, delay: 0.6 },
          { cx: 146, cy: 168, delay: 1.2 },
          { cx: 214, cy: 168, delay: 1.8 },
          { cx: 180, cy: 112, delay: 0.9 },
        ].map((n, idx) => (
          <motion.circle
            key={idx}
            cx={n.cx}
            cy={n.cy}
            r="5"
            fill="var(--success)"
            animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.4, delay: n.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          />
        ))}

        {/* Floating MMSE Badge */}
        <motion.g
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect
            x="22"
            y="42"
            width="112"
            height="52"
            rx="14"
            fill="var(--bg-card)"
            stroke="var(--border-subtle)"
            strokeWidth="2"
          />
          <text x="36" y="62" fill="var(--text-muted)" fontSize="10" fontWeight="700">
            MMSE SCORE
          </text>
          <text x="36" y="82" fill="var(--text-main)" fontSize="16" fontWeight="800">
            28 / 30
          </text>
          <circle cx="114" cy="68" r="8" fill="var(--success)" />
        </motion.g>

        {/* Floating Offline Shield Badge */}
        <motion.g
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect
            x="222"
            y="224"
            width="124"
            height="54"
            rx="14"
            fill="var(--bg-card)"
            stroke="var(--border-subtle)"
            strokeWidth="2"
          />
          <text x="236" y="245" fill="var(--text-muted)" fontSize="10" fontWeight="700">
            ON-DEVICE ML
          </text>
          <text x="236" y="265" fill="var(--success)" fontSize="14" fontWeight="800">
            100% Offline
          </text>
        </motion.g>
      </svg>
    </div>
  );
};

export const PentagonVisionVector: React.FC = () => {
  return (
    <svg viewBox="0 0 180 110" className="w-40 h-24 mx-auto" aria-hidden="true">
      <motion.polygon
        points="58,15 95,42 81,88 35,88 21,42"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      />
      <motion.polygon
        points="118,22 155,49 141,95 95,95 81,49"
        fill="rgba(16, 185, 129, 0.14)"
        stroke="var(--success)"
        strokeWidth="2.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.25 }}
      />
      {/* Highlighted intersection vertices */}
      <motion.circle
        cx="88"
        cy="66"
        r="4.5"
        fill="var(--accent)"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.circle
        cx="95"
        cy="49"
        r="4.5"
        fill="var(--success)"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
      />
    </svg>
  );
};

export const VoiceWaveVector: React.FC = () => {
  const bars = [18, 34, 24, 44, 30, 38, 20, 32, 22];
  return (
    <svg viewBox="0 0 160 60" className="w-36 h-12" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={12 + i * 16}
          y={(60 - h) / 2}
          width="8"
          height={h}
          rx="4"
          fill={i % 2 === 0 ? 'var(--accent)' : 'var(--success)'}
          animate={{ scaleY: [0.55, 1.15, 0.55] }}
          transition={{
            duration: 1.4,
            delay: i * 0.12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: `${16 + i * 16}px 30px` }}
        />
      ))}
    </svg>
  );
};
