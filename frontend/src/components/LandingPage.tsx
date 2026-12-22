import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HeroCognitiveVector,
  PentagonVisionVector,
  VoiceWaveVector,
  StepLanguageVector,
  StepCardsVector,
  StepReportVector,
} from './MedicalVectors';
import { CogniGuardLogo } from './CogniGuardLogo';
import { ArrowRightIcon, CloseIcon } from './icons';
import { useI18n, LANGUAGES } from '../i18n';
import { useAccessibility, type TextSize } from '../mmse/accessibility';

interface LandingPageProps {
  onLaunchApp: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const HIGHLIGHTS = [
  { key: 'feat1', accent: 'bg-sky-500/12 border-sky-500/25 text-sky-600' },
  { key: 'feat2', accent: 'bg-teal-500/12 border-teal-500/25 text-teal-600' },
  { key: 'feat3', accent: 'bg-blue-500/12 border-blue-500/25 text-blue-600' },
  { key: 'feat4', accent: 'bg-indigo-500/12 border-indigo-500/25 text-indigo-600' },
] as const;

const HighlightIcon: React.FC<{ id: (typeof HIGHLIGHTS)[number]['key'] }> = ({ id }) => {
  switch (id) {
    case 'feat1':
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a15 15 0 014 9 15 15 0 01-4 9 15 15 0 01-4-9 15 15 0 014-9z" />
        </svg>
      );
    case 'feat2':
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.5 8.5a5 5 0 010 7" />
          <path d="M19 5a9.5 9.5 0 010 14" />
        </svg>
      );
    case 'feat3':
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="2" y1="2" x2="22" y2="22" />
          <path d="M8.5 16.5a5 5 0 017 0" />
          <path d="M5 12.85a10 10 0 015.17-2.69" />
          <path d="M19 12.85a10 10 0 00-2-1.52" />
          <path d="M2 8.82a15 15 0 014.17-2.65" />
          <path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      );
    case 'feat4':
      return (
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2l8 4v6c0 5.25-3.4 9.74-8 11-4.6-1.26-8-5.75-8-11V6l8-4z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
};

const JOURNEY_STEPS = [
  {
    num: '1',
    art: 'language',
    titleKey: 'step1Title',
    descKey: 'step1Desc',
    color: 'bg-sky-500 text-white border-sky-700',
  },
  {
    num: '2',
    art: 'cards',
    titleKey: 'step2Title',
    descKey: 'step2Desc',
    color: 'bg-amber-500 text-white border-amber-700',
  },
  {
    num: '3',
    art: 'report',
    titleKey: 'step3Title',
    descKey: 'step3Desc',
    color: 'bg-emerald-500 text-white border-emerald-700',
  },
];

const STEP_ART: Record<string, React.FC> = {
  language: StepLanguageVector,
  cards: StepCardsVector,
  report: StepReportVector,
};

const DEPLOYED_METRICS = [
  { label: 'Accuracy (t = 0.45)', value: 96.78, note: '169,433 NACC visits', color: '#16a34a' },
  { label: 'ROC-AUC', value: 99.34, note: 'Brier 0.0251', color: '#0284c7' },
  { label: 'PR-AUC', value: 99.03, note: '10-feature XGB_d4', color: '#0ea5e9' },
  { label: 'Recall (Sensitivity)', value: 94.91, note: 'F1 95.53%', color: '#6366f1' },
];

