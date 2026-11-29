import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { PredictionResponse } from './api';
import { predictAlzheimers } from './api';
import {
  Layout,
  FormPanel,
  AnalyzeButton,
  ResultCard,
  ErrorMessage,
  EmptyState,
  AssessmentWizard,
  AssessmentModePicker,
  MMSEAssessment,
  HistoryPanel,
  AccessibilityBar,
  BottomNav,
  SidebarNav,
  Dashboard,
  GuideView,
  ExportView,
  LandingPage,
  type NavTab,
} from './components';
import { useI18n } from './i18n';
import { AssessmentModeContext } from './mmse/mode';
import type { AssessmentMode } from './mmse/mode';
import { DEFAULT_ASSESSMENT_MODE } from './mmse/mode';
import { MMSE_SECTIONS } from './mmse/config';
import {
  DETAILS_FIELDS,
  EMPTY_DETAILS,
  detailsToPatientInput,
  detailsValid,
  formatDetailValue,
  sanitizeNumericInput,
  type DetailsDraft,
} from './mmse/details';
import type { MMSEState, MmsePhase } from './mmse/state';
import {
  clearSession,
  loadSession,
  saveSession,
  SESSION_VERSION,
  type AppPhase,
  type MmseSessionPart,
} from './mmse/session';
import {
  clearHistory,
  deleteHistoryEntry,
  loadHistory,
  saveHistoryEntry,
  type AssessmentHistoryEntry,
} from './mmse/history';

const SUMMARY_STEP = MMSE_SECTIONS.length + 1;
const THEME_KEY = 'cogniguard_theme_v1';

type ThemeMode = 'dark' | 'light';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore
  }
  return 'dark';
}

function isAppRoute(pathname: string): boolean {
  return pathname === '/app' || pathname.startsWith('/app/');
}

