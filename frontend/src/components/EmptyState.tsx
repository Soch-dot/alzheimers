import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from './icons';

interface EmptyStateProps {
  onAnalyze: () => void;
  loading: boolean;
  title?: string;
  description?: React.ReactNode;
  showAnalyze?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  onAnalyze,
  loading,
  title = 'Ready to see your summary',
  description = 'Tap the green button below to compute your offline check-up summary right away.',
  showAnalyze = true,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
      className="cg-card rounded-3xl p-8 sm:p-12 min-h-[420px] flex items-center justify-center text-center"
    >
      <div className="max-w-sm space-y-5">
        <div
          className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/15 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-600"
          aria-hidden="true"
        >
          <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <rect x="8" y="2" width="8" height="4" rx="1" />
            <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
            <path d="M9 13l2 2 4-4" />
          </svg>
        </div>
        <h3 className="text-2xl font-black tracking-tight">{title}</h3>
        <p className="text-base cg-text-muted font-semibold leading-relaxed">{description}</p>
        {showAnalyze && (
          <button
            type="button"
            onClick={onAnalyze}
            disabled={loading}
            className="cg-btn-primary min-h-[58px] px-8 py-3.5 text-lg font-black rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2.5"
          >
            {loading ? 'Checking…' : 'See My Summary'}
            {!loading && <ArrowRightIcon className="w-5 h-5" />}
          </button>
        )}
      </div>
    </motion.div>
  );
};
