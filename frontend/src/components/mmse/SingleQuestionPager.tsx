import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SubStepNavigationContext } from './primitives';

export interface PagerItem {
  key: string;
  label: string;
  filled: boolean;
  render: () => React.ReactNode;
}

interface SingleQuestionPagerProps {
  items: PagerItem[];
  timelineLabel?: string;
}

export const SingleQuestionPager: React.FC<SingleQuestionPagerProps> = ({
  items,
  timelineLabel = 'Question timeline',
}) => {
  const [subStep, setSubStep] = useState(0);
  const safeIdx = Math.min(subStep, Math.max(0, items.length - 1));
  const current = items[safeIdx];
  const filledCount = items.filter((it) => it.filled).length;

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div className="space-y-2 pb-1">
        <div className="flex items-center justify-between text-xs font-bold">
          <span>
            Question {safeIdx + 1} of {items.length}
          </span>
          <span className="cg-text-muted">
            Filled: {filledCount} / {items.length}
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-label={timelineLabel}>
          {items.map((it, i) => {
            const active = i === safeIdx;
            return (
              <button
                key={it.key}
                type="button"
                onClick={() => {
                  navigator.vibrate?.(15);
                  setSubStep(i);
                }}
                aria-label={`Question ${i + 1}: ${it.label}`}
                style={{
                  backgroundColor: active
                    ? 'var(--accent)'
                    : it.filled
                    ? 'var(--success)'
                    : 'var(--border-subtle)',
                }}
                className="h-2 flex-1 rounded-full transition-all"
              />
            );
          })}
        </div>
      </div>

      <SubStepNavigationContext.Provider
        value={{
          hasNextSubStep: safeIdx < items.length - 1,
          goToNextSubStep: () => setSubStep((s) => Math.min(items.length - 1, s + 1)),
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.16 }}
          >
            {current.render()}
          </motion.div>
        </AnimatePresence>
      </SubStepNavigationContext.Provider>

      {items.length > 1 && (
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => {
              navigator.vibrate?.(15);
              setSubStep((s) => Math.max(0, s - 1));
            }}
            className="cg-btn-secondary min-h-[42px] px-5 rounded-xl text-xs sm:text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={safeIdx === items.length - 1}
            onClick={() => {
              navigator.vibrate?.(15);
              setSubStep((s) => Math.min(items.length - 1, s + 1));
            }}
            className="cg-btn-primary min-h-[42px] px-5 rounded-xl text-xs sm:text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};
