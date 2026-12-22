import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { DetailsDraft } from '../mmse/details';
import { detailsValid, fieldError, fieldValid, sanitizeNumericInput } from '../mmse/details';
import { useAssessmentMode } from '../mmse/mode';
import { useI18n } from '../i18n';
import { useAccessibility } from '../mmse/accessibility';
import { SpeakButton } from './SpeakButton';
import {
  BooksIcon,
  BrainIcon,
  CalmIcon,
  CaneIcon,
  CheckCircleIcon,
  DnaIcon,
  DistressedIcon,
  GradCapIcon,
  HandshakeIcon,
  HomeHeartIcon,
  NeutralIcon,
  PuzzleIcon,
  RunIcon,
  SchoolIcon,
  SleepingIcon,
  SmileIcon,
  SofaIcon,
  SproutIcon,
  StarIcon,
  StethoscopeIcon,
  StrengthIcon,
  ThoughtIcon,
  WalkIcon,
  WorriedIcon,
} from './icons';

interface AssessmentWizardProps {
  formData: DetailsDraft;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onFieldSet: (name: keyof DetailsDraft, value: string | number) => void;
  onBack: () => void;
  onContinue: () => void;
  hasCompletedMmse?: boolean;
  onRestart: () => void;
}

type WizardStepId =
  | 'PatientName'
  | 'Age'
  | 'EducationLevel'
  | 'FamilyHistoryAlzheimers'
  | 'MemoryComplaints'
  | 'BehavioralProblems'
  | 'SleepQuality'
  | 'PhysicalActivity'
  | 'FunctionalAssessment'
  | 'ADL';

const WIZARD_STEPS: WizardStepId[] = [
  'PatientName',
  'Age',
  'EducationLevel',
  'FamilyHistoryAlzheimers',
  'MemoryComplaints',
  'BehavioralProblems',
  'SleepQuality',
  'PhysicalActivity',
  'FunctionalAssessment',
  'ADL',
];

const TOTAL_JOURNEY_STEPS = 12; // 10 wizard steps + MMSE + Results

interface ChoiceOption {
  value: string | number;
  icon: React.FC<{ className?: string }>;
  labelKey: string;
  descKey?: string;
}