function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [mode, setMode] = useState<AssessmentMode>(DEFAULT_ASSESSMENT_MODE);
  const [details, setDetails] = useState<DetailsDraft>(EMPTY_DETAILS);
  const [phase, setPhase] = useState<AppPhase>('mode');
  const [mmseScore, setMmseScore] = useState<number | null>(null);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mmse, setMmse] = useState<MmseSessionPart | null>(null);
  const [restored, setRestored] = useState(false);

  const [history, setHistory] = useState<AssessmentHistoryEntry[]>(() => loadHistory());
  const [showHistory, setShowHistory] = useState(false);
  const [activeTab, setActiveTab] = useState<NavTab>('assess');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { t } = useI18n();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: '/' | '/app') => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const session = loadSession();
    if (session) {
      setMode(session.mode);
      setDetails(session.details);
      setPhase(session.appPhase);
      setMmseScore(session.mmseScore);
      setResult(session.result);
      setMmse(session.mmse);
    }
    setRestored(true);
  }, []);

  const isEmptySession =
    phase === 'mode' &&
    mode === DEFAULT_ASSESSMENT_MODE &&
    Object.values(details).every((v) => v === '') &&
    mmse === null &&
    mmseScore === null &&
    result === null;

  useEffect(() => {
    if (!restored || isEmptySession) return;
    const timer = window.setTimeout(() => {
      saveSession({
        version: SESSION_VERSION,
        mode,
        details,
        appPhase: phase,
        mmse,
        mmseScore,
        result,
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [restored, isEmptySession, mode, details, phase, mmse, mmseScore, result]);

  const handleDetailsChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'PatientName') {
      setDetails((prev) => ({ ...prev, PatientName: value }));
      return;
    }
    const fieldCfg = DETAILS_FIELDS.find((f) => f.name === name);
    if (!fieldCfg) return;

    if (fieldCfg.type === 'number') {
      const next =
        e.target instanceof HTMLInputElement
          ? sanitizeNumericInput(value, Boolean(fieldCfg.allowDecimal))
          : value;
      setDetails((prev) => ({ ...prev, [name]: next }));
    } else {
      setDetails((prev) => ({
        ...prev,
        [name]: value === '' ? '' : Number(value),
      }));
    }
  };

  const handleFieldSet = useCallback((name: keyof DetailsDraft, value: string | number) => {
    setDetails((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleMmseComplete = (score: number) => {
    setMmseScore(score);
    setPhase('form');
  };

  const handleMmseStateChange = useCallback(
    (step: number, nextPhase: MmsePhase, state: MMSEState) => {
      setMmse({ step, phase: nextPhase, state });
    },
    []
  );

  const handleRetake = () => {
    setMmse(null);
    setMmseScore(null);
    setResult(null);
    setPhase('mmse');
    saveSession({
      version: SESSION_VERSION,
      mode,
      details,
      appPhase: 'mmse',
      mmse: null,
      mmseScore: null,
      result: null,
    });
  };

  const handleHandoffToExaminer = () => {
    setMode('examiner');
    saveSession({
      version: SESSION_VERSION,
      mode: 'examiner',
      details,
      appPhase: phase,
      mmse,
      mmseScore,
      result,
    });
  };

  const handleRestartAssessment = () => {
    clearSession();
    setMode(DEFAULT_ASSESSMENT_MODE);
    setDetails(EMPTY_DETAILS);
    setMmse(null);
    setPhase('mode');
    setMmseScore(null);
    setResult(null);
    setError(null);
  };

  const handleBackToSummary = () => {
    setMmse((prev) => (prev ? { ...prev, step: SUMMARY_STEP } : prev));
    setPhase('mmse');
  };

  const handleAnalyze = async () => {
    if (mmseScore === null) {
      setError('Complete the MMSE assessment before analyzing.');
      return;
    }
    if (!detailsValid(details)) {
      setError('Please complete all clinical assessment details correctly.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = detailsToPatientInput(details, mmseScore);
      const prediction = await predictAlzheimers(payload);
      setResult(prediction);
      const updated = saveHistoryEntry(
        mmseScore,
        payload,
        prediction,
        details,
        mmse?.state ?? null
      );
      setHistory(updated);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Offline inference failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    void handleAnalyze();
  };

  const detailsValidState = detailsValid(details);

  if (!isAppRoute(pathname)) {
    return (
      <LandingPage
        onLaunchApp={() => navigate('/app')}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  const topActions = (
    <>
      <AccessibilityBar />
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        className="cg-btn-secondary inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold"
      >
        {theme === 'dark' ? (
          <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        ) : (
          <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        )}
        <span className="hidden sm:inline">{theme === 'dark' ? t('app.themeLight') : t('app.themeDark')}</span>
      </button>
    </>
  );

  return (
    <AssessmentModeContext.Provider value={mode}>
      <Layout
        compactHero={phase === 'form'}
        topActions={topActions}
        sidebarExpanded={sidebarOpen}
        onLogoClick={() => navigate('/')}
        sidebar={
          <SidebarNav
            active={activeTab}
            onSelect={setActiveTab}
            onHome={() => navigate('/')}
            collapsed={!sidebarOpen}
            onToggleCollapse={() => setSidebarOpen((v) => !v)}
            historyCount={history.length}
            onOpenHistory={() => setShowHistory(true)}
          />
        }
      >

        <HistoryPanel
          open={showHistory}
          entries={history}
          onDelete={(id) => setHistory(deleteHistoryEntry(id))}
          onClear={() => {
            clearHistory();
            setHistory([]);
          }}
          onClose={() => setShowHistory(false)}
        />

        <AnimatePresence>
          {error && (
            <ErrorMessage
              message={error}
              onDismiss={() => setError(null)}
            />
          )}
        </AnimatePresence>

        {activeTab === 'dashboard' ? (
          <Dashboard
            entries={history}
            onDelete={(id) => setHistory(deleteHistoryEntry(id))}
            onStartAssess={() => setActiveTab('assess')}
          />
        ) : activeTab === 'guide' ? (
          <GuideView />
        ) : activeTab === 'export' ? (
          <ExportView
            entries={history}
            onRestored={(next) => setHistory(next)}
          />
        ) : phase === 'mode' || phase === 'details' || phase === 'mmse' ? (
          phase === 'mmse' ? (
            <div className="flex justify-center mt-4 lg:-mx-[max(0px,calc(50vw-600px))] lg:px-4">
              <div className="w-full">
                <MMSEAssessment
                  onComplete={handleMmseComplete}
                  initialStep={mmse?.step}
                  initialPhase={mmse?.phase}
                  initialState={mmse?.state}
                  onSessionStateChange={handleMmseStateChange}
                  onHandoffToExaminer={handleHandoffToExaminer}
                  onRetake={handleRetake}
                  onRestartAssessment={handleRestartAssessment}
                  onExitToDetails={() => setPhase('details')}
                />
              </div>
            </div>
          ) : (
            <div className="w-full flex justify-center mt-2 sm:mt-4 px-0 sm:px-4">
              <div className="w-full max-w-[860px]">
                {phase === 'mode' ? (
                  <AssessmentModePicker
                    selected={mode}
                    onSelect={setMode}
                    onContinue={() => setPhase('details')}
                  />
                ) : (
                  <AssessmentWizard
                    formData={details}
                    onChange={handleDetailsChange}
                    onFieldSet={handleFieldSet}
                    onBack={() => setPhase(mmseScore !== null ? 'form' : 'mode')}
                    onContinue={() => setPhase(mmseScore !== null ? 'form' : 'mmse')}
                    hasCompletedMmse={mmseScore !== null}
                    onRestart={handleRestartAssessment}
                  />
                )}
              </div>
            </div>
          )
        ) : (
          <div className="flex justify-center mt-4 lg:-mt-8 lg:-mx-[max(0px,calc(50vw-600px))] lg:px-10">
            <div className="w-full max-w-[1400px] grid grid-cols-1 xl:grid-cols-[minmax(460px,520px)_minmax(0,1fr)] gap-6 xl:gap-12 items-start">
              <div className="w-full min-w-0">
                <FormPanel onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleBackToSummary}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-200"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={handleRetake}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-all duration-200"
                    >
                      Re-take MMSE
                    </button>
                    <button
                      type="button"
                      onClick={handleRestartAssessment}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border border-rose-500/25 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 hover:border-rose-400/40 hover:text-rose-200 transition-all duration-200"
                    >
                      Restart Assessment
                    </button>
                    <button
                      type="button"
                      onClick={handleRestartAssessment}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-emerald-400/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-all duration-200"
                    >
                      + New Patient
                    </button>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 mb-7 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-[0.08em]">
                        MMSE Score (Auto-Populated)
                      </p>
                      <p className="text-lg font-semibold text-white mt-0.5">
                        {mmseScore} / 30
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 mb-7">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-[0.08em]">
                        Clinical &amp; Demographic Features
                      </p>
                      <button
                        type="button"
                        onClick={() => setPhase('details')}
                        className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {details.PatientName?.trim() && (
                        <div className="flex items-center justify-between gap-3 md:col-span-2 pb-1 border-b border-white/10">
                          <span className="text-xs text-gray-400">Patient&apos;s Name</span>
                          <span className="text-xs font-semibold text-white">
                            {details.PatientName.trim()}
                          </span>
                        </div>
                      )}
                      {DETAILS_FIELDS.map((f) => (
                        <div key={f.name} className="flex items-center justify-between gap-3">
                          <span className="text-xs text-gray-400">{f.label}</span>
                          <span className="text-xs font-semibold text-white">
                            {formatDetailValue(f.name, details)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 border-t border-white/10">
                    <AnalyzeButton
                      onClick={handleAnalyze}
                      loading={loading}
                      disabled={!detailsValidState}
                    />
                  </div>
                </FormPanel>
              </div>

              <div className="w-full min-w-0 xl:sticky xl:top-10 xl:h-fit">
                {loading ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative bg-black/40 backdrop-blur-2xl rounded-[2rem] shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/10 p-12 min-h-[600px] flex items-center justify-center"
                  >
                    <div className="inline-block w-16 h-16 border-4 border-white/20 border-t-blue-400 rounded-full animate-spin" />
                  </motion.div>
                ) : result ? (
                  <ResultCard
                    result={result}
                    details={details}
                    mmseScore={mmseScore ?? 0}
                    mmseState={mmse?.state ?? null}
                  />
                ) : (
                  <EmptyState onAnalyze={handleAnalyze} loading={loading} />
                )}
              </div>
            </div>
          </div>
        )}
      </Layout>
      <BottomNav
        active={activeTab}
        onSelect={setActiveTab}
        historyCount={history.length}
        onOpenHistory={() => setShowHistory(true)}
      />
    </AssessmentModeContext.Provider>
  );
}

export default App;
