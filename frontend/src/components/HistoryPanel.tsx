import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { DetailsDraft } from '../mmse/details';
import type { AssessmentHistoryEntry } from '../mmse/history';
import {
  downloadReportAsPdf,
  type PdfTheme,
  type ReportData,
} from '../mmse/reportPdf';
import { useI18n } from '../i18n';
import { ReportPreviewModal } from './ReportPreviewModal';
import { CloseIcon } from './icons';

interface HistoryPanelProps {
  open: boolean;
  entries: AssessmentHistoryEntry[];
  onDelete: (id: string) => void;
  onClear: () => void;
  onClose: () => void;
}

const BADGE_CLASS: Record<'Low' | 'Moderate' | 'High', string> = {
  Low: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
  Moderate: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
  High: 'text-rose-300 bg-rose-500/15 border-rose-400/30',
};

function entryToReportData(entry: AssessmentHistoryEntry): ReportData {
  const details: DetailsDraft = entry.details ?? {
    PatientName: entry.patientName ?? '',
    Age: String(entry.input.Age),
    EducationLevel: entry.input.EducationLevel,
    FamilyHistoryAlzheimers: entry.input.FamilyHistoryAlzheimers,
    PhysicalActivity: String(entry.input.PhysicalActivity),
    SleepQuality: String(entry.input.SleepQuality),
    FunctionalAssessment: String(entry.input.FunctionalAssessment),
    ADL: String(entry.input.ADL),
    MemoryComplaints: entry.input.MemoryComplaints,
    BehavioralProblems: entry.input.BehavioralProblems,
  };

  return {
    patientName: entry.patientName ?? details.PatientName,
    date: new Date(entry.timestamp),
    details,
    mmseScore: entry.mmseScore,
    mmseState: entry.mmseState ?? null,
    result: entry.result,
  };
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({
  open,
  entries,
  onDelete,
  onClear,
  onClose,
}) => {
  const { t } = useI18n();
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [reviewEntry, setReviewEntry] = useState<AssessmentHistoryEntry | null>(null);
  const [reviewTheme, setReviewTheme] = useState<PdfTheme>('color');

  const riskKey = (level: 'Low' | 'Moderate' | 'High') =>
    level === 'Low'
      ? 'results.lowRisk'
      : level === 'Moderate'
      ? 'results.moderateRisk'
      : 'results.highRisk';

  useEffect(() => {
    if (!open) {
      setConfirmDeleteId(null);
      setConfirmClearAll(false);
      setReviewEntry(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !reviewEntry) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, reviewEntry]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 cg-overlay"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            role="dialog"
            aria-modal="true"
            aria-label={t('history.title')}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-[360px] sm:max-w-[440px] md:w-[440px] bg-[var(--bg-card)] border-l-2 border-[var(--border-subtle)] shadow-2xl flex flex-col"
          >
            <div className="p-5 sm:p-6 border-b-2 border-[var(--border-subtle)] flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-black tracking-tight">
                  {t('history.title')}
                </h2>
                <p className="text-xs sm:text-sm cg-text-muted mt-1 font-semibold">
                  {t('history.backup', { count: entries.length })}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('history.close')}
                className="cg-btn-secondary inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-extrabold"
              >
                <CloseIcon className="w-4 h-4" aria-hidden="true" />
                {t('history.close')}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3">
              {entries.length === 0 ? (
                <div className="rounded-2xl cg-subtle p-6 text-center">
                  <p className="text-sm cg-text-muted leading-relaxed font-semibold">
                    {t('history.empty')}
                  </p>
                </div>
              ) : (
                entries.map((entry) => {
                  const dateStr = new Date(entry.timestamp).toLocaleString();
                  const pct = (entry.result.probability * 100).toFixed(1);
                  const displayName = entry.patientName ?? entry.details?.PatientName?.trim();
                  return (
                    <div
                      key={entry.id}
                      className="rounded-2xl cg-card p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1.5 min-w-0">
                          {displayName && (
                            <p className="text-sm font-extrabold truncate">
                              {displayName}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold border ${
                                BADGE_CLASS[entry.result.riskLevel]
                              }`}
                            >
                              {t(riskKey(entry.result.riskLevel))} ({pct}%)
                            </span>
                            <span className="text-xs font-extrabold">
                              MMSE: {entry.mmseScore}/30
                            </span>
                          </div>
                          <p className="text-xs cg-text-muted font-semibold truncate">{dateStr}</p>
                          <p className="text-[11px] cg-text-muted font-semibold">
                            {t('history.ageLine', {
                              age: entry.input.Age,
                              adl: entry.input.ADL,
                              func: entry.input.FunctionalAssessment,
                            })}
                          </p>
                        </div>

                        {confirmDeleteId === entry.id ? (
                          <div className="shrink-0 flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                onDelete(entry.id);
                                setConfirmDeleteId(null);
                              }}
                              className="cg-btn-danger px-2.5 py-1 rounded-lg text-xs font-extrabold"
                            >
                              {t('history.confirm')}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="cg-btn-secondary px-2.5 py-1 rounded-lg text-xs font-extrabold"
                            >
                              {t('history.cancel')}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(entry.id)}
                            className="cg-btn-secondary shrink-0 px-2.5 py-1 rounded-lg text-xs font-extrabold hover:text-rose-500"
                          >
                            {t('history.delete')}
                          </button>
                        )}
                      </div>

                      {/* Option 1: Review in-app, Option 2: Download Color or B&W PDF */}
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t-2 border-current/10">
                        <button
                          type="button"
                          onClick={() => {
                            setReviewTheme('color');
                            setReviewEntry(entry);
                          }}
                          className="cg-btn-secondary px-3 py-1.5 rounded-xl text-xs font-extrabold"
                        >
                          {t('history.review')}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void downloadReportAsPdf({
                              ...entryToReportData(entry),
                              pdfTheme: 'color',
                            })
                          }
                          className="cg-btn-primary px-3 py-1.5 rounded-xl text-xs font-extrabold"
                        >
                          {t('history.colorPdf')}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void downloadReportAsPdf({
                              ...entryToReportData(entry),
                              pdfTheme: 'bw',
                            })
                          }
                          className="cg-btn-secondary px-3 py-1.5 rounded-xl text-xs font-extrabold"
                        >
                          {t('history.bwPdf')}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {entries.length > 0 && (
              <div className="p-4 sm:p-5 border-t-2 border-[var(--border-subtle)]">
                {confirmClearAll ? (
                  <div className="space-y-2">
                    <p className="text-xs text-rose-500 text-center font-bold">
                      {t('history.clearConfirmPrompt', { count: entries.length })}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClear();
                          setConfirmClearAll(false);
                        }}
                        className="cg-btn-danger px-4 py-2 rounded-xl text-xs font-extrabold"
                      >
                        {t('history.clearConfirmTitle')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearAll(false)}
                        className="cg-btn-secondary px-4 py-2 rounded-xl text-xs font-extrabold"
                      >
                        {t('history.cancel')}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(true)}
                    className="cg-btn-danger w-full px-4 py-2.5 rounded-xl text-sm font-extrabold"
                  >
                    {t('history.clearAll')}
                  </button>
                )}
              </div>
            )}
          </motion.aside>

          {/* In-App Report Review Modal */}
          <ReportPreviewModal
            open={reviewEntry !== null}
            initialTheme={reviewTheme}
            title={t('history.reportTitle', {
              name:
                reviewEntry?.patientName ||
                reviewEntry?.details?.PatientName?.trim() ||
                t('history.patient'),
            })}
            data={reviewEntry ? entryToReportData(reviewEntry) : null}
            onClose={() => setReviewEntry(null)}
          />
        </>
      )}
    </AnimatePresence>
  );
};
