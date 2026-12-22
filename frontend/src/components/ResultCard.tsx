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
import {
  CheckCircleIcon,
  FileTextIcon,
  StethoscopeIcon,
  ThoughtIcon,
} from './icons';

interface ResultCardProps {
  result: PredictionResponse;
  details: DetailsDraft;
  mmseScore: number;
  mmseState: MMSEState | null;
}

const TIER_STYLES = {
  Low: {
    badge: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700',
    bar: 'from-emerald-500 to-emerald-400',
    dot: 'bg-emerald-500',
    Icon: CheckCircleIcon,
  },
  Moderate: {
    badge: 'bg-amber-500/15 border-amber-500/40 text-amber-800',
    bar: 'from-amber-500 to-orange-400',
    dot: 'bg-amber-500',
    Icon: ThoughtIcon,
  },
  High: {
    badge: 'bg-rose-500/15 border-rose-500/40 text-rose-700',
    bar: 'from-rose-500 to-red-400',
    dot: 'bg-rose-500',
    Icon: StethoscopeIcon,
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
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="w-full"
      >
        <div className="cg-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {t('results.patientTitle')}
            </h2>
            <SpeakButton text={`${riskLabel}. ${patientSummaryText}`} />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-xl font-black border-2 ${tierStyle.badge}`}>
              <tierStyle.Icon className="w-6 h-6 shrink-0" aria-hidden="true" />
              {riskLabel}
            </span>
            <div className="cg-subtle px-5 py-3 rounded-2xl">
              <span className="text-xs cg-text-muted font-extrabold block uppercase tracking-wider">
                {t('results.mmseScore')}
              </span>
              <span className="text-2xl font-black">{mmseScore} / 30</span>
            </div>
          </div>

          <p className="text-base sm:text-lg font-semibold leading-relaxed">
            {patientSummaryText}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleOpenPdfPreview('color')}
              className="cg-btn-primary min-h-[58px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-base font-black"
            >
              <FileTextIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
              {t('export.htmlReport')}
            </button>
          </div>

          <div className="rounded-2xl border-2 border-amber-500/35 bg-amber-500/10 p-4 text-sm font-semibold leading-relaxed">
            {t('results.clinicalNote')}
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
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45 }}
      className="w-full"
    >
      <div className="cg-card rounded-3xl p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            {t('results.title')}
          </h2>
          <span className="px-3 py-1.5 rounded-full text-xs font-extrabold border-2 border-sky-500/30 bg-sky-500/15">
            {t('results.offlineTag')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          <div className="cg-subtle rounded-2xl p-4 space-y-2">
            <p className="text-xs font-extrabold cg-text-muted uppercase tracking-wider">
              Risk Tier
            </p>
            <span
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-black border-2 ${tierStyle.badge}`}
            >
              <tierStyle.Icon className="w-6 h-6 shrink-0" aria-hidden="true" />
              {riskLabel}
            </span>
            <p className="text-sm cg-text-muted font-semibold pt-1">
              {t('results.riskProbability')}:{' '}
              <span className="font-black">{riskPct.toFixed(1)}%</span>
            </p>
          </div>

          <div className="cg-subtle rounded-2xl p-4 space-y-2">
            <p className="text-xs font-extrabold cg-text-muted uppercase tracking-wider">
              Screening Classification
            </p>
            <span className="inline-block px-5 py-2.5 rounded-2xl cg-card font-black">
              {result.prediction === 1 ? 'Elevated Risk Signal' : 'Within Baseline Range'}
            </span>
            <p className="text-xs cg-text-muted font-semibold pt-1">
              Threshold: ≥ 45.0% recall-optimized; Moderate ≥ 35%; High ≥ 65%.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 items-center pt-2">
          <div className="flex justify-center">
            <PredictionPieChart
              probability={result.probability}
              riskLevel={result.riskLevel}
            />
          </div>

          <div className="space-y-5">
            <p className="text-xs font-extrabold cg-text-muted uppercase tracking-wider">
              Probability Breakdown
            </p>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${tierStyle.dot}`} />
                  Risk Probability
                </span>
                <span className="font-black">{riskPct.toFixed(1)}%</span>
              </div>
              <div className="w-full h-4 cg-subtle rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${riskPct}%` }}
                  transition={{ delay: 0.15, duration: 0.8 }}
                  className={`h-full bg-gradient-to-r ${tierStyle.bar} rounded-full`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-slate-400" />
                  Baseline / Non-Risk Margin
                </span>
                <span className="font-black">{lowRiskPct.toFixed(1)}%</span>
              </div>
              <div className="w-full h-4 cg-subtle rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${lowRiskPct}%` }}
                  transition={{ delay: 0.25, duration: 0.8 }}
                  className="h-full bg-slate-400/60 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t-2 border-current/10">
          <button
            type="button"
            onClick={() => handleOpenPdfPreview('color')}
            className="cg-btn-primary min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-black"
          >
            📄 Download Color PDF
          </button>
          <button
            type="button"
            onClick={() => handleOpenPdfPreview('bw')}
            className="cg-btn-secondary min-h-[52px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-extrabold"
          >
            🖨️ Download B&amp;W PDF
          </button>
        </div>

        <ReportPreviewModal
          open={previewTheme !== null}
          initialTheme={previewTheme ?? 'color'}
          title={`Report Preview — ${details.PatientName?.trim() || 'Patient'}`}
          data={{ details, mmseScore, mmseState, result }}
          onClose={() => setPreviewTheme(null)}
        />

        <div className="rounded-2xl border-2 border-amber-500/35 bg-amber-500/10 p-4 text-xs sm:text-sm font-semibold leading-relaxed">
          <strong>Non-Diagnostic Screening Notice:</strong> This offline tool is a research-based
          screening aid and has not undergone clinical trials. It does not provide a medical
          diagnosis. Always consult a qualified healthcare professional.
        </div>
      </div>
    </motion.div>
  );
};
