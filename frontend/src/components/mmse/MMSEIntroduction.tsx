import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './primitives';
import { useAssessmentMode } from '../../mmse/mode';
import { useI18n } from '../../i18n';
import { SpeakButton } from '../SpeakButton';
import { ArrowRightIcon } from '../icons';

interface MMSEIntroductionProps {
  onStart: () => void;
  /** "Back" to Assessment Details (no session clearing). Optional. */
  onBack?: () => void;
}

export const MMSEIntroduction: React.FC<MMSEIntroductionProps> = ({ onStart, onBack }) => {
  const mode = useAssessmentMode();
  const { t } = useI18n();
  const isPatient = mode === 'patient';

  const summaryText = isPatient ? t('mmse.patientIntro') : t('mmse.examinerIntro');

  const rules = [
    '11 short, calm activities worth 30 points total (date, memory, counting, words, and a shape drawing).',
    'One simple question is shown at a time — take your time and tap Listen anytime.',
    'Everything stays 100% offline on your device. Nothing is sent over the internet.',
    'This is a helpful screening check-up, not a medical diagnosis.',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-sky-500/15 border-2 border-sky-500/30">
              11 Short Activities · 30 Points
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {t('mmse.title')}
            </h2>
            <p className="text-base cg-text-muted font-semibold">{summaryText}</p>
          </div>
          <SpeakButton text={`${t('mmse.title')}. ${summaryText}`} />
        </div>

        <div className="cg-subtle rounded-2xl p-5 space-y-3 text-left">
          <p className="text-xs font-extrabold uppercase tracking-wider cg-text-muted">
            What to Expect
          </p>
          <ul className="space-y-2.5 text-sm sm:text-base font-semibold list-disc pl-5">
            {rules.map((r) => (
              <li key={r} className="leading-relaxed">
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="cg-btn-secondary min-h-[56px] px-6 rounded-2xl text-base font-extrabold"
            >
              ← Back
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => {
              navigator.vibrate?.(20);
              onStart();
            }}
            className="cg-btn-primary min-h-[58px] px-8 rounded-2xl text-lg font-black inline-flex items-center gap-2.5"
          >
            Start Activities
            <ArrowRightIcon className="w-5 h-5" />
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
};
