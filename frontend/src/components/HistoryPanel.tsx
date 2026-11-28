import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { DetailsDraft } from '../mmse/details';
import type { AssessmentHistoryEntry } from '../mmse/history';
import {
  downloadReportAsPdf,
  type PdfTheme,
  type ReportData,
} from '../mmse/reportPdf';
import { ReportPreviewModal } from './ReportPreviewModal';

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
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [reviewEntry, setReviewEntry] = useState<AssessmentHistoryEntry | null>(null);
  const [reviewTheme, setReviewTheme] = useState<PdfTheme>('color');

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
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            role="dialog"
            aria-modal="true"
            aria-label="Offline Assessment History"
            className="fixed inset-y-0 right-0 z-50 w-full max-w-[360px] sm:max-w-[440px] md:w-[440px] bg-gray-950/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl flex flex-col"
          >
            <div className="p-5 sm:p-6 border-b border-white/10 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                  Offline Assessment History
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Full local backup ({entries.length} saved)
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close history panel"
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-xl text-sm font-medium border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                ✕ Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3">
              {entries.length === 0 ? (
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 text-center">
                  <p className="text-sm text-gray-400 leading-relaxed">
                    No completed assessments saved yet. Complete a screening and click
                    Analyze to save it here.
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
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1.5 min-w-0">
                          {displayName && (
                            <p className="text-sm font-semibold text-white truncate">
                              {displayName}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${
                                BADGE_CLASS[entry.result.riskLevel]
                              }`}
                            >
                              {entry.result.riskLevel} Risk ({pct}%)
                            </span>
                            <span className="text-xs font-semibold text-white">
                              MMSE: {entry.mmseScore}/30
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 truncate">{dateStr}</p>
                          <p className="text-[11px] text-gray-500">
                            Age {entry.input.Age} · ADL {entry.input.ADL} · Func{' '}
                            {entry.input.FunctionalAssessment}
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
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-rose-400/40 bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-colors"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 rounded-lg text-xs font-medium border border-white/10 bg-white/5 text-gray-400 hover:text-white transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(entry.id)}
                            className="shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium border border-white/10 bg-white/5 text-gray-400 hover:text-rose-300 hover:border-rose-400/30 hover:bg-rose-500/10 transition-colors"
                          >
                            Delete
                          </button>
                        )}
                      </div>

                      {/* Option 1: Review in-app, Option 2: Download Color or B&W PDF */}
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => {
                            setReviewTheme('color');
                            setReviewEntry(entry);
                          }}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-emerald-400/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-all"
                        >
                          Review
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void downloadReportAsPdf({
                              ...entryToReportData(entry),
                              pdfTheme: 'color',
                            })
                          }
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white hover:from-blue-500 hover:to-blue-400 transition-all"
                        >
                          Color PDF
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void downloadReportAsPdf({
                              ...entryToReportData(entry),
                              pdfTheme: 'bw',
                            })
                          }
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 transition-colors"
                        >
                          B&amp;W PDF
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {entries.length > 0 && (
              <div className="p-4 sm:p-5 border-t border-white/10">
                {confirmClearAll ? (
                  <div className="space-y-2">
                    <p className="text-xs text-rose-300 text-center font-medium">
                      Delete all {entries.length} saved assessments? This cannot be undone.
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClear();
                          setConfirmClearAll(false);
                        }}
                        className="px-4 py-2 rounded-xl text-xs font-semibold border border-rose-400/40 bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-colors"
                      >
                        Yes, Clear All
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearAll(false)}
                        className="px-4 py-2 rounded-xl text-xs font-semibold border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(true)}
                    className="w-full px-4 py-2.5 rounded-xl text-sm font-semibold border border-rose-400/30 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 transition-colors"
                  >
                    Clear All History
                  </button>
                )}
              </div>
            )}
          </motion.aside>

          {/* In-App Report Review Modal */}
          <ReportPreviewModal
            open={reviewEntry !== null}
            initialTheme={reviewTheme}
            title={`Report Review — ${reviewEntry?.patientName || 'Patient'}`}
            data={reviewEntry ? entryToReportData(reviewEntry) : null}
            onClose={() => setReviewEntry(null)}
          />
        </>
      )}
    </AnimatePresence>
  );
};
