import React from 'react';
import { motion } from 'framer-motion';
import type { MMSEScores, MmsePhase, SectionId } from '../../mmse/state';
import type { SectionResponseCount } from '../../mmse/batch';
import type { BatchErrorInfo } from './MMSEAssessment';
import { GlassCard } from './primitives';
import { useAssessmentMode } from '../../mmse/mode';

interface MMSESummaryProps {
  phase: MmsePhase;
  total: number;
  scores: MMSEScores;
  responseCounts: Record<SectionId, SectionResponseCount>;
  batchError: BatchErrorInfo | null;
  /** AI-scored items that still need (re)assessment. */
  needsReassessCount: number;
  /** Items that were sent to the batch but returned an error (no score). */
  errorItemCount: number;
  allFinalized: boolean;
  /** Sections that are response-complete but need examiner verification to score. */
  pendingSections: { id: SectionId; title: string }[];
  onAssess: () => void;
  onReview: () => void;
  onContinue: () => void;
  onRestart: () => void;
  onBack: () => void;
  onHandoffToExaminer?: () => void;
}

const BREAKDOWN: { title: string; key: keyof MMSEScores; max: number }[] = [
  { title: 'Orientation - Time', key: 'orientationTime', max: 5 },
  { title: 'Orientation - Place', key: 'orientationPlace', max: 5 },
  { title: 'Registration', key: 'registration', max: 3 },
  { title: 'Attention', key: 'attention', max: 5 },
  { title: 'Delayed Recall', key: 'delayedRecall', max: 3 },
  { title: 'Naming', key: 'naming', max: 2 },
  { title: 'Repetition', key: 'repetition', max: 1 },
  { title: 'Three-Step Command', key: 'command', max: 3 },
  { title: 'Reading', key: 'reading', max: 1 },
  { title: 'Writing', key: 'writing', max: 1 },
  { title: 'Copying', key: 'copying', max: 1 },
];

const assessButtonClass =
  'w-full px-8 py-3.5 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white text-base font-semibold rounded-xl hover:from-blue-500 hover:via-blue-400 hover:to-blue-500 transition-all duration-200 shadow-[0_4px_16px_rgba(59,130,246,0.4)] hover:shadow-[0_6px_24px_rgba(59,130,246,0.5)] disabled:opacity-40 disabled:cursor-not-allowed';

const ghostButtonClass =
  'w-full px-6 py-3 text-sm font-semibold border border-white/10 bg-white/5 text-gray-300 rounded-xl transition-all duration-200 hover:bg-white/10';

