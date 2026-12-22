import React from 'react';

interface CogniGuardLogoProps {
  className?: string;
}

/**
 * Clean, modern medical brand mark for CogniGuard:
 * a soft rounded shield housing a calm brain/memory hemisphere pulse.
 * Uses CSS theme tokens so it adapts automatically to every palette.
 */
export const CogniGuardLogo: React.FC<CogniGuardLogoProps> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} shrink-0`}
    role="img"
    aria-label="CogniGuard logo"
  >
    <rect width="40" height="40" rx="12" fill="var(--primary)" />
    <path
      d="M20 7.5L30.5 11.8V19.6C30.5 25.8 26.1 30.8 20 32.8C13.9 30.8 9.5 25.8 9.5 19.6V11.8L20 7.5Z"
      fill="white"
      fillOpacity="0.18"
      stroke="white"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M14.2 20.5H16.8L18.6 15.8L21.4 24.4L23.2 20.5H25.8"
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="11.8" r="1.7" fill="white" />
  </svg>
);
