import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ItemState, MMSEState, MmsePhase, TimeKey } from '../../mmse/state';
import { computeScores } from '../../mmse/state';
import { sectionResponseCounts } from '../../mmse/batch';
import { useI18n } from '../../i18n';
import { useAccessibility } from '../../mmse/accessibility';
import { SpeakButton } from '../SpeakButton';
import { CheckIcon } from '../icons';
import {
  ATTENTION_TASKS,
  COPYING_REFERENCE_IMAGE,
  LOCATION_FIELDS,
  ORIENTATION_TIME_ITEMS,
  PLACE_ITEMS,
  READING_INSTRUCTION,
  REGISTRATION_OBJECTS,
  REPETITION_PHRASE,
  SERIAL_7_EXPECTED,
  SPELL_WORLD_EXPECTED,
  THREE_STEP_COMMAND_TEXT,
  WRITING_PROMPT,
} from '../../mmse/config';
import { getNamingObject, NAMING_OBJECTS } from '../../mmse/namingLibrary';
import { useAssessmentMode } from '../../mmse/mode';
import {
  AIResultPanel,
  AIScoredResponse,
  ExaminerInstructions,
  ExaminerScoring,
  MicButton,
  PatientResponse,
  SectionShell,
  SubStepNavigationContext,
  inputClass,
  questionTextClass,
  useSpeechRecognition,
} from './primitives';
import { Q11CanvasAssessment } from './Q11CanvasAssessment';
import { SingleQuestionPager } from './SingleQuestionPager';

export interface SectionProps {
  state: MMSEState;
  update: (updater: (draft: MMSEState) => void) => void;
  phase: MmsePhase;
  /** Re-run the batch assessment for still-unscored items. */
  onRetry: () => void;
  /** Hand the assessment over to the examiner (preserves all data). */
  onHandoffToExaminer?: () => void;
}

function getQuickChipsForTimeKey(key: TimeKey): { label: string; value: string }[] {
  const nowYear = new Date().getFullYear();
  switch (key) {
    case 'year':
      return [nowYear - 2, nowYear - 1, nowYear, nowYear + 1].map((y) => ({
        label: String(y),
        value: String(y),
      }));
    case 'season':
      return [
        { label: 'Spring', value: 'Spring' },
        { label: 'Summer', value: 'Summer' },
        { label: 'Monsoon', value: 'Monsoon' },
        { label: 'Autumn', value: 'Fall' },
        { label: 'Winter', value: 'Winter' },
      ];
    case 'day':
      return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(
        (d) => ({ label: d, value: d })
      );
    case 'month':
      return [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December',
      ].map((m) => ({ label: m, value: m }));
    case 'date':
    default:
      return [];
  }
}

