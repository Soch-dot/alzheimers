import React from 'react';
import { useAccessibility } from '../mmse/accessibility';
import { useI18n } from '../i18n';

interface SpeakButtonProps {
  text: string;
  className?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({ text, className = '' }) => {
  const { speaking, ttsSupported, speak, stopSpeaking } = useAccessibility();
  const { t } = useI18n();

  if (!ttsSupported) return null;

  return (
    <button
      type="button"
      onClick={() => {
        navigator.vibrate?.(15);
        if (speaking) stopSpeaking();
        else speak(text);
      }}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
        speaking ? 'cg-btn-primary' : 'cg-btn-secondary'
      } ${className}`}
      aria-label={speaking ? t('accessibility.stopAudio') : t('accessibility.listen')}
    >
      <svg
        className="w-4 h-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {speaking ? (
          <rect x="6" y="6" width="12" height="12" rx="2" />
        ) : (
          <>
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </>
        )}
      </svg>
      <span>{speaking ? t('accessibility.stopAudio') : t('accessibility.listen')}</span>
    </button>
  );
};
