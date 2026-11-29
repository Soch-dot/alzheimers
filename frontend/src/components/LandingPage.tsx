import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HeroCognitiveVector,
  PentagonVisionVector,
  VoiceWaveVector,
} from './MedicalVectors';

interface LandingPageProps {
  onLaunchApp: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const METRICS = [
  { value: '95.2%', label: '5-Fold CV Accuracy' },
  { value: '0.952', label: 'Mean ROC-AUC' },
  { value: '92.2%', label: 'Screening Recall' },
  { value: '2,149', label: 'Clinical Cohort Size' },
  { value: '100%', label: 'Offline On-Device' },
];

const WORKFLOW_STEPS = [
  {
    step: 'Step 01',
    title: 'Guided Lifestyle & Clinical Intake',
    desc: 'Replaces dense clinical forms with one-question-per-screen tactile cards. Visual choices for sleep, activity, functional status, and ADL map directly to calibrated model inputs.',
  },
  {
    step: 'Step 02',
    title: 'Multilingual 30-Point MMSE',
    desc: 'Covers all 11 cognitive domains including 3-word recall, serial 7s, object naming, and intersecting-pentagon drawing or examiner camera capture across 6 Indian languages.',
  },
  {
    step: 'Step 03',
    title: 'Calibrated Risk & Offline Reports',
    desc: 'Evaluates 120 decision trees locally in milliseconds, updates the longitudinal dashboard, and generates print-ready HTML/PDF reports, CSV logs, and JSON backups.',
  },
];

const METHODOLOGY_STEPS = [
  {
    tag: '01 · Cohort & Feature Curation',
    title: '10 Non-Leaky Clinical & Lifestyle Inputs',
    description:
      'Trained on 2,149 patient records (35.37% positive rate), distilling 35 raw attributes down to 10 high-signal, non-circular screening features: MMSE, Functional Assessment, ADL, Memory Complaints, Behavioral Problems, Age, Education, Sleep Quality, Physical Activity, and Family History.',
  },
  {
    tag: '02 · Model & Calibration',
    title: '120-Tree Gradient-Boosted Classifier',
    description:
      'Trained with 5-fold stratified cross-validation and calibrated at a 0.45 classification threshold to prioritize early-screening sensitivity (92.24% recall), stratifying outputs into Low (<35%), Moderate (35–65%), and High (≥65%) risk tiers.',
  },
  {
    tag: '03 · Cognitive & Vision Scoring',
    title: 'Deterministic Rules + Geometric Analysis',
    description:
      'All 11 MMSE domains are scored offline using Levenshtein fuzzy matching, Indian-language recall equivalents, and geometric polygon/vertex intersection scoring for Q11 pentagons.',
  },
  {
    tag: '04 · Zero-Server Deployment',
    title: 'Pure Client-Side Transpilation & PWA',
    description:
      'The 120-tree ensemble is transpiled into a compact 180.7 KB zero-dependency JavaScript scorer and precached with Workbox so the /app PWA runs reliably offline.',
  },
];

const CV_METRICS = [
  { label: 'Accuracy', value: 95.21, std: '± 0.53%', color: 'var(--accent)' },
  { label: 'ROC-AUC', value: 95.16, std: '± 1.14%', color: 'var(--success)' },
  { label: 'F1 Score', value: 93.15, std: '± 0.84%', color: '#6366f1' },
  { label: 'Recall', value: 92.24, std: '± 2.00%', color: '#f59e0b' },
];

const FOLD_DATA = [
  { fold: 'Fold 1', acc: 95.81, auc: 95.96, f1: 94.04 },
  { fold: 'Fold 2', acc: 94.65, auc: 95.25, f1: 92.31 },
  { fold: 'Fold 3', acc: 94.65, auc: 93.19, f1: 92.20 },
  { fold: 'Fold 4', acc: 95.35, auc: 95.57, f1: 93.42 },
  { fold: 'Fold 5', acc: 95.57, auc: 95.84, f1: 93.77 },
];

const TESTIMONIALS = [
  {
    quote:
      'In community geriatric camps, internet connectivity is unreliable and elderly patients struggle with dense English forms. Having Marathi and Hindi voice read-aloud alongside an offline MMSE scorer cuts screening time in half.',
    name: 'Dr. Ananya Deshmukh',
    role: 'Consultant Geriatric Neurologist · Pune',
    badge: 'Examiner Mode',
  },
  {
    quote:
      'The Examiner + Patient split bar lets our PHC staff hand the tablet to the patient for the pentagon drawing while quietly verifying rubrics and timing at the bottom. And the HTML-to-PDF printout goes straight into the patient file.',
    name: 'Dr. Rajeshwar Rao',
    role: 'Medical Officer, Primary Health Centre · Telangana',
    badge: 'Examiner + Patient',
  },
  {
    quote:
      'My father feels anxious during clinic visits. At home, he could tap the large Tamil cards at his own pace with Read-Aloud enabled, and we tracked his scores over three months on the offline dashboard before seeing our doctor.',
    name: 'Meera Nair',
    role: 'Family Caregiver · Kochi',
    badge: 'Patient Mode',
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
  // Fold chart geometry (Y range 90% - 98% for clear visual resolution)
  const w = 460;
  const h = 180;
  const padX = 42;
  const padY = 22;
  const plotW = w - padX * 2;
  const plotH = h - padY * 2;

  const toY = (pct: number) => padY + plotH - ((pct - 90) / 8) * plotH;
  const toX = (i: number) => padX + (i / (FOLD_DATA.length - 1)) * plotW;

  const accPoints = FOLD_DATA.map((d, i) => `${toX(i).toFixed(1)},${toY(d.acc).toFixed(1)}`).join(' ');
  const aucPoints = FOLD_DATA.map((d, i) => `${toX(i).toFixed(1)},${toY(d.auc).toFixed(1)}`).join(' ');

  return (
    <div className="min-h-screen cg-page">
      {/* Sticky Medical Product Navbar */}
      <header className="sticky top-0 z-30 border-b border-current/10 cg-page/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/icons/icon-192x192.png"
              alt="CogniGuard logo"
              className="w-7 h-7 rounded-lg shrink-0 object-contain"
            />
            <span className="text-lg font-extrabold tracking-tight">CogniGuard</span>
            <span className="hidden md:inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full cg-subtle cg-text-muted">
              Clinical Screening PWA
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold cg-text-muted">
            <a href="#workflow" className="hover:opacity-100 transition-opacity">Workflow</a>
            <a href="#methodology" className="hover:opacity-100 transition-opacity">Methodology</a>
            <a href="#results" className="hover:opacity-100 transition-opacity">Results &amp; Charts</a>
            <a href="#testimonials" className="hover:opacity-100 transition-opacity">Testimonials</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="cg-btn-secondary px-3 py-2 rounded-xl text-xs font-semibold"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <button
              type="button"
              onClick={onLaunchApp}
              className="cg-btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-bold"
            >
              Launch /app →
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        {/* Hero Section with Animated Medical Vector */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full cg-subtle text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              100% Offline · Zero Backend Calls · PWA Entry: /app
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Accessible, Offline Cognitive Screening Built for Indian Healthcare
            </h1>

            <p className="text-base sm:text-lg cg-text-muted leading-relaxed max-w-2xl">
              CogniGuard unifies a senior-friendly guided assessment wizard, a complete 30-point
              MMSE cognitive exam across 6 Indian languages, and a 95.2% accurate on-device ML risk
              model — delivering clinical-grade screening anywhere, even without internet.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onLaunchApp}
                className="cg-btn-primary min-h-[56px] px-7 py-3.5 rounded-2xl text-base font-bold"
              >
                Test Live Application
              </button>
              <a
                href="#results"
                className="cg-btn-secondary min-h-[56px] px-6 py-3.5 rounded-2xl text-base font-bold inline-flex items-center"
              >
                View Validation Results
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 cg-card rounded-3xl p-5 sm:p-6"
          >
            <HeroCognitiveVector />
          </motion.div>
        </section>

        {/* Clinical & Engineering Metrics Bar */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {METRICS.map((m) => (
            <div key={m.label} className="cg-card rounded-2xl p-4 text-center space-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold">{m.value}</p>
              <p className="text-xs font-semibold cg-text-muted">{m.label}</p>
            </div>
          ))}
        </section>

        {/* 3-Step Product Workflow */}
        <section id="workflow" className="space-y-5">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider cg-text-muted">
              Clinical Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              From Guided Intake to Actionable Risk Report in 3 Minutes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="cg-card rounded-2xl p-6 space-y-2.5"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-lg cg-subtle text-xs font-bold">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm cg-text-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Methodology Section (No file names) */}
        <section id="methodology" className="space-y-5">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider cg-text-muted">
              Methodology
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              How We Built &amp; Validated the Offline Screening Pipeline
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {METHODOLOGY_STEPS.map((mod) => (
              <div key={mod.tag} className="cg-card rounded-2xl p-6 space-y-2.5">
                <span className="inline-block text-xs font-bold uppercase tracking-wider cg-text-muted">
                  {mod.tag}
                </span>
                <h3 className="text-lg font-bold">{mod.title}</h3>
                <p className="text-sm cg-text-muted leading-relaxed">{mod.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Results Charts & Graphs Section */}
        <section id="results" className="space-y-5">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider cg-text-muted">
              Model Validation &amp; Results
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              5-Fold Stratified Cross-Validation (Threshold = 0.45)
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Bar Chart: Mean CV Metrics */}
            <div className="cg-card rounded-3xl p-6 space-y-5">
              <div>
                <h3 className="text-lg font-bold">Mean Cross-Validation Performance</h3>
                <p className="text-xs cg-text-muted mt-0.5">
                  Evaluated on 2,149 clinical records across 5 stratified folds
                </p>
              </div>

              <div className="space-y-4">
                {CV_METRICS.map((m, idx) => (
                  <div key={m.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold">{m.label}</span>
                      <span className="font-extrabold">
                        {m.value.toFixed(2)}%{' '}
                        <span className="text-xs font-medium cg-text-muted">{m.std}</span>
                      </span>
                    </div>
                    <div className="w-full h-3.5 rounded-full cg-subtle overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${m.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: idx * 0.1 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: m.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Line Graph: Fold-by-Fold Stability */}
            <div className="cg-card rounded-3xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold">Fold-by-Fold Stability Graph</h3>
                  <p className="text-xs cg-text-muted mt-0.5">
                    Consistent Accuracy &amp; ROC-AUC across all 5 stratified folds
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                    Accuracy
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'var(--success)' }} />
                    ROC-AUC
                  </span>
                </div>
              </div>

              <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-48 overflow-visible">
                {[90, 94, 98].map((v) => {
                  const y = toY(v);
                  return (
                    <g key={v}>
                      <line x1={padX} y1={y} x2={w - padX} y2={y} stroke="var(--border-subtle)" strokeDasharray="4 4" />
                      <text x={4} y={y + 4} fill="var(--text-muted)" fontSize="10" fontWeight="600">
                        {v}%
                      </text>
                    </g>
                  );
                })}
                <motion.polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="3"
                  points={accPoints}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9 }}
                />
                <motion.polyline
                  fill="none"
                  stroke="var(--success)"
                  strokeWidth="3"
                  points={aucPoints}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.15 }}
                />
                {FOLD_DATA.map((d, i) => {
                  const x = toX(i);
                  return (
                    <g key={d.fold}>
                      <circle cx={x} cy={toY(d.acc)} r="4.5" fill="var(--accent)" />
                      <circle cx={x} cy={toY(d.auc)} r="4.5" fill="var(--success)" />
                      <text x={x} y={h - 2} textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="600">
                        {d.fold}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Colab Notebook Validation Figures */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                src: '/results/roc_auc_curve.png',
                alt: '5-Fold Stratified ROC-AUC Curve (Mean AUC 0.9516)',
                title: 'ROC-AUC Curve (0.9516)',
                caption: 'True vs. False Positive Rate across 5 stratified folds.',
              },
              {
                src: '/results/confusion_matrix.png',
                alt: 'Out-of-Fold Confusion Matrix at 0.45 Threshold',
                title: 'Confusion Matrix (Threshold 0.45)',
                caption: '95.21% accuracy and 92.24% screening recall on 2,149 records.',
              },
              {
                src: '/results/relative_grain.png',
                alt: 'Feature Importance / Relative Gain',
                title: 'Feature Relative Gain',
                caption: 'Contribution of MMSE, Functional, ADL, and lifestyle features.',
              },
            ].map((fig) => (
              <button
                key={fig.src}
                type="button"
                onClick={() => setEnlargedFigure(fig)}
                className="cg-card rounded-2xl p-4 space-y-3 text-left cursor-pointer hover:opacity-95 transition-all group"
              >
                <div className="bg-white rounded-xl p-2 overflow-hidden border border-slate-200 relative">
                  <img
                    src={fig.src}
                    alt={fig.alt}
                    className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-bold">
                    Click to enlarge
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-bold">{fig.title}</h3>
                  <p className="text-xs cg-text-muted mt-0.5">{fig.caption}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Risk Calibration Spectrum */}
          <div className="cg-card rounded-3xl p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold">Screening Risk Tier Calibration</h3>
              <span className="text-xs font-semibold cg-text-muted">
                Binary Classification Threshold: ≥ 45.0% (Recall-Optimized)
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs sm:text-sm font-bold">
              <div className="rounded-xl p-3 bg-emerald-500/15 border border-emerald-500/40">
                <p>Low Risk</p>
                <p className="text-xs font-normal cg-text-muted mt-0.5">&lt; 35% Probability</p>
              </div>
              <div className="rounded-xl p-3 bg-amber-500/15 border border-amber-500/40">
                <p>Moderate Risk</p>
                <p className="text-xs font-normal cg-text-muted mt-0.5">35% – 65% Probability</p>
              </div>
              <div className="rounded-xl p-3 bg-rose-500/15 border border-rose-500/40">
                <p>High Risk</p>
                <p className="text-xs font-normal cg-text-muted mt-0.5">≥ 65% Probability</p>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Highlights: Pentagon Vision & Multilingual Voice */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="cg-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider cg-text-muted">
                Offline Computer Vision
              </span>
              <h3 className="text-xl font-bold">Q11 Pentagon Geometry Scoring</h3>
              <p className="text-sm cg-text-muted leading-relaxed">
                Patients draw directly on the touch canvas in Patient Mode, or clinicians capture a
                paper drawing via camera in Examiner Mode. Vertex and overlap analysis runs locally.
              </p>
            </div>
            <div className="cg-subtle rounded-2xl p-4">
              <PentagonVisionVector />
            </div>
          </div>

          <div className="cg-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider cg-text-muted">
                Inclusive Accessibility
              </span>
              <h3 className="text-xl font-bold">6 Indian Languages &amp; Senior Read-Aloud</h3>
              <p className="text-sm cg-text-muted leading-relaxed">
                Full offline translations for English, Hindi, Marathi, Tamil, Telugu, and Bengali —
                paired with regional SpeechSynthesis, A/A+/A++ scaling, and WCAG AAA High Contrast.
              </p>
            </div>
            <div className="cg-subtle rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <VoiceWaveVector />
              <div className="flex flex-wrap gap-1.5 text-xs font-bold">
                {['EN', 'हिन्दी', 'मराठी', 'தமிழ்', 'తెలుగు', 'বাংলা'].map((l) => (
                  <span key={l} className="cg-card px-2.5 py-1 rounded-lg">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="space-y-5">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider cg-text-muted">
              Field Perspectives
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              Designed Around Real Clinical &amp; Caregiver Workflows
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="cg-card rounded-2xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-amber-400 text-sm tracking-wide" aria-label="5 out of 5 stars">
                      ★★★★★
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full cg-subtle">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-sm cg-text-muted leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="pt-3 border-t border-current/10">
                  <p className="text-sm font-bold">{item.name}</p>
                  <p className="text-xs cg-text-muted">{item.role}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </section>

        {/* Pitch-Ready Bottom CTA */}
        <section className="cg-card rounded-3xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Experience CogniGuard Live
            </h2>
            <p className="text-sm sm:text-base cg-text-muted leading-relaxed">
              Launch the interactive screening application at <code>/app</code>. When installed as a
              PWA on Android Chrome or desktop, CogniGuard opens directly to <code>/app</code> and
              works completely offline.
            </p>
          </div>
          <button
            type="button"
            onClick={onLaunchApp}
            className="cg-btn-primary min-h-[56px] px-8 py-3.5 rounded-2xl text-base font-bold shrink-0"
          >
            Open Application 
          </button>
        </section>

        <footer className="text-center text-xs cg-text-muted pb-6">
          Non-Diagnostic Screening Aid · All computation &amp; storage stay strictly on your device.
        </footer>
      </main>

      {enlargedFigure && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 cursor-pointer"
          onClick={() => setEnlargedFigure(null)}
          role="dialog"
          aria-modal="true"
          aria-label={enlargedFigure.title}
        >
          <div
            className="cg-card rounded-2xl p-4 sm:p-6 max-w-4xl w-full space-y-4 cursor-default shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold">{enlargedFigure.title}</h3>
                <p className="text-xs sm:text-sm cg-text-muted">{enlargedFigure.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setEnlargedFigure(null)}
                aria-label="Close enlarged figure"
                className="cg-btn-secondary px-3 py-1.5 rounded-xl text-xs font-bold shrink-0"
              >
                Close ✕
              </button>
            </div>
            <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center justify-center max-h-[75vh] overflow-auto">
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
