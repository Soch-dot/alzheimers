import React from 'react';
import { motion } from 'framer-motion';
import type { AssessmentHistoryEntry } from '../mmse/history';
import { useI18n } from '../i18n';

interface DashboardProps {
  entries: AssessmentHistoryEntry[];
  onDelete: (id: string) => void;
  onStartAssess: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  entries,
  onDelete,
  onStartAssess,
}) => {
  const { t } = useI18n();

  if (entries.length === 0) {
    return (
      <div className="cg-card rounded-2xl sm:rounded-3xl p-8 text-center space-y-4">
        <h2 className="text-2xl font-bold">{t('dashboard.emptyTitle')}</h2>
        <p className="text-sm cg-text-muted max-w-md mx-auto">{t('dashboard.emptyDesc')}</p>
        <button
          type="button"
          onClick={onStartAssess}
          className="cg-btn-primary min-h-[52px] px-6 py-3 rounded-2xl font-bold"
        >
          {t('dashboard.startFirst')}
        </button>
      </div>
    );
  }

  const latest = entries[0];
  const riskPct = Math.round(latest.result.probability * 100);
  const gaugeColor =
    latest.result.riskLevel === 'Low'
      ? '#10b981'
      : latest.result.riskLevel === 'Moderate'
      ? '#f59e0b'
      : '#f43f5e';

  const riskLabel =
    latest.result.riskLevel === 'Low'
      ? t('results.lowRisk')
      : latest.result.riskLevel === 'Moderate'
      ? t('results.moderateRisk')
      : t('results.highRisk');

  const radius = 80;
  const arcLen = Math.PI * radius;
  const dashOffset = arcLen * (1 - Math.min(Math.max(riskPct, 0), 100) / 100);

  const trendEntries = [...entries].slice(0, 10).reverse();
  const chartW = 520;
  const chartH = 170;
  const padX = 28;
  const padY = 20;
  const plotW = chartW - padX * 2;
  const plotH = chartH - padY * 2;

  const pointsFor = (getVal: (e: AssessmentHistoryEntry) => number) =>
    trendEntries
      .map((e, i) => {
        const x =
          trendEntries.length === 1
            ? padX + plotW / 2
            : padX + (i / (trendEntries.length - 1)) * plotW;
        const y = padY + plotH - (Math.min(Math.max(getVal(e), 0), 100) / 100) * plotH;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const mmsePoints = pointsFor((e) => (e.mmseScore / 30) * 100);
  const riskPoints = pointsFor((e) => e.result.probability * 100);

  const domains = [
    { label: 'MMSE', pct: Math.round((latest.mmseScore / 30) * 100), raw: `${latest.mmseScore}/30`, color: '#3b82f6' },
    { label: 'Functional', pct: Math.round((latest.input.FunctionalAssessment / 10) * 100), raw: `${latest.input.FunctionalAssessment}/10`, color: '#10b981' },
    { label: 'ADL', pct: Math.round((latest.input.ADL / 10) * 100), raw: `${latest.input.ADL}/10`, color: '#14b8a6' },
    { label: 'Sleep', pct: Math.round((latest.input.SleepQuality / 10) * 100), raw: `${latest.input.SleepQuality}/10`, color: '#6366f1' },
    { label: 'Activity', pct: Math.round((latest.input.PhysicalActivity / 10) * 100), raw: `${latest.input.PhysicalActivity}h`, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">{t('dashboard.title')}</h2>
          <p className="text-sm cg-text-muted mt-0.5">{t('dashboard.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="cg-card px-4 py-2 rounded-xl text-center">
            <span className="block text-[11px] cg-text-muted uppercase font-semibold">{t('dashboard.totalAssessments')}</span>
            <span className="text-lg font-bold">{entries.length}</span>
          </div>
          <div className="cg-card px-4 py-2 rounded-xl text-center">
            <span className="block text-[11px] cg-text-muted uppercase font-semibold">{t('dashboard.latestMmse')}</span>
            <span className="text-lg font-bold">{latest.mmseScore}/30</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="cg-card rounded-2xl p-5 flex flex-col items-center justify-center">
          <p className="text-xs font-bold uppercase tracking-wider cg-text-muted mb-2">
            {t('dashboard.riskGauge')}
          </p>
          <svg viewBox="0 0 200 120" className="w-full max-w-[250px]">
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <motion.path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke={gaugeColor}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={arcLen}
              initial={{ strokeDashoffset: arcLen }}
              animate={{ strokeDashoffset: dashOffset }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
            <text x="100" y="84" textAnchor="middle" fill="var(--text-main)" fontSize="28" fontWeight="700">
              {riskPct}%
            </text>
            <text x="100" y="106" textAnchor="middle" fill={gaugeColor} fontSize="13" fontWeight="700">
              {riskLabel}
            </text>
          </svg>
        </div>

        <div className="cg-card rounded-2xl p-5 space-y-3.5">
          <p className="text-xs font-bold uppercase tracking-wider cg-text-muted">
            {t('dashboard.domainBreakdown')}
          </p>
          <div className="space-y-3">
            {domains.map((d) => (
              <div key={d.label} className="space-y-1">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="cg-text-muted font-semibold">{d.label}</span>
                  <span className="font-bold">{d.raw}</span>
                </div>
                <div className="w-full h-3 rounded-full cg-subtle overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, Math.max(4, d.pct))}%` }}
                    transition={{ duration: 0.6 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: d.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="cg-card rounded-2xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wider cg-text-muted">
            {t('dashboard.trendChart')}
          </p>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> MMSE %
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Risk %
            </span>
          </div>
        </div>
        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-44 overflow-visible">
          {[0, 50, 100].map((v) => {
            const y = padY + plotH - (v / 100) * plotH;
            return (
              <g key={v}>
                <line x1={padX} y1={y} x2={chartW - padX} y2={y} stroke="var(--border-subtle)" />
                <text x={4} y={y + 4} fill="var(--text-muted)" fontSize="10">{v}%</text>
              </g>
            );
          })}
          {trendEntries.length > 1 && (
            <>
              <polyline fill="none" stroke="#3b82f6" strokeWidth="3" points={mmsePoints} />
              <polyline fill="none" stroke="#f43f5e" strokeWidth="3" points={riskPoints} />
            </>
          )}
          {trendEntries.map((e, i) => {
            const x =
              trendEntries.length === 1
                ? padX + plotW / 2
                : padX + (i / (trendEntries.length - 1)) * plotW;
            const yM = padY + plotH - ((e.mmseScore / 30) * 100 / 100) * plotH;
            const yR = padY + plotH - (e.result.probability * 100 / 100) * plotH;
            return (
              <g key={e.id}>
                <circle cx={x} cy={yM} r="4.5" fill="#3b82f6" />
                <circle cx={x} cy={yR} r="4.5" fill="#f43f5e" />
                <text x={x} y={chartH - 2} textAnchor="middle" fill="var(--text-muted)" fontSize="9">
                  {new Date(e.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="cg-card rounded-2xl p-5 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider cg-text-muted">
          {t('dashboard.recentHistory')}
        </p>
        <div className="space-y-2.5">
          {entries.slice(0, 10).map((e) => (
            <div
              key={e.id}
              className="cg-subtle rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-bold">
                  {e.patientName || 'Anonymous'} · MMSE {e.mmseScore}/30
                </p>
                <p className="text-xs cg-text-muted">
                  {new Date(e.timestamp).toLocaleString()} · {e.result.riskLevel} ({(e.result.probability * 100).toFixed(1)}%)
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDelete(e.id)}
                className="cg-btn-secondary px-3 py-1.5 rounded-xl text-xs font-bold"
              >
                {t('dashboard.delete')}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
