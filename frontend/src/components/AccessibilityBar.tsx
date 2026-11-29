import React, { useState } from 'react';
import { useAccessibility, type TextSize } from '../mmse/accessibility';
import { LANGUAGES, useI18n, type LanguageCode } from '../i18n';

export const AccessibilityBar: React.FC = () => {
  const {
    textSize,
    setTextSize,
    highContrast,
    setHighContrast,
    autoRead,
    setAutoRead,
    ttsSupported,
  } = useAccessibility();
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);

  const sizes: { id: TextSize; label: string }[] = [
    { id: 'normal', label: 'A' },
    { id: 'large', label: 'A+' },
    { id: 'xl', label: 'A++' },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t('accessibility.barLabel')}
        title={t('accessibility.barLabel')}
        className="cg-btn-secondary inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors"
      >
        <span className="text-sm font-extrabold leading-none">Aa</span>
        <span className="hidden sm:inline">{t('accessibility.barLabel')}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-start justify-end p-3 sm:p-6"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t('accessibility.barLabel')}
        >
          <div
            className="cg-card rounded-2xl p-4 sm:p-5 w-full max-w-sm space-y-4 shadow-2xl mt-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-current/10">
              <span className="text-sm font-bold">{t('accessibility.barLabel')}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close accessibility panel"
                className="cg-btn-secondary px-2.5 py-1 rounded-lg text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-bold cg-text-muted">
                {t('accessibility.textSize')}
              </span>
              <div className="grid grid-cols-3 gap-1.5 cg-subtle p-1 rounded-xl">
                {sizes.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      navigator.vibrate?.(15);
                      setTextSize(s.id);
                    }}
                    aria-pressed={textSize === s.id}
                    className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors ${
                      textSize === s.id ? 'cg-btn-primary' : 'cg-text-muted'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.vibrate?.(15);
                  setHighContrast(!highContrast);
                }}
                aria-pressed={highContrast}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                  highContrast ? 'cg-btn-primary' : 'cg-btn-secondary'
                }`}
              >
                {t('accessibility.highContrast')}
              </button>

              {ttsSupported && (
                <button
                  type="button"
                  onClick={() => {
                    navigator.vibrate?.(15);
                    setAutoRead(!autoRead);
                  }}
                  aria-pressed={autoRead}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    autoRead ? 'cg-btn-primary' : 'cg-btn-secondary'
                  }`}
                >
                  {t('accessibility.autoRead')}
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold cg-text-muted">
                {t('app.languageLabel')}
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as LanguageCode)}
                  className="cg-input w-full mt-1.5 px-3 py-2.5 rounded-xl text-xs font-bold"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.nativeName} ({l.englishName})
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
