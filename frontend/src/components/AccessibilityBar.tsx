import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAccessibility, type TextSize } from '../mmse/accessibility';
import { LANGUAGES, useI18n, type LanguageCode } from '../i18n';
import { CloseIcon, ContrastIcon, SpeakerIcon } from './icons';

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

  const sizes: { id: TextSize; label: string; subKey: string }[] = [
    { id: 'normal', label: 'A', subKey: 'accessibility.sizeNormal' },
    { id: 'large', label: 'A+', subKey: 'accessibility.sizeLarge' },
    { id: 'xl', label: 'A++', subKey: 'accessibility.sizeXl' },
  ];

  // Close on Escape and lock background scrolling while the sheet is open.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const sheet = (
    <div
      className="fixed inset-0 z-[70] cg-overlay flex items-start justify-center sm:justify-end p-3 sm:p-6 overflow-y-auto"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label={t('accessibility.barLabel')}
    >
      <div
        className="cg-card rounded-3xl p-5 sm:p-6 w-full max-w-sm space-y-5 shadow-2xl mt-12 sm:mt-16 max-h-[calc(100dvh-3.5rem)] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-current/10">
          <span className="text-lg font-black">{t('accessibility.barLabel')}</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t('accessibility.close')}
            className="cg-btn-secondary px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5"
          >
            {t('accessibility.done')}
            <CloseIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-extrabold cg-text-muted">
            {t('accessibility.textSize')}
          </span>
          <div className="grid grid-cols-3 gap-2">
            {sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  navigator.vibrate?.(15);
                  setTextSize(s.id);
                }}
                aria-pressed={textSize === s.id}
                className={`min-h-[58px] rounded-2xl flex flex-col items-center justify-center gap-0.5 transition-all ${
                  textSize === s.id ? 'cg-btn-sky' : 'cg-option'
                }`}
              >
                <span className="text-lg font-black leading-none">{s.label}</span>
                <span className="text-[11px] font-bold opacity-85">{t(s.subKey)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <button
            type="button"
            onClick={() => {
              navigator.vibrate?.(15);
              setHighContrast(!highContrast);
            }}
            aria-pressed={highContrast}
            className={`min-h-[50px] px-4 py-2.5 rounded-2xl text-sm font-extrabold flex items-center justify-between gap-2 ${
              highContrast ? 'cg-btn-sky' : 'cg-option'
            }`}
          >
            <span className="inline-flex items-center gap-2 text-left">
              <ContrastIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              {t('accessibility.highContrast')}
            </span>
            <span className="shrink-0">
              {highContrast ? t('accessibility.on') : t('accessibility.off')}
            </span>
          </button>

          {ttsSupported && (
            <button
              type="button"
              onClick={() => {
                navigator.vibrate?.(15);
                setAutoRead(!autoRead);
              }}
              aria-pressed={autoRead}
              className={`min-h-[50px] px-4 py-2.5 rounded-2xl text-sm font-extrabold flex items-center justify-between gap-2 ${
                autoRead ? 'cg-btn-sky' : 'cg-option'
              }`}
            >
              <span className="inline-flex items-center gap-2 text-left">
                <SpeakerIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {t('accessibility.autoRead')}
              </span>
              <span className="shrink-0">
                {autoRead ? t('accessibility.on') : t('accessibility.off')}
              </span>
            </button>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-extrabold cg-text-muted">
            {t('app.languageLabel')}
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              className="cg-input w-full mt-2 px-4 py-3 rounded-2xl text-sm font-extrabold"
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
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t('accessibility.barLabel')}
        title={t('accessibility.barLabel')}
        className="cg-btn-secondary inline-flex items-center justify-center gap-2 min-h-[42px] px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold transition-colors"
      >
        <span className="text-base font-black leading-none" aria-hidden="true">Aa</span>
        <span className="hidden xs:inline sm:inline">{t('accessibility.barLabel')}</span>
      </button>

      {/* Portal keeps the sheet above the sticky header/bottom nav stacking contexts. */}
      {open && typeof document !== 'undefined' ? createPortal(sheet, document.body) : null}
    </>
  );
};