const BENCHMARK_ROWS = [
  {
    dataset: 'NACC core_screening (10f) — Deployed',
    model: 'XGB_d4 (200 trees)',
    rows: '169,433 visits / 47,831 subjects',
    acc: '96.78%',
    auc: '0.9934',
    detail: 'Brier 0.0251',
    deployed: true,
  },
  {
    dataset: 'NACC full_nacc (47f)',
    model: 'CatBoost_d5',
    rows: '169,433 visits / 47,831 subjects',
    acc: '97.44%',
    auc: '0.9961',
    detail: 'Brier 0.0196',
    deployed: false,
  },
  {
    dataset: 'NACC full_nacc (47f) — Plotted Below',
    model: 'XGB_d4',
    rows: '169,433 visits / 47,831 subjects',
    acc: '97.37%',
    auc: '0.9959',
    detail: 'Brier 0.0202',
    deployed: false,
  },
  {
    dataset: 'ADNI cog_only (25f)',
    model: 'XGB_d4',
    rows: '7,409 visits / 2,787 subjects',
    acc: '97.53%',
    auc: '0.9916',
    detail: 'Brier 0.0198',
    deployed: false,
  },
  {
    dataset: 'ADNI cog + mri (paired)',
    model: 'PyTorch GatedFusionNet',
    rows: '5,319 visits / 2,051 subjects',
    acc: '97.71%',
    auc: '0.9923',
    detail: 'BalAcc 96.89%',
    deployed: false,
  },
  {
    dataset: 'Cross-Cohort NACC → ADNI (15f)*',
    model: 'LightGBM_d4',
    rows: '140,195 → 7,297 visits',
    acc: '94.72%',
    auc: '0.9817',
    detail: 'Brier 0.0399',
    deployed: false,
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onLaunchApp,
  theme,
  onToggleTheme,
}) => {
  const [enlargedFigure, setEnlargedFigure] = useState<{
    src: string;
    title: string;
    caption: string;
  } | null>(null);
  const { lang, setLang, t } = useI18n();
  const { textSize, setTextSize } = useAccessibility();

  const TEXT_SIZES: { id: TextSize; label: string }[] = [
    { id: 'normal', label: 'A' },
    { id: 'large', label: 'A+' },
    { id: 'xl', label: 'A++' },
  ];

  return (
    <div className="min-h-screen cg-page cg-gradient-page relative overflow-x-clip">
      {/* Full-page ambient gradient (medical aurora, spans the whole scroll) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-10rem] w-[42rem] h-[42rem] rounded-full bg-teal-400/15 blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-[42rem] left-[-12rem] w-[38rem] h-[38rem] rounded-full bg-sky-400/10 blur-3xl"
        animate={{ y: [0, -34, 0], x: [0, 24, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-[100rem] right-[-8rem] w-[34rem] h-[34rem] rounded-full bg-teal-300/10 blur-3xl"
        animate={{ y: [0, 28, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[4rem] left-[28%] w-[32rem] h-[32rem] rounded-full bg-amber-300/10 blur-3xl"
        animate={{ y: [0, 22, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Clean Sticky Top Navbar */}
      <header className="sticky top-0 z-30 border-b-2 border-current/10 cg-page/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <CogniGuardLogo className="w-9 h-9" />
            <span className="text-xl font-black tracking-tight">CogniGuard</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-extrabold cg-text-muted">
            <a href="#features" className="hover:opacity-100 transition-opacity">
              {t('landing.navFeatures')}
            </a>
            <a href="#how-it-works" className="hover:opacity-100 transition-opacity">
              {t('landing.navHow')}
            </a>
            <a href="#research" className="hover:opacity-100 transition-opacity">
              {t('landing.navResearch')}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="cg-btn-secondary min-h-[42px] px-3 py-2 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            >
              {theme === 'dark' ? (
                <svg className="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              )}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <button
              type="button"
              onClick={onLaunchApp}
              className="cg-btn-primary min-h-[42px] px-3.5 sm:px-5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">{t('landing.startShort')}</span>
              <span className="hidden sm:inline">{t('landing.startShort')}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16 sm:space-y-20">
        {/* Friendly Duolingo-Inspired Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border-2 border-emerald-500/30 text-xs sm:text-sm font-extrabold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              {t('landing.badge')}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.08]">
              {t('landing.heroTitle1')}{' '}
              <span className="cg-gradient-text">{t('landing.heroTitleAccent')}</span>{' '}
              {t('landing.heroTitle2')}
            </h1>

            <p className="text-lg sm:text-xl cg-text-muted font-semibold leading-relaxed max-w-2xl">
              {t('landing.heroDesc')}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onLaunchApp}
                className="cg-btn-primary min-h-[62px] px-8 py-4 rounded-2xl text-lg font-black inline-flex items-center gap-2.5"
              >
                {t('landing.startCta')}
                <ArrowRightIcon className="w-5 h-5" />
              </button>
              <a
                href="#how-it-works"
                className="cg-btn-secondary min-h-[62px] px-7 py-4 rounded-2xl text-lg font-extrabold inline-flex items-center"
              >
                {t('landing.howCta')}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-sm font-extrabold cg-text-muted">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  aria-pressed={lang === l.code}
                  className={`min-h-[42px] px-3.5 rounded-xl text-sm font-extrabold transition-transform ${
                    lang === l.code ? 'cg-option-active' : 'cg-option'
                  }`}
                >
                  {l.nativeName}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 cg-card rounded-3xl p-6 sm:p-8 cg-lift"
          >
            <HeroCognitiveVector />
            <p className="text-center text-sm font-extrabold cg-text-muted mt-3">
              {t('landing.takesAbout')}
            </p>
          </motion.div>
        </section>

        {/* Bold Visual Highlights */}
        <section id="features" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              {t('landing.featuresTitle')}
            </h2>
            <p className="text-base sm:text-lg cg-text-muted font-semibold">
              {t('landing.featuresSub')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className="cg-card rounded-3xl p-6 space-y-3 cg-lift"
              >
                <div
                  className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center ${item.accent}`}
                  aria-hidden="true"
                >
                  <HighlightIcon id={item.key} />
                </div>
                <h3 className="text-xl font-black leading-snug">{t(`landing.${item.key}Title`)}</h3>
                <p className="text-sm sm:text-base cg-text-muted font-semibold leading-relaxed">
                  {t(`landing.${item.key}Desc`)}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Easy 3-Step Journey */}
        <section id="how-it-works" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              {t('landing.stepsTitle')}
            </h2>
            <p className="text-base sm:text-lg cg-text-muted font-semibold">
              {t('landing.stepsSub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {JOURNEY_STEPS.map((item, idx) => {
              const Art = STEP_ART[item.art];
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.07 }}
                  className="cg-card rounded-3xl p-6 sm:p-7 space-y-4 cg-lift flex flex-col"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl border-b-4 flex items-center justify-center text-2xl font-black ${item.color}`}
                  >
                    {item.num}
                  </div>
                  <h3 className="text-xl font-black leading-snug">{t(`landing.${item.titleKey}`)}</h3>
                  <p className="text-base cg-text-muted font-semibold leading-relaxed">
                    {t(`landing.${item.descKey}`)}
                  </p>
                  <div
                    className="cg-subtle rounded-2xl px-4 py-3 flex items-center justify-center min-h-[88px] mt-auto"
                    aria-hidden="true"
                  >
                    <Art />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Friendly Visual Features: Shape Drawing & Read-Aloud */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="cg-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5 cg-lift">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-sky-500/15 text-xs font-extrabold">
                {t('landing.drawBadge')}
              </span>
              <h3 className="text-2xl font-black">{t('landing.drawTitle')}</h3>
              <p className="text-base cg-text-muted font-semibold leading-relaxed">
                {t('landing.drawDesc')}
              </p>
            </div>
            <div className="cg-subtle rounded-2xl p-4">
              <PentagonVisionVector />
            </div>
          </div>

          <div className="cg-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5 cg-lift">
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 text-xs font-extrabold">
                {t('landing.voiceBadge')}
              </span>
              <h3 className="text-2xl font-black">{t('landing.voiceTitle')}</h3>
              <p className="text-base cg-text-muted font-semibold leading-relaxed">
                {t('landing.voiceDesc')}
              </p>
            </div>
            <div className="cg-subtle rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
              <VoiceWaveVector />
              <div className="flex flex-wrap gap-2 text-sm font-extrabold" role="group" aria-label="Preview text size">
                {TEXT_SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTextSize(s.id)}
                    aria-pressed={textSize === s.id}
                    className={`min-h-[44px] min-w-[52px] px-3 rounded-xl transition-transform ${
                      textSize === s.id ? 'cg-btn-sky' : 'cg-option'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Honest Research & Model Validation Section (Colab-Verified) */}
        <section id="research" className="space-y-6 pt-4 border-t-2 border-current/10">
          <div className="max-w-3xl space-y-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border-2 border-amber-500/35 text-xs font-extrabold">
              Research Benchmark · Not Yet Clinically Tested
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Research &amp; Validation Summary (NACC &amp; ADNI Cohorts)
            </h2>
            <p className="text-sm sm:text-base cg-text-muted font-semibold leading-relaxed">
              The on-device model was trained and evaluated in Google Colab (Tesla T4) on North
              American research datasets using subject-grouped 5-fold cross-validation
              (<code>StratifiedGroupKFold</code>) with circular diagnosis fields (like CDR) removed.
              This is a research benchmark — CogniGuard is not yet clinically validated and is not
              a medical diagnosis. Always share results with a qualified doctor.
            </p>
          </div>

          {/* Deployed Model Headline Bars */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 cg-card rounded-3xl p-6 space-y-5">
              <div>
                <h3 className="text-lg font-black">Deployed Model: NACC 10-Feature XGB_d4</h3>
                <p className="text-xs cg-text-muted font-semibold mt-0.5">
                  200 decision trees · Evaluated on 169,433 real NACC visits (47,831 subjects)
                </p>
              </div>
              <div className="space-y-4">
                {DEPLOYED_METRICS.map((m, idx) => (
                  <div key={m.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-extrabold">{m.label}</span>
                      <span className="font-black">
                        {m.value.toFixed(2)}%{' '}
                        <span className="text-xs font-semibold cg-text-muted">{m.note}</span>
                      </span>
                    </div>
                    <div className="w-full h-3.5 rounded-full cg-subtle overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${m.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: idx * 0.08 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: m.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Explicit Comparison Table (no mixed-architecture line chart) */}
            <div className="lg:col-span-7 cg-card rounded-3xl p-6 space-y-4 overflow-x-auto">
              <div>
                <h3 className="text-lg font-black">Multi-Cohort Model Comparison</h3>
                <p className="text-xs cg-text-muted font-semibold mt-0.5">
                  Each row explicitly lists its dataset, model family, feature count, and sample size.
                </p>
              </div>
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
                <thead>
                  <tr className="border-b-2 border-current/10 cg-text-muted">
                    <th className="py-2 pr-3 font-extrabold">Cohort / Features</th>
                    <th className="py-2 pr-3 font-extrabold">Model</th>
                    <th className="py-2 pr-3 font-extrabold">Acc</th>
                    <th className="py-2 pr-3 font-extrabold">AUC</th>
                    <th className="py-2 font-extrabold">Note</th>
                  </tr>
                </thead>
                <tbody className="font-semibold">
                  {BENCHMARK_ROWS.map((row) => (
                    <tr
                      key={row.dataset}
                      className={`border-b border-current/5 ${
                        row.deployed ? 'bg-emerald-500/10' : ''
                      }`}
                    >
                      <td className="py-2.5 pr-3">
                        <span className="font-extrabold block">{row.dataset}</span>
                        <span className="text-[11px] cg-text-muted">{row.rows}</span>
                      </td>
                      <td className="py-2.5 pr-3">{row.model}</td>
                      <td className="py-2.5 pr-3 font-black">{row.acc}</td>
                      <td className="py-2.5 pr-3 font-black">{row.auc}</td>
                      <td className="py-2.5 text-xs cg-text-muted">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-[11px] cg-text-muted font-semibold">
                *Cross-cohort metrics are recorded in <code>colab/MODEL_TRAINING.md</code>; the
                saved cell output table in executed notebook 03 is currently blank and pending a
                re-run for full notebook archival.
              </p>
            </div>
          </div>

          {/* Colab 47-Feature Figures — Explicitly Labeled */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                src: '/results/nacc_calibration_cm.png',
                alt: 'Calibration Curve and Confusion Matrix for 47-feature NACC XGB_d4 model',
                title: 'Calibration Curve & Confusion Matrix (47-Feature Model)',
                caption:
                  'Plots the full 47-feature NACC XGB_d4 benchmark (97.37% Acc, 0.9959 AUC, Brier 0.0202) — not the smaller 10-feature deployed model.',
              },
              {
                src: '/results/nacc_shap_summary.png',
                alt: 'SHAP Feature Attribution Summary for 47-feature NACC XGB_d4 model',
                title: 'SHAP Feature Importance (47-Feature NACC Model)',
                caption:
                  'Shows which clinical NACC features drove risk predictions in the 47-feature research model.',
              },
            ].map((fig) => (
              <button
                key={fig.src}
                type="button"
                onClick={() => setEnlargedFigure(fig)}
                className="cg-card rounded-3xl p-4 space-y-3 text-left group flex flex-col justify-between h-full cg-lift"
              >
                <div className="bg-white rounded-2xl p-2 overflow-hidden border-2 border-slate-200 relative flex-1 flex items-center justify-center">
                  <img
                    src={fig.src}
                    alt={fig.alt}
                    className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg cg-subtle text-[11px] font-extrabold">
                    Tap to enlarge
                  </span>
                </div>
                <div className="px-1">
                  <h3 className="text-sm font-black">{fig.title}</h3>
                  <p className="text-xs cg-text-muted font-semibold mt-0.5">{fig.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Bottom Friendly CTA */}
        <section className="cg-card rounded-3xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {t('landing.ctaTitle')}
            </h2>
            <p className="text-base cg-text-muted font-semibold leading-relaxed">
              {t('landing.ctaDesc')}
            </p>
          </div>
          <button
            type="button"
            onClick={onLaunchApp}
            className="cg-btn-primary min-h-[60px] px-8 py-4 rounded-2xl text-lg font-black shrink-0 inline-flex items-center gap-2.5"
          >
            {t('landing.ctaButton')}
            <ArrowRightIcon className="w-5 h-5" />
          </button>
        </section>

        <footer className="text-center text-xs sm:text-sm cg-text-muted font-semibold pb-8">
          {t('landing.footer')}
        </footer>
      </main>

      {enlargedFigure && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setEnlargedFigure(null)}
          role="dialog"
          aria-modal="true"
          aria-label={enlargedFigure.title}
        >
          <div
            className="cg-card rounded-3xl p-5 sm:p-6 max-w-4xl w-full space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-black">{enlargedFigure.title}</h3>
                <p className="text-xs sm:text-sm cg-text-muted font-semibold">{enlargedFigure.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setEnlargedFigure(null)}
                aria-label="Close enlarged figure"
                className="cg-btn-secondary px-4 py-2 rounded-xl text-xs font-extrabold shrink-0 inline-flex items-center gap-1.5"
              >
                Close
                <CloseIcon className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="bg-white rounded-2xl p-3 border-2 border-slate-200 flex items-center justify-center max-h-[75vh] overflow-auto">
              <img
                src={enlargedFigure.src}
                alt={enlargedFigure.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
