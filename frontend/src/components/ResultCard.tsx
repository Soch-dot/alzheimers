import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { PredictionResponse } from '../api';
import type { DetailsDraft } from '../mmse/details';
import type { MMSEState } from '../mmse/state';
import { type PdfTheme } from '../mmse/reportPdf';
import { PredictionPieChart } from './PredictionPieChart';
import { ReportPreviewModal } from './ReportPreviewModal';
import { useAssessmentMode } from '../mmse/mode';
import { useI18n } from '../i18n';
import { SpeakButton } from './SpeakButton';

interface ResultCardProps {
  result: PredictionResponse;
  details: DetailsDraft;
  mmseScore: number;
  mmseState: MMSEState | null;
}

const TIER_STYLES = {
  Low: {
    badge: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/30',
    bar: 'from-emerald-500 via-emerald-400 to-emerald-500',
    dot: 'bg-emerald-400',
    summary: 'Low Risk Tier',
  },
  Moderate: {
    badge: 'text-amber-300 bg-amber-500/20 border-amber-400/30',
    bar: 'from-amber-500 via-orange-400 to-amber-500',
    dot: 'bg-amber-400',
    summary: 'Moderate Risk Tier',
  },
  High: {
    badge: 'text-rose-300 bg-rose-500/20 border-rose-400/30',
    bar: 'from-rose-500 via-red-400 to-rose-500',
    dot: 'bg-rose-400',
    summary: 'High Risk Tier',
  },
} as const;

export const ResultCard: React.FC<ResultCardProps> = ({
  result,
  details,
  mmseScore,
  mmseState,
}) => {
  const [previewTheme, setPreviewTheme] = useState<PdfTheme | null>(null);
  const mode = useAssessmentMode();
  const { t } = useI18n();
  const tierStyle = TIER_STYLES[result.riskLevel];
  const riskPct = result.probability * 100;
  const lowRiskPct = Math.max(0, 100 - riskPct);

  const handleOpenPdfPreview = (pdfTheme: PdfTheme) => {
    setPreviewTheme(pdfTheme);
  };

  const riskLabel =
    result.riskLevel === 'Low'
      ? t('results.lowRisk')
      : result.riskLevel === 'Moderate'
      ? t('results.moderateRisk')
      : t('results.highRisk');

  const patientSummaryText =
    result.riskLevel === 'Low'
      ? t('results.patientLowDesc')
      : result.riskLevel === 'Moderate'
      ? t('results.patientModerateDesc')
      : t('results.patientHighDesc');

  if (mode === 'patient') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative w-full"
      >
        <div className="relative bg-black/40 backdrop-blur-2xl rounded-2xl sm:rounded-[2rem] shadow-xl border border-white/10 p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              {t('results.patientTitle')}
            </h2>
            <SpeakButton text={`${riskLabel}. ${patientSummaryText}`} />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className={`inline-block px-6 py-3 rounded-2xl text-lg font-bold border ${tierStyle.badge}`}>
              {riskLabel}
            </span>
            <div className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-xs text-gray-400 block uppercase tracking-wider">
                {t('results.mmseScore')}
              </span>
              <span className="text-xl font-bold text-white">{mmseScore} / 30</span>
            </div>
          </div>

          <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
            {patientSummaryText}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleOpenPdfPreview('color')}
              className="min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-base font-semibold bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg"
            >
              📄 {t('export.htmlReport')}
            </button>
          </div>

          <ReportPreviewModal
            open={previewTheme !== null}
            initialTheme={previewTheme ?? 'color'}
            title={`Report Preview — ${details.PatientName?.trim() || 'Patient'}`}
            data={{ details, mmseScore, mmseState, result }}
            onClose={() => setPreviewTheme(null)}
          />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative w-full"
    >
      <div className="relative bg-black/40 backdrop-blur-2xl rounded-2xl sm:rounded-[2rem] shadow-xl border border-white/10 p-5 sm:p-6 md:p-8 overflow-hidden space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight">
            Screening Results
          </h2>
          <span className="px-3 py-1 rounded-full text-xs font-medium border border-blue-400/30 bg-blue-500/10 text-blue-300">
            100% Offline Inference
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Risk Tier */}
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-widest">
              Risk Tier
            </p>
            <span
              className={`inline-block px-5 py-2.5 rounded-xl font-semibold shadow border ${tierStyle.badge}`}
            >
              {result.riskLevel} Risk
            </span>
            <p className="text-sm text-gray-400 mt-4">
              Calibrated Risk Probability:
              <span className="text-white font-semibold ml-2">
                {riskPct.toFixed(1)}%
              </span>
            </p>
          </div>

          {/* Screening Flag */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
              Screening Classification
            </p>
            <span className="inline-block px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold shadow-lg">
              {result.prediction === 1 ? 'Elevated Risk Signal' : 'Within Baseline Range'}
            </span>
            <p className="text-xs text-gray-500 mt-3">
              Threshold: ≥ 45.0% for elevated recall screening; Moderate ≥ 35%; High ≥ 65%.
            </p>
          </div>
        </div>

        {/* Pie Chart + Probability Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 items-center pt-2">
          <div className="flex justify-center">
            <PredictionPieChart
              probability={result.probability}
              riskLevel={result.riskLevel}
            />
          </div>

          <div className="space-y-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
              Probability Breakdown
            </p>

            <div className="space-y-2.5">
              <div className="flex justify-between text-gray-300 text-sm">
                <span className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${tierStyle.dot}`} />
                  Calibrated Risk Probability
                </span>
                <span className="font-semibold text-white">{riskPct.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-black/30 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${riskPct}%` }}
                  transition={{ delay: 0.2, duration: 0.9 }}
                  className={`h-full bg-gradient-to-r ${tierStyle.bar} rounded-full`}
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex justify-between text-gray-300 text-sm">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                  Baseline / Non-Risk Margin
                </span>
                <span className="font-semibold text-white">{lowRiskPct.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-black/30 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${lowRiskPct}%` }}
                  transition={{ delay: 0.3, duration: 0.9 }}
                  className="h-full bg-white/25 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Download Offline Report Actions */}
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={() => handleOpenPdfPreview('color')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white hover:from-blue-500 hover:via-blue-400 hover:to-blue-500 shadow-[0_4px_16px_rgba(59,130,246,0.35)] transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Color PDF
          </button>
          <button
            type="button"
            onClick={() => handleOpenPdfPreview('bw')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-white/15 bg-white/5 text-gray-200 hover:bg-white/10 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Download B&amp;W PDF
          </button>
        </div>

        <ReportPreviewModal
          open={previewTheme !== null}
          initialTheme={previewTheme ?? 'color'}
          title={`Report Preview — ${details.PatientName?.trim() || 'Patient'}`}
          data={{ details, mmseScore, mmseState, result }}
          onClose={() => setPreviewTheme(null)}
        />

        {/* Non-diagnostic medical disclaimer */}
        <div className="rounded-xl border border-amber-400/20 bg-amber-500/10 p-4 text-xs text-amber-200/90 leading-relaxed">
          <strong className="font-semibold text-amber-300">Non-Diagnostic Screening Disclaimer:</strong>{' '}
          This offline tool is an informational cognitive screening aid only and does not
          provide a medical diagnosis. Results should be interpreted by a qualified healthcare
          professional alongside comprehensive clinical evaluation.
        </div>
      </div>
    </motion.div>
  );
};
