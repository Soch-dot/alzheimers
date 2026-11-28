# Model Training & Offline Inference Documentation

This document explains the machine learning model used in **CogniGuard**, its feature schema, how the offline JavaScript model is structured, and the historical context from the earlier 5-feature baseline.

---

## 1. Current Offline Model (`frontend/src/ml/alzheimersModel.js`)

CogniGuard runs inference **100% client-side** with zero network calls using a 120-tree gradient-boosted decision-tree (GBDT) binary classifier transpiled into pure JavaScript (`scoreRaw(input)`).

### Input Features (`MODEL_FEATURES`)

The model expects a 10-element numeric vector in this exact order:

| Index | Feature | Type / Range | Clamping in `predict.ts` | Description |
| :--- | :--- | :--- | :--- | :--- |
| `0` | `MMSE` | `0 – 30` | `[0, 30]` | Mini-Mental State Examination total score |
| `1` | `FunctionalAssessment` | `0 – 10` | `[0, 10]` | Functional independence score (higher = better) |
| `2` | `ADL` | `0 – 10` | `[0, 10]` | Activities of Daily Living score (higher = more independent) |
| `3` | `MemoryComplaints` | `0 \| 1` | `0` or `1` | Presence of memory complaints |
| `4` | `BehavioralProblems` | `0 \| 1` | `0` or `1` | Presence of behavioral problems |
| `5` | `Age` | `50 – 100` | `[18, 120]` | Patient age in years |
| `6` | `EducationLevel` | `0 – 3` | `round([0, 3])` | `0`: None, `1`: High School, `2`: Bachelor's, `3`: Higher |
| `7` | `SleepQuality` | `4 – 10` | `[4, 10]` | Sleep quality rating |
| `8` | `PhysicalActivity` | `0 – 10` | `[0, 10]` | Weekly physical activity hours/score |
| `9` | `FamilyHistoryAlzheimers` | `0 \| 1` | `0` or `1` | Family history of Alzheimer's disease |

### Inference & Calibration

1. `scoreRaw(vector)` evaluates 120 decision trees (`var0` through `var119`), sums their leaf weights, and applies `sigmoid(sum)` to compute `var120`, returning `[1.0 - var120, var120]`.
2. `predictOffline(input)` extracts `rawScore[1]` (the positive-class probability in `[0, 1]`).
3. **Screening Classification Threshold**:
   - `prediction = probability >= 0.45 ? 1 : 0` (tuned below `0.50` for higher screening recall).
4. **Risk Tiers**:
   - **Low**: `probability < 0.35`
   - **Moderate**: `0.35 <= probability < 0.65`
   - **High**: `probability >= 0.65`

### Exporting / Updating the Offline Model

The `scoreRaw()` function follows the standard zero-dependency JavaScript decision-tree transpilation format (such as `m2cgen.export_to_javascript(model)` trained with XGBoost / LightGBM / scikit-learn `GradientBoostingClassifier`):

1. Train your binary classifier on the 10 `MODEL_FEATURES` in the exact order listed above.
2. Export the trained model to pure JavaScript (`m2cgen.export_to_javascript`).
3. Place `scoreRaw(input)` into `frontend/src/ml/alzheimersModel.js` above the `MODEL_FEATURES` and `predictOffline` exports.
4. Run `npm test` (`src/ml/predict.test.ts`) and `npm run build` inside `frontend/` to verify the Low / Moderate / High calibration and bundle splitting.

---

## 2. Historical 5-Feature Baseline & CDR Leakage Lesson

An earlier iteration of this repository trained a 3-class **Random Forest** (`Nondemented`, `Converted`, `Demented`) on an OASIS-style longitudinal dataset (373 rows, 150 subjects) using 5 features (`age`, `sex`, `education_years`, `mmse`, `ses`):

- **CDR Data Leakage**: Early experiments included Clinical Dementia Rating (`CDR`) as an input (~89% accuracy), which was circular because clinicians assign CDR *after* evaluating dementia severity.
- **Row-Level vs. Subject-Level Splitting**: Splitting longitudinal visits by row leaked the same subject across train and test sets (~76%–96.7% apparent accuracy). Switching to subject-level grouping yielded an honest baseline of ~59.8% accuracy (~48.0% balanced accuracy).
- **Migration to Offline PWA**: The project moved to the 10-feature clinical + functional schema (`alzheimersModel.js`) bundled directly into the frontend so screening works 100% offline on mobile and desktop browsers.
