import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './primitives';
import { useAssessmentMode } from '../../mmse/mode';
import { useI18n } from '../../i18n';
import { SpeakButton } from '../SpeakButton';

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
    '11 cognitive sections totaling 30 points (Orientation, Memory, Attention, Recall, Language, and Drawing).',
    'One question is shown at a time; complete all items in a section before moving to the next.',
    'Everything runs 100% offline on your device — zero responses are uploaded to any server.',
    'This is an informational cognitive screening aid, not a medical diagnosis.',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard className="p-5 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold cg-subtle mb-2">
              11 Sections · 30 Points
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {t('mmse.title')}
            </h2>
            <p className="text-sm cg-text-muted mt-1">{summaryText}</p>
          </div>
          <SpeakButton text={`${t('mmse.title')}. ${summaryText}`} />
        </div>

        <div className="cg-subtle rounded-2xl p-4 sm:p-5 space-y-2.5 text-left">
          <p className="text-xs font-bold uppercase tracking-wider cg-text-muted">
            What We Collect &amp; Screening Rules
          </p>
          <ul className="space-y-2 text-xs sm:text-sm cg-text-muted list-disc pl-5">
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
              className="cg-btn-secondary min-h-[48px] px-5 rounded-xl text-sm font-bold"
            >
              Previous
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
            className="cg-btn-primary min-h-[50px] px-7 rounded-2xl text-base font-bold"
          >
            Start MMSE Assessment
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
};