export const OrientationTimeSection: React.FC<SectionProps> = ({ state, update, phase, onRetry }) => {
  const counts = sectionResponseCounts(state);
  const [subStep, setSubStep] = useState(0);
  const { lang, t } = useI18n();
  const { autoRead, speak } = useAccessibility();

  const currentItem = ORIENTATION_TIME_ITEMS[subStep];
  const itemState = state.orientationTime.items[currentItem.key];
  const promptText = t(`mmse.timeQuestions.${currentItem.key}`);
  const chips = getQuickChipsForTimeKey(currentItem.key);
  const requiresManualInput = chips.length === 0 || phase !== 'collect';

  useEffect(() => {
    if (autoRead && phase === 'collect') {
      speak(promptText);
    }
  }, [subStep, lang, autoRead, phase, promptText, speak]);

  const setResponse = (val: string, autoAdvance = false) => {
    navigator.vibrate?.(20);
    update((draft) => {
      draft.orientationTime.items[currentItem.key].response = val;
    });
    if (autoAdvance && subStep < ORIENTATION_TIME_ITEMS.length - 1) {
      window.setTimeout(() => setSubStep((s) => Math.min(s + 1, ORIENTATION_TIME_ITEMS.length - 1)), 180);
    }
  };

  return (
    <SectionShell
      title={t('mmse.sections.orientationTime')}
      score={computeScores(state).orientationTime}
      maxScore={5}
      phase={phase}
      responseCount={counts.orientationTime.done}
      kind="ai"
      instructions={
        <ExaminerInstructions>
          Ask the patient the five questions below one at a time and record their
          actual responses. Responses are collected first; when all sections are
          complete, one &ldquo;Assess MMSE with AI&rdquo; action scores everything in a
          single batch. This is AI-assisted cognitive assessment, not a diagnosis.
        </ExaminerInstructions>
      }
    >
      {/* Duolingo-style Sub-Timeline & Filled Tracker */}
      <div className="space-y-2 pb-1">
        <div className="flex items-center justify-between text-xs font-bold">
          <span>
            Question {subStep + 1} of {ORIENTATION_TIME_ITEMS.length}
          </span>
          <span className="cg-text-muted">
            Filled: {counts.orientationTime.done} / {ORIENTATION_TIME_ITEMS.length}
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-label="Orientation to time question timeline">
          {ORIENTATION_TIME_ITEMS.map((it, i) => {
            const filled = (state.orientationTime.items[it.key].response ?? '').trim() !== '';
            const active = i === subStep;
            return (
              <button
                key={it.key}
                type="button"
                onClick={() => {
                  navigator.vibrate?.(15);
                  setSubStep(i);
                }}
                aria-label={`Question ${i + 1}: ${it.label}`}
                style={{
                  backgroundColor: active
                    ? 'var(--accent)'
                    : filled
                    ? 'var(--success)'
                    : 'var(--border-subtle)',
                }}
                className="h-2 flex-1 rounded-full transition-all"
              />
            );
          })}
        </div>
      </div>

      {/* Single Question Card */}
      <SubStepNavigationContext.Provider
        value={{
          hasNextSubStep: subStep < ORIENTATION_TIME_ITEMS.length - 1,
          goToNextSubStep: () =>
            setSubStep((s) => Math.min(ORIENTATION_TIME_ITEMS.length - 1, s + 1)),
        }}
      >
        <AnimatePresence mode="wait">
        <motion.div
          key={currentItem.key}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.16 }}
          className="space-y-3"
        >
          {!requiresManualInput ? (
            <div className="cg-subtle rounded-2xl p-3.5 sm:p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className={questionTextClass}>{promptText}</p>
                <SpeakButton text={promptText} className="!min-h-[38px] !px-3 !py-1.5 !text-xs shrink-0" />
              </div>
              <div
                className={`grid gap-2 ${
                  currentItem.key === 'month'
                    ? 'grid-cols-3 sm:grid-cols-4'
                    : currentItem.key === 'day'
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-4'
                }`}
              >
                {chips.map((c) => {
                  const selected =
                    itemState.response.trim().toLowerCase() === c.value.toLowerCase();
                  return (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setResponse(c.value, true)}
                      className={`min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                        selected ? 'cg-option-active' : 'cg-option'
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <AIScoredResponse
              question={promptText}
              item={itemState}
              update={(patch) =>
                update((draft) => {
                  Object.assign(draft.orientationTime.items[currentItem.key], patch);
                })
              }
              phase={phase}
              onRetry={onRetry}
            />
          )}
        </motion.div>
      </AnimatePresence>
      </SubStepNavigationContext.Provider>

      {/* Sub-step Previous / Next Controls */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          disabled={subStep === 0}
          onClick={() => {
            navigator.vibrate?.(15);
            setSubStep((s) => Math.max(0, s - 1));
          }}
          className="cg-btn-secondary min-h-[42px] px-5 rounded-xl text-xs sm:text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <button
          type="button"
          disabled={subStep === ORIENTATION_TIME_ITEMS.length - 1}
          onClick={() => {
            navigator.vibrate?.(15);
            setSubStep((s) => Math.min(ORIENTATION_TIME_ITEMS.length - 1, s + 1));
          }}
          className="cg-btn-primary min-h-[42px] px-5 rounded-xl text-xs sm:text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </SectionShell>
  );
};

export const OrientationPlaceSection: React.FC<SectionProps> = ({
  state,
  update,
  phase,
  onRetry,
  onHandoffToExaminer,
}) => {
  const counts = sectionResponseCounts(state);
  const mode = useAssessmentMode();
  const examinerView = mode !== 'patient';
  const locationIncomplete = LOCATION_FIELDS.some(
    (field) => state.location[field.key].trim() === ''
  );
  const [editingLocation, setEditingLocation] = useState(() => locationIncomplete);
  const allResponded = PLACE_ITEMS.every(
    (it) => (state.orientationPlace.items[it.key].response ?? '').trim() !== ''
  );

  const showLocationSetup = examinerView && editingLocation;

  return (
    <SectionShell
      title="Orientation to Place"
      score={computeScores(state).orientationPlace}
      maxScore={5}
      phase={phase}
      responseCount={counts.orientationPlace.done}
      kind="ai"
      instructions={
        <ExaminerInstructions>
          Set the assessment location, then ask the patient the five questions
          below one at a time and record their actual responses. The reference
          answers are set by the examiner below and are used by the AI during the
          batch assessment — they are never shown to the patient.
        </ExaminerInstructions>
      }
    >
      {showLocationSetup ? (
        <div className="cg-subtle rounded-2xl p-4 sm:p-5 space-y-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.08em]">
              Assessment location{' '}
              <span className="normal-case tracking-normal cg-text-muted font-medium">
                — for the examiner, not the patient
              </span>
            </p>
            <p className="text-xs sm:text-sm cg-text-muted mt-1">
              Enter where this assessment is taking place. Once saved, you will ask the 5
              location questions one at a time.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LOCATION_FIELDS.map((field) => (
              <div key={field.key}>
                <p className="text-xs font-bold uppercase tracking-[0.08em] cg-text-muted mb-1">
                  {field.label}
                </p>
                <input
                  type="text"
                  value={state.location[field.key]}
                  onChange={(event) =>
                    update((draft) => {
                      draft.location[field.key] = event.target.value;
                    })
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !locationIncomplete) {
                      event.preventDefault();
                      setEditingLocation(false);
                    }
                  }}
                  placeholder={field.placeholder}
                  className={inputClass}
                />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {locationIncomplete ? (
              <p className="text-xs cg-text-muted">
                Fill all 5 fields to start the questions.
              </p>
            ) : (
              <span />
            )}
            {!locationIncomplete && (
              <button
                type="button"
                onClick={() => {
                  navigator.vibrate?.(20);
                  setEditingLocation(false);
                }}
                className="cg-btn-primary min-h-[44px] px-5 py-2 rounded-xl text-sm font-bold"
              >
                Save Location &amp; Start Questions
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {examinerView ? (
            <div className="cg-subtle rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="cg-text-muted">
                Location:{' '}
                <strong className="font-bold">
                  {state.location.town}, {state.location.state} ({state.location.building}, Floor{' '}
                  {state.location.floor})
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setEditingLocation(true)}
                className="cg-btn-secondary px-3 py-1 rounded-lg text-xs font-bold"
              >
                Edit Location
              </button>
            </div>
          ) : (
            <div className="cg-subtle rounded-xl border-l-4 border-l-amber-500 p-4">
              <p className="text-[13px] font-bold uppercase tracking-[0.08em]">
                {allResponded
                  ? 'Pending examiner verification'
                  : 'Examiner verification required to score'}
              </p>
              <p className="text-sm cg-text-muted mt-1.5 leading-relaxed">
                {allResponded
                  ? 'Your responses are recorded but not scored. This section is scored against the assessment location (state, county, town, building, floor) that only the examiner can set — an examiner can verify it later.'
                  : 'Enter all five responses to continue. Scoring needs the assessment location, which only the examiner can set.'}
              </p>
              {allResponded && onHandoffToExaminer && (
                <button
                  type="button"
                  onClick={onHandoffToExaminer}
                  className="cg-btn-secondary mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
                >
                  Hand off to examiner
                </button>
              )}
            </div>
          )}

          <SingleQuestionPager
            timelineLabel="Orientation to place question timeline"
            items={PLACE_ITEMS.map((item) => {
              const placeItem = state.orientationPlace.items[item.key];
              const configured = state.location[item.key].trim() !== '';
              return {
                key: item.key,
                label: item.label,
                filled: placeItem.response.trim() !== '',
                render: () => (
                  <AIScoredResponse
                    question={item.prompt}
                    disabledNotice={
                      configured || !examinerView
                        ? undefined
                        : 'Set this field in the assessment location above to enable AI assessment.'
                    }
                    item={placeItem}
                    update={(patch) =>
                      update((draft) => {
                        Object.assign(draft.orientationPlace.items[item.key], patch);
                      })
                    }
                    phase={phase}
                    onRetry={onRetry}
                  />
                ),
              };
            })}
          />
        </>
      )}
    </SectionShell>
  );
};

export const RegistrationSection: React.FC<SectionProps> = ({ state, update, phase, onRetry }) => {
  const counts = sectionResponseCounts(state);
  return (
    <SectionShell
      title="Registration"
      score={computeScores(state).registration}
      maxScore={3}
      phase={phase}
      responseCount={counts.registration.done}
      kind="ai"
      instructions={
        <ExaminerInstructions>
          Say: &ldquo;I am going to name three objects. After I say them, I want you
          to repeat them back to me.&rdquo; Name the three objects one second apart.
          Record the patient&apos;s repetition of each object. The same objects are
          used again in Delayed Recall.
          <ul className="mt-3 space-y-1">
            {REGISTRATION_OBJECTS.map((obj, index) => (
              <li key={obj} className="font-medium text-white">
                {index + 1}. {obj}
              </li>
            ))}
          </ul>
        </ExaminerInstructions>
      }
    >
      <SingleQuestionPager
        timelineLabel="Registration object timeline"
        items={REGISTRATION_OBJECTS.map((obj, index) => ({
          key: obj,
          label: `Object ${index + 1}`,
          filled: state.registration.items[index].response.trim() !== '',
          render: () => (
            <AIScoredResponse
              question={`Object ${index + 1}`}
              item={state.registration.items[index]}
              update={(patch) =>
                update((draft) => {
                  Object.assign(draft.registration.items[index], patch);
                })
              }
              phase={phase}
              onRetry={onRetry}
            />
          ),
        }))}
      />
    </SectionShell>
  );
};

const SpellWorldBlock: React.FC<SectionProps> = ({ state, update, phase, onRetry }) => {
  const fullResponse = state.attention.spellWorld.response;

  const patchLetter = (index: number, patch: Partial<ItemState>) =>
    update((draft) => {
      Object.assign(draft.attention.spellWorld.letters[index], patch);
    });

  const updateFullResponse = (value: string) => {
    if (value === fullResponse) return;
    const chars = value
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .split('')
      .slice(0, 5);
    update((draft) => {
      draft.attention.spellWorld.response = value;
      draft.attention.spellWorld.letters.forEach((letter, index) => {
        letter.response = chars[index] ?? '';
        letter.status = 'idle';
        letter.aiScore = null;
        letter.reviewRequired = false;
        letter.reviewed = false;
        letter.manual = null;
        letter.error = null;
      });
    });
  };

  const speechHook = useSpeechRecognition((transcript) => {
    updateFullResponse(transcript);
  });
  const { supported: speechSupported, listening, error: speechError, start, stop } = speechHook;

  const micButton = (
    <MicButton listening={listening} onToggle={() => (listening ? stop() : start())} />
  );

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 md:p-5 space-y-4">
      <div>
        <p className={questionTextClass}>Spell the word WORLD backwards</p>
        <p className="text-[13px] text-gray-500 mt-1">
          Record the full response. Each letter is scored in its position during the
          batch assessment.
        </p>
      </div>
      <div>
        <PatientResponse
          value={fullResponse}
          onChange={updateFullResponse}
          placeholder="Patient's full response"
          rightSlot={speechSupported ? micButton : undefined}
        />
        {!speechSupported && (
          <p className="text-[13px] text-gray-500 mt-1.5">
            Speech input not supported in this browser — type the response instead.
          </p>
        )}
        {listening && (
          <p className="text-[13px] text-blue-300/80 mt-1.5">Listening… ask the patient to speak now.</p>
        )}
        {speechError && <p className="text-[13px] text-rose-300/80 mt-1.5">{speechError}</p>}
      </div>
      {phase === 'collect' ? (
        fullResponse.trim() ? (
          <div className="pt-3 border-t border-white/10 flex items-center gap-2">
            <CheckIcon className="w-4 h-4 shrink-0 text-emerald-300" aria-hidden="true" />
            <p className="text-[13px] text-gray-400">Response recorded</p>
          </div>
        ) : null
      ) : (
        <div className="pt-4 border-t border-white/10 space-y-3">
          {SPELL_WORLD_EXPECTED.map((letter, index) => {
            const letterItem = state.attention.spellWorld.letters[index];
            return (
              <div key={index} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
                <div className="mb-2">
                  <p className={questionTextClass}>Letter {index + 1}</p>
                  <p className="text-[13px] text-gray-500">
                    Expected: {letter}
                    {letterItem.response ? ` · Recorded: ${letterItem.response}` : ''}
                  </p>
                </div>
                <AIResultPanel
                  item={letterItem}
                  update={(patch) => patchLetter(index, patch)}
                  onRetry={onRetry}
                  notAssessedHint="No AI result for this letter yet."
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const AttentionSection: React.FC<SectionProps> = ({ state, update, phase, onRetry }) => {
  const isSerial7 = state.attention.task === 'serial7';
  const counts = sectionResponseCounts(state);
  return (
    <SectionShell
      title="Attention & Calculation"
      score={computeScores(state).attention}
      maxScore={5}
      phase={phase}
      responseCount={counts.attention.done}
      kind="ai"
      instructions={
        <ExaminerInstructions>
          Administer one of the two tasks below and record the patient&apos;s
          responses. Expected answers stay hidden from the patient; they are only
          used by the AI during the batch assessment.
          {isSerial7 ? (
            <p className="mt-2 text-gray-400">
              Say: &ldquo;Now I would like you to subtract 7 from 100 and keep
              subtracting 7 until I tell you to stop.&rdquo; Expected responses:{' '}
              {SERIAL_7_EXPECTED.join(', ')}.
            </p>
          ) : (
            <p className="mt-2 text-gray-400">
              Say: &ldquo;Spell the word WORLD backwards.&rdquo; Record the full
              response; each letter is scored in its position. Expected letters:{' '}
              {SPELL_WORLD_EXPECTED.join(', ')}.
            </p>
          )}
        </ExaminerInstructions>
      }
    >
      <div className="flex flex-wrap gap-2">
        {ATTENTION_TASKS.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() =>
              update((draft) => {
                draft.attention.task = task.id;
              })
            }
            className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 ${
              state.attention.task === task.id
                ? 'bg-blue-500/20 border-blue-400/40 text-blue-300'
                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
            }`}
          >
            {task.label}
          </button>
        ))}
      </div>
      <div className="pt-1">
        {isSerial7 ? (
          <SingleQuestionPager
            timelineLabel="Serial 7s timeline"
            items={state.attention.serial7.map((item, index) => ({
              key: `serial7-${index}`,
              label: `Response ${index + 1}`,
              filled: item.response.trim() !== '',
              render: () => (
                <AIScoredResponse
                  question={`Response ${index + 1}`}
                  hint={
                    SERIAL_7_EXPECTED[index]
                      ? ``
                      : undefined
                  }
                  item={item}
                  update={(patch) =>
                    update((draft) => {
                      Object.assign(draft.attention.serial7[index], patch);
                    })
                  }
                  phase={phase}
                  onRetry={onRetry}
                />
              ),
            }))}
          />
        ) : (
          <SpellWorldBlock state={state} update={update} phase={phase} onRetry={onRetry} />
        )}
      </div>
    </SectionShell>
  );
};

