import React from 'react';
import type { AssessmentMode } from '../mmse/mode';
import { LANGUAGES, useI18n, type LanguageCode } from '../i18n';
import { ArrowRightIcon } from './icons';

interface AssessmentModePickerProps {
  selected: AssessmentMode;
  onSelect: (mode: AssessmentMode) => void;
  onContinue: () => void;
}

const UserIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </svg>
);

const UsersIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c1.2-3.2 3.6-5 6.5-5s5.3 1.8 6.5 5" />
    <circle cx="17" cy="9" r="3" />
    <path d="M16 15.2c2.6.3 4.6 1.9 5.5 4.8" />
  </svg>
);

const HeartPulseIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

const MODE_META: Record<AssessmentMode, { icon: React.FC<{ className?: string }>; badgeBg: string }> = {
  patient: { icon: UserIcon, badgeBg: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-600' },
  both: { icon: UsersIcon, badgeBg: 'bg-sky-500/15 border-sky-500/30 text-sky-600' },
  examiner: { icon: HeartPulseIcon, badgeBg: 'bg-amber-500/15 border-amber-500/30 text-amber-600' },
};

export const AssessmentModePicker: React.FC<AssessmentModePickerProps> = ({
  selected,
  onSelect,
  onContinue,
}) => {
  const { lang, setLang, t } = useI18n();

  const modes: { id: AssessmentMode; title: string; description: string }[] = [
    {
      id: 'patient',
      title: t('mode.patientTitle'),
      description: t('mode.patientDesc'),
    },
    {
      id: 'both',
      title: t('mode.bothTitle'),
      description: t('mode.bothDesc'),
    },
    {
      id: 'examiner',
      title: t('mode.examinerTitle'),
      description: t('mode.examinerDesc'),
    },
  ];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        navigator.vibrate?.(20);
        onContinue();
      }}
      className="cg-card rounded-3xl p-5 sm:p-8 space-y-6"
    >
      {/* Language Selector */}
      <div className="space-y-2.5">
        <p className="text-xs font-extrabold uppercase tracking-wider cg-text-muted">
          {t('app.languageLabel')}
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {LANGUAGES.map((l) => {
            const active = lang === l.code;
            return (
              <button
                key={l.code}
                type="button"
                onClick={() => {
                  navigator.vibrate?.(15);
                  setLang(l.code as LanguageCode);
                }}
                aria-pressed={active}
                className={`min-h-[52px] px-2 py-2 rounded-2xl text-center transition-all ${
                  active ? 'cg-option-active font-black' : 'cg-option font-bold'
                }`}
              >
                <span className="block text-sm leading-tight">{l.nativeName}</span>
                <span className="block text-[11px] cg-text-muted font-semibold leading-tight mt-0.5">
                  {l.englishName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
          {t('mode.heading')}
        </h2>
        <p className="text-sm sm:text-base cg-text-muted font-semibold">
          {t('mode.subheading')}
        </p>
      </div>

      <div className="space-y-3">
        {modes.map((mode) => {
          const active = selected === mode.id;
          const meta = MODE_META[mode.id];
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => {
                navigator.vibrate?.(20);
                onSelect(mode.id);
              }}
              aria-pressed={active}
              className={`min-h-[76px] w-full text-left rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 ${
                active ? 'cg-option-active' : 'cg-option'
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl border-2 flex items-center justify-center ${meta.badgeBg}`}
                  aria-hidden="true"
                >
                  <meta.icon className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-black leading-snug">{mode.title}</p>
                  <p className="text-xs sm:text-sm cg-text-muted font-semibold mt-0.5 leading-snug">
                    {mode.description}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 w-7 h-7 rounded-full border-[3px] flex items-center justify-center ${
                  active ? 'border-sky-600 bg-sky-500 text-white' : 'border-slate-300'
                }`}
              >
                {active && (
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="cg-btn-primary min-h-[60px] w-full px-6 py-3.5 text-lg font-black rounded-2xl inline-flex items-center justify-center gap-2.5"
        >
          {t('app.continue')}
          <ArrowRightIcon className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
};