export const MMSESummary: React.FC<MMSESummaryProps> = ({
  phase,
  total,
  scores,
  responseCounts,
  batchError,
  needsReassessCount,
  errorItemCount,
  allFinalized,
  pendingSections,
  onAssess,
  onReview,
  onContinue,
  onRestart,
  onBack,
  onHandoffToExaminer,
}) => {
  const mode = useAssessmentMode();
  const examinerView = mode !== 'patient';

  const footerLinks = (
    <div className="grid grid-cols-2 sm:flex items-center justify-between gap-3 pt-2">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-200"
      >
        ← Back
      </button>
      <button
        type="button"
        onClick={onRestart}
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border border-rose-500/25 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 hover:border-rose-400/40 hover:text-rose-200 transition-all duration-200"
      >
        Restart Assessment
      </button>
    </div>
  );

  // Patient mode with examiner-dependent sections pending: the score is NOT
  // final. Never show "MMSE Assessment Complete" and never offer Continue to
  // Analysis — list the pending sections instead (responses stay preserved).
  if (mode === 'patient' && pendingSections.length > 0) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <GlassCard>
          <div className="text-center mb-8">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-[0.12em] mb-3">
              MMSE Assessment
            </p>
            <p className="text-2xl md:text-3xl font-semibold text-amber-300 tracking-tight">
              Assessment requires examiner verification
            </p>
            <p className="text-sm text-gray-400 font-light mt-2">
              The MMSE score cannot be finalized until an examiner verifies the
              pending sections below. All of your responses are preserved.
            </p>
          </div>

          <div className="space-y-2 mb-8">
            {pendingSections.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-4 rounded-lg border border-amber-400/20 bg-amber-500/10 px-4 py-2.5"
              >
                <span className="text-sm text-gray-300">{row.title}</span>
                <span className="text-sm font-semibold text-amber-300">
                  Pending examiner verification
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {onHandoffToExaminer && (
              <button type="button" onClick={onHandoffToExaminer} className={assessButtonClass}>
                Hand off to examiner
              </button>
            )}
            <p className="text-xs text-gray-500 text-center">
              The score is not final while these sections are pending.
            </p>
            {footerLinks}
          </div>
        </GlassCard>
      </motion.div>
    );
  }

  if (phase === 'collect') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <GlassCard>
          <div className="text-center mb-8">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-[0.12em] mb-3">
              MMSE Assessment
            </p>
            <p className="text-2xl md:text-3xl font-semibold text-emerald-300 tracking-tight">
              ✓ Responses complete
            </p>
            <p className="text-sm text-gray-400 font-light mt-2">
              All required responses are recorded. The AI is not called while the
              patient answers — assessment begins when you tap the button below.
            </p>
          </div>

          <div className="space-y-2 mb-8">
            {BREAKDOWN.map((row) => {
              const count = responseCounts[row.key];
              return (
                <div
                  key={row.title}
                  className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5"
                >
                  <span className="text-sm text-gray-300">{row.title}</span>
                  <span className="text-sm font-semibold text-white">
                    {count.done} <span className="text-gray-500 font-normal">/ {count.max} responses</span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-3">
            <button type="button" onClick={onAssess} className={assessButtonClass}>
              Assess MMSE with AI
            </button>
            <p className="text-xs text-gray-500 text-center">
              One batch evaluation of all AI-scored responses.
              {examinerView
                ? ' You stay in control: low-confidence results are flagged for review and every item can be overridden manually.'
                : ''}
            </p>
            {footerLinks}
          </div>
        </GlassCard>
      </motion.div>
    );
  }

  if (phase === 'assessing') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <GlassCard>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <span className="inline-block w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-lg font-semibold text-white tracking-tight mt-5">Assessing MMSE…</p>
            <p className="text-sm text-gray-400 mt-2">
              One batch request is evaluating all recorded responses. Please wait —
              this usually takes a few seconds.
            </p>
          </div>
        </GlassCard>
      </motion.div>
    );
  }

  if (phase === 'error') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <GlassCard>
          <div className="text-center mb-8">
            <p className="text-lg font-semibold text-amber-300 tracking-tight">
              {batchError?.title ?? 'AI assessment unavailable'}
            </p>
            {batchError?.subtitle && (
              <p className="text-sm text-gray-400 mt-2">{batchError.subtitle}</p>
            )}
            {examinerView && batchError?.detail && (
              <details className="mt-4 text-left max-w-md mx-auto">
                <summary className="cursor-pointer text-xs text-gray-500 hover:text-white transition-colors">
                  View technical details
                </summary>
                <pre className="mt-2 text-[11px] leading-relaxed text-gray-600 whitespace-pre-wrap break-words max-h-40 overflow-auto rounded-lg bg-white/[0.03] p-3">
                  {batchError.detail}
                </pre>
              </details>
            )}
            <p className="text-sm text-gray-400 font-light mt-3">
              No score was assigned. You can retry.
              {examinerView ? ' Or score the items manually in each section and continue.' : ''}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <button type="button" onClick={onAssess} className={assessButtonClass}>
              Retry
            </button>
            {footerLinks}
          </div>
        </GlassCard>
      </motion.div>
    );
  }

  // assessed
  if (!allFinalized) {
    const hasErrors = errorItemCount > 0;
    const title = hasErrors
      ? 'Some responses could not be assessed.'
      : needsReassessCount > 0
        ? 'Some responses need (re)assessment'
        : 'Review the flagged items to finish';
    const subtitle = hasErrors
      ? 'One or more responses did not return a valid assessment. Review the affected items, then retry the assessment or score them manually.'
      : needsReassessCount > 0
        ? 'Some responses changed or were not scored. Run the AI assessment again, or score them manually.'
        : 'Low-confidence AI results must be accepted or overridden before continuing.';
    return (
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <GlassCard>
          <div className="text-center mb-8">
            <p className="text-lg font-semibold text-amber-300 tracking-tight">
              {title}
            </p>
            <p className="text-sm text-gray-400 font-light mt-2">
              {examinerView ? subtitle : 'Some responses still need review.'}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {needsReassessCount > 0 && (
              <button type="button" onClick={onAssess} className={assessButtonClass}>
                Assess MMSE with AI
              </button>
            )}
            {examinerView && (
              <button type="button" onClick={onReview} className={ghostButtonClass}>
                Review items
              </button>
            )}
            {footerLinks}
          </div>
        </GlassCard>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <GlassCard>
        <div className="text-center mb-4">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-[0.12em] mb-3">
            AI assessment complete
          </p>
          <p className="text-5xl font-bold text-white tracking-tight">
            {total}
            <span className="text-2xl text-gray-500 font-normal"> / 30</span>
          </p>
        </div>

        <div className="space-y-2 mb-8">
          {examinerView
            ? BREAKDOWN.map((row) => (
                <div
                  key={row.title}
                  className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5"
                >
                  <span className="text-base font-semibold text-gray-300">{row.title}</span>
                  <span className="text-base font-semibold text-white">
                    {scores[row.key]} <span className="text-gray-500 font-normal">/ {row.max}</span>
                  </span>
                </div>
              ))
            : null}
        </div>

        <p className="text-sm text-gray-500 text-center mb-6">
          This score is used as one clinical feature for the risk screening. It
          is a research prototype and not a diagnosis.
        </p>

        <div className="flex flex-col gap-3">
          <motion.button
            type="button"
            onClick={onContinue}
            whileHover={{ scale: 1.01, y: -2 }}
            whileTap={{ scale: 0.99, y: 0 }}
            className={assessButtonClass}
          >
            Continue to Analysis
          </motion.button>
          {footerLinks}
        </div>
      </GlassCard>
    </motion.div>
  );
};