export const DelayedRecallSection: React.FC<SectionProps> = ({ state, update, phase, onRetry }) => {
  const counts = sectionResponseCounts(state);
  return (
    <SectionShell
      title="Delayed Recall"
      score={computeScores(state).delayedRecall}
      maxScore={3}
      phase={phase}
      responseCount={counts.delayedRecall.done}
      kind="ai"
      instructions={
        <ExaminerInstructions>
          Ask: &ldquo;Earlier I told you the names of three things. Can you tell
          me what those were?&rdquo; Record the patient&apos;s recall of each object.
          Objects presented during Registration:
          <ul className="mt-3 space-y-1">
            {REGISTRATION_OBJECTS.map((obj, index) => (
              <li key={obj} className="font-medium text-white">
                {index + 1}. {obj}
              </li>
            ))}
          </ul>
        </ExaminerInstructions>
      }
    >
      <SingleQuestionPager
        timelineLabel="Delayed recall timeline"
        items={state.delayedRecall.items.map((item, index) => ({
          key: `recall-${index}`,
          label: `Response ${index + 1}`,
          filled: item.response.trim() !== '',
          render: () => (
            <AIScoredResponse
              question={`Response ${index + 1}`}
              item={item}
              update={(patch) =>
                update((draft) => {
                  Object.assign(draft.delayedRecall.items[index], patch);
                })
              }
              phase={phase}
              onRetry={onRetry}
            />
          ),
        }))}
      />
    </SectionShell>
  );
};