export const AssessmentWizard: React.FC<AssessmentWizardProps> = ({
  formData,
  onFieldSet,
  onBack,
  onContinue,
  hasCompletedMmse = false,
  onRestart,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const mode = useAssessmentMode();
  const { t } = useI18n();
  const { autoRead, speak } = useAccessibility();

  const currentId = WIZARD_STEPS[stepIdx];
  const isExaminer = mode === 'examiner';
  const isBoth = mode === 'both';

  const getPromptForStep = (id: WizardStepId): string => {
    const keyMap: Record<WizardStepId, string> = {
      PatientName: 'patientName',
      Age: 'age',
      EducationLevel: 'education',
      FamilyHistoryAlzheimers: 'familyHistory',
      MemoryComplaints: 'memoryComplaints',
      BehavioralProblems: 'behavioralProblems',
      SleepQuality: 'sleepQuality',
      PhysicalActivity: 'physicalActivity',
      FunctionalAssessment: 'functionalAssessment',
      ADL: 'adl',
    };
    const subKey = isExaminer ? 'examinerPrompt' : 'patientPrompt';
    return t(`wizard.${keyMap[id]}.${subKey}`);
  };

  const promptText = getPromptForStep(currentId);

  useEffect(() => {
    if (autoRead) {
      speak(promptText);
    }
  }, [stepIdx, autoRead, promptText, speak]);

  const haptic = () => {
    navigator.vibrate?.(20);
  };

  const isCurrentValid = (): boolean => {
    if (currentId === 'PatientName') return true; // optional
    return fieldValid(currentId, formData);
  };

  const goNext = () => {
    haptic();
    if (stepIdx < WIZARD_STEPS.length - 1) {
      setDirection(1);
      setStepIdx((s) => s + 1);
    } else if (detailsValid(formData)) {
      onContinue();
    }
  };

  const goPrev = () => {
    haptic();
    if (stepIdx > 0) {
      setDirection(-1);
      setStepIdx((s) => s - 1);
    } else {
      onBack();
    }
  };

  const selectChoice = (name: keyof DetailsDraft, value: string | number, autoAdvance = true) => {
    haptic();
    onFieldSet(name, value);
    if (autoAdvance && stepIdx < WIZARD_STEPS.length - 1) {
      window.setTimeout(() => {
        setDirection(1);
        setStepIdx((s) => Math.min(s + 1, WIZARD_STEPS.length - 1));
      }, 180);
    }
  };

  const progressPct = ((stepIdx + 1) / TOTAL_JOURNEY_STEPS) * 100;
  const remainingSteps = TOTAL_JOURNEY_STEPS - (stepIdx + 1);
  const minsLeft = Math.max(1, Math.ceil(remainingSteps * 0.25));

  const renderChoiceCards = (
    field: keyof DetailsDraft,
    options: ChoiceOption[],
    cols = 'grid-cols-1 sm:grid-cols-2'
  ) => {
    const currentVal = formData[field];
    return (
      <div className={`grid ${cols} gap-3`}>
        {options.map((opt) => {
          const active = String(currentVal) === String(opt.value) && currentVal !== '';
          return (
            <motion.button
              key={String(opt.value)}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => selectChoice(field, opt.value, mode === 'patient')}
              className={`min-h-[58px] w-full text-left rounded-2xl p-4 flex items-center gap-3.5 ${
                active ? 'cg-option-active' : 'cg-option'
              }`}
            >
              <span
                className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${
                  active ? 'cg-btn-primary' : 'cg-subtle'
                }`}
                aria-hidden="true"
              >
                <opt.icon className="w-6 h-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-base font-bold leading-snug">
                  {t(opt.labelKey)}
                </p>
                {opt.descKey && (
                  <p className="text-xs sm:text-sm cg-text-muted mt-0.5">
                    {t(opt.descKey)}
                  </p>
                )}
              </div>
              <span
                className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  active ? 'border-current' : 'border-gray-400'
                }`}
              >
                {active && <span className="w-2.5 h-2.5 rounded-full bg-current" />}
              </span>
            </motion.button>
          );
        })}
      </div>
    );
  };

  const renderExactNumericOverride = (
    field: keyof DetailsDraft,
    min: number,
    max: number,
    step = 0.1
  ) => {
    if (!isExaminer && !isBoth) return null;
    const val = formData[field] ?? '';
    return (
      <div className="mt-4 rounded-2xl cg-subtle p-3.5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-extrabold uppercase tracking-wider cg-text-muted">
          {t('wizard.exactValue')} ({min}–{max})
        </span>
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={String(val)}
          onChange={(e) => onFieldSet(field, sanitizeNumericInput(e.target.value, true))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && isCurrentValid()) {
              e.preventDefault();
              goNext();
            }
          }}
          className="cg-input w-28 px-3 py-2 rounded-xl text-sm font-extrabold text-center"
        />
      </div>
    );
  };

  const renderStepContent = () => {
    switch (currentId) {
      case 'PatientName':
        return (
          <div className="space-y-4">
            <input
              type="text"
              value={formData.PatientName ?? ''}
              onChange={(e) => onFieldSet('PatientName', e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  goNext();
                }
              }}
              placeholder={t('wizard.patientName.placeholder')}
              className="cg-input w-full min-h-[60px] px-4 py-3 rounded-2xl text-lg font-bold"
            />
            <p className="text-sm cg-text-muted font-semibold">{t('wizard.patientName.hint')}</p>
          </div>
        );

      case 'Age': {
        const ageNum = Number(formData.Age) || 65;
        const ageErr = fieldError('Age', formData);
        const presets = [55, 60, 65, 70, 75, 80, 85];
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  haptic();
                  onFieldSet('Age', String(Math.max(50, ageNum - 1)));
                }}
                className="cg-btn-secondary min-h-[60px] min-w-[60px] rounded-2xl text-2xl font-black"
                aria-label="Decrease age"
              >
                −
              </button>
              <input
                type="text"
                inputMode="numeric"
                value={formData.Age}
                onChange={(e) => onFieldSet('Age', sanitizeNumericInput(e.target.value, false))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && isCurrentValid()) {
                    e.preventDefault();
                    goNext();
                  }
                }}
                placeholder={t('wizard.age.placeholder')}
                className="cg-input flex-1 min-h-[60px] px-4 py-3 rounded-2xl text-2xl font-black text-center"
              />
              <button
                type="button"
                onClick={() => {
                  haptic();
                  onFieldSet('Age', String(Math.min(100, ageNum + 1)));
                }}
                className="cg-btn-secondary min-h-[60px] min-w-[60px] rounded-2xl text-2xl font-black"
                aria-label="Increase age"
              >
                +
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    haptic();
                    onFieldSet('Age', String(p));
                  }}
                  className={`min-h-[48px] px-4 rounded-2xl text-base font-extrabold transition-all ${
                    formData.Age === String(p) ? 'cg-option-active' : 'cg-option'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <p className="text-sm cg-text-muted font-semibold">{t('wizard.age.hint')}</p>
            {ageErr && <p className="text-sm text-rose-500 font-bold">{ageErr}</p>}
          </div>
        );
      }

      case 'EducationLevel':
        return renderChoiceCards('EducationLevel', [
          { value: 0, icon: SproutIcon, labelKey: 'wizard.education.none' },
          { value: 1, icon: SchoolIcon, labelKey: 'wizard.education.highSchool' },
          { value: 2, icon: GradCapIcon, labelKey: 'wizard.education.bachelors' },
          { value: 3, icon: BooksIcon, labelKey: 'wizard.education.higher' },
        ]);

      case 'FamilyHistoryAlzheimers':
        return renderChoiceCards('FamilyHistoryAlzheimers', [
          {
            value: 0,
            icon: CheckCircleIcon,
            labelKey: 'wizard.familyHistory.no',
            descKey: 'wizard.familyHistory.noDesc',
          },
          {
            value: 1,
            icon: DnaIcon,
            labelKey: 'wizard.familyHistory.yes',
            descKey: 'wizard.familyHistory.yesDesc',
          },
        ]);

      case 'MemoryComplaints':
        return renderChoiceCards('MemoryComplaints', [
          {
            value: 0,
            icon: BrainIcon,
            labelKey: 'wizard.memoryComplaints.no',
            descKey: 'wizard.memoryComplaints.noDesc',
          },
          {
            value: 1,
            icon: ThoughtIcon,
            labelKey: 'wizard.memoryComplaints.yes',
            descKey: 'wizard.memoryComplaints.yesDesc',
          },
        ]);

      case 'BehavioralProblems':
        return renderChoiceCards('BehavioralProblems', [
          {
            value: 0,
            icon: CalmIcon,
            labelKey: 'wizard.behavioralProblems.no',
            descKey: 'wizard.behavioralProblems.noDesc',
          },
          {
            value: 1,
            icon: WorriedIcon,
            labelKey: 'wizard.behavioralProblems.yes',
            descKey: 'wizard.behavioralProblems.yesDesc',
          },
        ]);

      case 'SleepQuality':
        return (
          <>
            {renderChoiceCards('SleepQuality', [
              {
                value: '4.5',
                icon: DistressedIcon,
                labelKey: 'wizard.sleepQuality.poor',
                descKey: 'wizard.sleepQuality.poorDesc',
              },
              {
                value: '6.0',
                icon: NeutralIcon,
                labelKey: 'wizard.sleepQuality.fair',
                descKey: 'wizard.sleepQuality.fairDesc',
              },
              {
                value: '7.8',
                icon: SmileIcon,
                labelKey: 'wizard.sleepQuality.good',
                descKey: 'wizard.sleepQuality.goodDesc',
              },
              {
                value: '9.2',
                icon: SleepingIcon,
                labelKey: 'wizard.sleepQuality.excellent',
                descKey: 'wizard.sleepQuality.excellentDesc',
              },
            ])}
            {renderExactNumericOverride('SleepQuality', 4, 10)}
          </>
        );

      case 'PhysicalActivity':
        return (
          <>
            {renderChoiceCards('PhysicalActivity', [
              {
                value: '0.5',
                icon: SofaIcon,
                labelKey: 'wizard.physicalActivity.sedentary',
                descKey: 'wizard.physicalActivity.sedentaryDesc',
              },
              {
                value: '2.5',
                icon: WalkIcon,
                labelKey: 'wizard.physicalActivity.light',
                descKey: 'wizard.physicalActivity.lightDesc',
              },
              {
                value: '5.5',
                icon: RunIcon,
                labelKey: 'wizard.physicalActivity.moderate',
                descKey: 'wizard.physicalActivity.moderateDesc',
              },
              {
                value: '8.5',
                icon: StrengthIcon,
                labelKey: 'wizard.physicalActivity.active',
                descKey: 'wizard.physicalActivity.activeDesc',
              },
            ])}
            {renderExactNumericOverride('PhysicalActivity', 0, 10)}
          </>
        );

      case 'FunctionalAssessment':
        return (
          <>
            {renderChoiceCards(
              'FunctionalAssessment',
              [
                {
                  value: '2.5',
                  icon: HandshakeIcon,
                  labelKey: 'wizard.functionalAssessment.needsHelp',
                  descKey: 'wizard.functionalAssessment.needsHelpDesc',
                },
                {
                  value: '5.5',
                  icon: PuzzleIcon,
                  labelKey: 'wizard.functionalAssessment.someHelp',
                  descKey: 'wizard.functionalAssessment.someHelpDesc',
                },
                {
                  value: '9.0',
                  icon: StarIcon,
                  labelKey: 'wizard.functionalAssessment.independent',
                  descKey: 'wizard.functionalAssessment.independentDesc',
                },
              ],
              'grid-cols-1'
            )}
            {renderExactNumericOverride('FunctionalAssessment', 0, 10)}
          </>
        );

      case 'ADL':
        return (
          <>
            {renderChoiceCards(
              'ADL',
              [
                {
                  value: '2.5',
                  icon: StethoscopeIcon,
                  labelKey: 'wizard.adl.dependent',
                  descKey: 'wizard.adl.dependentDesc',
                },
                {
                  value: '5.5',
                  icon: CaneIcon,
                  labelKey: 'wizard.adl.partial',
                  descKey: 'wizard.adl.partialDesc',
                },
                {
                  value: '9.0',
                  icon: HomeHeartIcon,
                  labelKey: 'wizard.adl.independent',
                  descKey: 'wizard.adl.independentDesc',
                },
              ],
              'grid-cols-1'
            )}
            {renderExactNumericOverride('ADL', 0, 10)}
          </>
        );
    }
  };

  const canProceed = isCurrentValid();
  const isLastStep = stepIdx === WIZARD_STEPS.length - 1;
  const allValid = detailsValid(formData);

  return (
    <div className="cg-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 space-y-6">
      {/* Persistent Top Progress Bar & Segmented Step Timeline */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold">
          <span>
            {t('wizard.stepOf', { current: stepIdx + 1, total: TOTAL_JOURNEY_STEPS })} ·{' '}
            <span className="cg-text-muted font-medium">{t('wizard.minLeft', { mins: minsLeft })}</span>
          </span>
          <button
            type="button"
            onClick={onRestart}
            className="cg-btn-danger px-3 py-1 rounded-xl text-xs font-bold"
          >
            {t('app.restart')}
          </button>
        </div>

        {/* Continuous Progress Bar */}
        <div className="w-full h-3.5 rounded-full cg-subtle overflow-hidden p-0.5">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: 'var(--success)' }}
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          />
        </div>

        {/* Segmented Step Timeline */}
        <div className="flex items-center gap-1.5" aria-label="Step timeline">
          {WIZARD_STEPS.map((id, i) => {
            const done = i < stepIdx || (id !== 'PatientName' && fieldValid(id, formData));
            const active = i === stepIdx;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  haptic();
                  setDirection(i > stepIdx ? 1 : -1);
                  setStepIdx(i);
                }}
                aria-label={`Step ${i + 1}`}
                style={{
                  backgroundColor: active
                    ? 'var(--accent)'
                    : done
                    ? 'var(--success)'
                    : 'var(--border-subtle)',
                }}
                className="h-2 flex-1 rounded-full transition-all"
              />
            );
          })}
        </div>
      </div>

      {/* Animated Question Card */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentId}
          custom={direction}
          initial={{ opacity: 0, x: direction * 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * 32 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-bold leading-snug flex-1">
              {promptText}
            </h2>
            <SpeakButton text={promptText} className="shrink-0" />
          </div>

          {renderStepContent()}
        </motion.div>
      </AnimatePresence>

      {/* Examiner + Patient Docked Bar */}
      {isBoth && (
        <div className="cg-subtle rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider">
            {t('mmse.examinerBarTitle')}
          </span>
          <span>
            {currentId}:{' '}
            <strong>
              {formData[currentId] === '' || formData[currentId] === undefined
                ? '—'
                : String(formData[currentId])}
            </strong>
          </span>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="pt-4 border-t border-current/10 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={goPrev}
          className="cg-btn-secondary min-h-[56px] px-5 rounded-2xl text-base font-bold"
        >
          {t('app.back')}
        </button>

        <div className="flex items-center gap-2.5 flex-1 justify-end">
          {currentId === 'PatientName' && (
            <button
              type="button"
              onClick={goNext}
              className="cg-btn-secondary min-h-[56px] px-5 rounded-2xl text-base font-bold"
            >
              {t('app.skip')}
            </button>
          )}
          {canProceed && (!isLastStep || allValid) && (
            <button
              type="button"
              onClick={goNext}
              className="cg-btn-primary min-h-[56px] px-7 rounded-2xl text-base font-bold"
            >
              {isLastStep
                ? hasCompletedMmse
                  ? t('wizard.saveAndReturn')
                  : t('wizard.continueToMmse')
                : t('app.next')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
