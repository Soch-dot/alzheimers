import React from 'react';
import type { AssessmentMode } from '../mmse/mode';
import { LANGUAGES, useI18n, type LanguageCode } from '../i18n';

interface AssessmentModePickerProps {
  selected: AssessmentMode;
  onSelect: (mode: AssessmentMode) => void;
  onContinue: () => void;
}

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
      id: 'examiner',
      title: t('mode.examinerTitle'),
      description: t('mode.examinerDesc'),
    },
    {
      id: 'both',
      title: t('mode.bothTitle'),
      description: t('mode.bothDesc'),
    },
  ];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        navigator.vibrate?.(20);
        onContinue();
      }}
      className="cg-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4"
    >
      {/* Clean Language Selector Pills */}
      <div className="space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-wider cg-text-muted">
          {t('app.languageLabel')}
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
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
                className={`min-h-[40px] px-2 py-1 rounded-xl text-center transition-all ${
                  active ? 'cg-option-active font-bold' : 'cg-option'
                }`}
              >
                <span className="block text-xs sm:text-sm leading-tight">{l.nativeName}</span>
                <span className="block text-[10px] cg-text-muted leading-tight">{l.englishName}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-lg sm:text-xl font-bold tracking-tight">
          {t('mode.heading')}
        </h2>
        <p className="text-xs sm:text-sm cg-text-muted mt-0.5">
          {t('mode.subheading')}
        </p>
      </div>

      <div className="space-y-2.5">
        {modes.map((mode) => {
          const active = selected === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => {
                navigator.vibrate?.(20);
                onSelect(mode.id);
              }}
              className={`min-h-[52px] w-full text-left rounded-2xl p-3 sm:p-3.5 flex items-center justify-between gap-3 ${
                active ? 'cg-option-active' : 'cg-option'
              }`}
            >
              <div>
                <p className="text-sm sm:text-base font-bold">{mode.title}</p>
                <p className="text-xs cg-text-muted mt-0.5">
                  {mode.description}
                </p>
              </div>
              <span
                className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  active ? 'border-current' : 'border-gray-400'
                }`}
              >
                {active && <span className="w-2.5 h-2.5 rounded-full bg-current" />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="cg-btn-primary min-h-[50px] w-full px-6 py-3 text-base font-bold rounded-2xl"
        >
          {t('app.continue')} →
        </button>
      </div>
    </form>
  );
};