export const NamingSection: React.FC<SectionProps> = ({ state, update, phase, onRetry }) => {
  const counts = sectionResponseCounts(state);
  const mode = useAssessmentMode();
  const examinerView = mode !== 'patient';

  const slots = [
    { key: 'watch' as const, objectId: state.naming.watchObject },
    { key: 'pencil' as const, objectId: state.naming.pencilObject },
  ];

  return (
    <SectionShell
      title="Naming"
      score={computeScores(state).naming}
      maxScore={2}
      phase={phase}
      responseCount={counts.naming.done}
      kind="ai"
      instructions={
        <ExaminerInstructions>
          Two objects are selected for this assessment (one per slot). Show each
          object to the patient and ask: &ldquo;What is this?&rdquo; Record the patient&apos;s
          response. The AI accepts common synonyms. The patient answers verbally.
        </ExaminerInstructions>
      }
    >
      <SingleQuestionPager
        timelineLabel="Naming object timeline"
        items={slots.map((slot, idx) => {
          const object = getNamingObject(slot.objectId);
          const naming = state.naming[slot.key];
          return {
            key: slot.key,
            label: `Object ${idx + 1}`,
            filled: naming.response.trim() !== '',
            render: () => (
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 md:p-5 space-y-4">
                {examinerView && (
                  <div>
                    <p className="text-[13px] md:text-sm font-semibold uppercase tracking-[0.08em] text-gray-400 mb-2">
                      {slot.key === 'watch' ? 'Object 1' : 'Object 2'}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="text-[13px] text-gray-500">Object:</label>
                      <select
                        value={object.id}
                        onChange={(event) =>
                          update((draft) => {
                            draft.naming[slot.key === 'watch' ? 'watchObject' : 'pencilObject'] =
                              event.target.value;
                          })
                        }
                        className="px-3 py-1.5 rounded-lg text-sm bg-white/5 border border-white/10 text-gray-300 focus:ring-2 focus:ring-blue-400/30 focus:border-blue-400/50"
                      >
                        {NAMING_OBJECTS.map((obj) => (
                          <option key={obj.id} value={obj.id} className="bg-gray-900 text-white">
                            {obj.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 flex flex-col items-center gap-2.5">
                  <img
                    src={object.image}
                    alt="Object for the patient to name"
                    className="w-28 h-28 sm:w-32 sm:h-32 object-contain"
                  />
                  <p className={questionTextClass}>What is this?</p>
                  {examinerView && (
                    <p className="text-[13px] text-gray-500"></p>
                  )}
                </div>

                <AIScoredResponse
                  question="What is this?"
                  hint={examinerView ? `Expected answer: ${object.expected}` : undefined}
                  item={naming}
                  update={(patch) =>
                    update((draft) => {
                      Object.assign(draft.naming[slot.key], patch);
                    })
                  }
                  phase={phase}
                  onRetry={onRetry}
                />
              </div>
            ),
          };
        })}
      />
    </SectionShell>
  );
};

export const RepetitionSection: React.FC<SectionProps> = ({ state, update, phase, onRetry }) => {
  const counts = sectionResponseCounts(state);
  return (
    <SectionShell
      title="Repetition"
      score={computeScores(state).repetition}
      maxScore={1}
      phase={phase}
      responseCount={counts.repetition.done}
      kind="ai"
      instructions={
        <ExaminerInstructions>
          Say: &ldquo;I am going to say a phrase. Please repeat it exactly: No ifs,
          ands, or buts.&rdquo; Record the patient&apos;s actual response. The AI allows
          harmless case, punctuation, or minor wording differences; low-confidence
          results are flagged for review.
        </ExaminerInstructions>
      }
    >
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6 text-center">
        <p className="text-sm text-gray-400 mb-1">Phrase to repeat</p>
        <p className="text-lg italic text-white">&ldquo;{REPETITION_PHRASE}&rdquo;</p>
      </div>
      <AIScoredResponse
        question="Repeat the phrase for the patient, then record their response"
        item={state.repetition}
        update={(patch) =>
          update((draft) => {
            Object.assign(draft.repetition, patch);
          })
        }
        phase={phase}
        onRetry={onRetry}
      />
    </SectionShell>
  );
};

export const ThreeStepCommandSection: React.FC<SectionProps> = ({ state, update, phase }) => {
  const counts = sectionResponseCounts(state);
  return (
    <SectionShell
      title="Three-Step Command"
      score={computeScores(state).command}
      maxScore={3}
      phase={phase}
      responseCount={counts.command.done}
      kind="observation"
      instructions={
        <ExaminerInstructions>
          Give the patient a blank piece of paper, then say: &ldquo;Take the paper in
          your right hand, fold it in half, and put it on the floor.&rdquo; This is an
          observation-based assessment — record each action you observe. AI vision
          assistance for physical-task observation will be added in a later
          milestone.
        </ExaminerInstructions>
      }
    >
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
        <p className="text-sm text-gray-400 mb-1">Command to give the patient</p>
        <p className="text-sm text-gray-300 italic">
          &ldquo;{THREE_STEP_COMMAND_TEXT}&rdquo;
        </p>
      </div>
      <p className="text-[13px] md:text-sm font-semibold uppercase tracking-[0.08em] text-blue-300/80 pt-1">
        Examiner observations
      </p>
      <ExaminerScoring
        label="Took the paper in the right hand"
        labelVariant="row"
        correctLabel="Done correctly"
        incorrectLabel="Incorrect"
        value={state.command.tookPaper}
        onChange={(value) =>
          update((draft) => {
            draft.command.tookPaper = value;
          })
        }
      />
      <ExaminerScoring
        label="Folded the paper in half"
        labelVariant="row"
        correctLabel="Done correctly"
        incorrectLabel="Incorrect"
        value={state.command.foldedPaper}
        onChange={(value) =>
          update((draft) => {
            draft.command.foldedPaper = value;
          })
        }
      />
      <ExaminerScoring
        label="Put the paper on the floor"
        labelVariant="row"
        correctLabel="Done correctly"
        incorrectLabel="Incorrect"
        value={state.command.placedFloor}
        onChange={(value) =>
          update((draft) => {
            draft.command.placedFloor = value;
          })
        }
      />
    </SectionShell>
  );
};

export const ReadingSection: React.FC<SectionProps> = ({ state, update, phase }) => {
  const counts = sectionResponseCounts(state);
  return (
    <SectionShell
      title="Reading"
      score={computeScores(state).reading}
      maxScore={1}
      phase={phase}
      responseCount={counts.reading.done}
      kind="observation"
      instructions={
        <ExaminerInstructions>
          Show the instruction card below to the patient. Do NOT read it aloud.
          This is an observation-based assessment — record whether the patient
          reads and performs the instruction. AI vision assistance will be added
          in a later milestone.
        </ExaminerInstructions>
      }
    >
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-2xl font-semibold tracking-widest text-white">
          {READING_INSTRUCTION}
        </p>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 md:p-5 space-y-4">
        <div>
          <p className={questionTextClass}>
            Did the patient read and perform the instruction?
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-400 mb-2">
            Examiner note <span className="normal-case tracking-normal text-gray-500">(optional)</span>
          </p>
          <input
            type="text"
            value={state.reading.note}
            onChange={(event) =>
              update((draft) => {
                draft.reading.note = event.target.value;
              })
            }
            placeholder="Optional note"
            className={inputClass}
          />
        </div>
        <div className="pt-4 border-t border-white/10">
          <ExaminerScoring
            value={state.reading.correct}
            onChange={(value) =>
              update((draft) => {
                draft.reading.correct = value;
              })
            }
          />
        </div>
      </div>
    </SectionShell>
  );
};

export const WritingSection: React.FC<SectionProps> = ({ state, update, phase, onRetry }) => {
  const counts = sectionResponseCounts(state);
  return (
    <SectionShell
      title="Writing"
      score={computeScores(state).writing}
      maxScore={1}
      phase={phase}
      responseCount={counts.writing.done}
      kind="ai"
      instructions={
        <ExaminerInstructions>
          Ask: &ldquo;{WRITING_PROMPT}&rdquo; The only scoring criterion is that the
          sentence contains a noun and a verb. The AI checks only that criterion —
          never spelling, grammar, handwriting, or intelligence. The examiner can
          override the result.
        </ExaminerInstructions>
      }
    >
      <AIScoredResponse
        question={WRITING_PROMPT}
        item={state.writing}
        update={(patch) =>
          update((draft) => {
            Object.assign(draft.writing, patch);
          })
        }
        speech={false}
        multiline
        placeholder="Sentence written by the patient"
        phase={phase}
        onRetry={onRetry}
      />
    </SectionShell>
  );
};

export const CopyingSection: React.FC<SectionProps> = ({
  state,
  update,
  phase,
}) => {
  const counts = sectionResponseCounts(state);
  return (
    <SectionShell
      title="Copying"
      score={computeScores(state).copying}
      maxScore={1}
      phase={phase}
      responseCount={counts.copying.done}
      kind="observation"
      instructions={
        <ExaminerInstructions>
          Show the reference figure to the patient and ask them to copy the two
          intersecting pentagons directly on the canvas below. The offline scorer
          evaluates two 5-sided polygons with a 4-sided overlap.
        </ExaminerInstructions>
      }
    >
      <div className="space-y-4">
        <p className={questionTextClass}>Please copy this picture.</p>
        {COPYING_REFERENCE_IMAGE && (
          <img
            src={COPYING_REFERENCE_IMAGE}
            alt="Reference figure from the MMSE questionnaire"
            className="w-full max-h-56 object-contain rounded-xl border border-white/10 bg-white/[0.03]"
          />
        )}
        <Q11CanvasAssessment
          copying={state.copying}
          updateCopying={(patch) =>
            update((draft) => {
              Object.assign(draft.copying, patch);
            })
          }
        />
      </div>
    </SectionShell>
  );
};