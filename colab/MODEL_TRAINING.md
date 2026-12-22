# Model Training & Offline Inference Documentation

This document explains the complete training methodology, leakage-prevention architecture, verified **Google Colab Tesla T4 GPU** training results across **NACC** and **ADNI**, offline inference integration in **CogniGuard**, and historical baselines.

---

## 1. Current Production Offline Model (Attached to Frontend)

CogniGuard runs inference **100% client-side** with zero network calls using a pure-JavaScript **XGBoost (`XGB_d4`)** ensemble transpiled via `m2cgen` and trained on the **full NACC clinical dataset** (`169,433` CN vs. Dementia visits across `47,831` unique subjects, `StratifiedGroupKFold` on `NACCID`, zero CDR/diagnosis leakage).

- **Source artifact:** `colab/model/nacc_core10_alzheimersModel.js` (`356.7 KB`, **96.78% Acc**, **0.9934 ROC-AUC**, **0.9903 PR-AUC**, **0.0251 Brier**)
- **Deployed bundle:** `frontend/src/ml/alzheimersModel.js`
- **Wrapper & clamping:** `frontend/src/ml/predict.ts` (keeps the app's clean 10-field clinical screening UX and maps inputs directly into the NACC `core_screening` schema)

### Frontend → NACC `core_screening` Feature Mapping

| Index | NACC Model Feature | Valid Range | Frontend Field / Mapping (`predict.ts`) |
| :---: | :--- | :---: | :--- |
| `0` | `NACCAGE` | `18 – 115` | `Age` (clamped `[18, 115]`) |
| `1` | `EDUC` | `0 – 36` yrs | `EducationLevel` (`0→0`, `1→12`, `2→16`, `3→18` yrs) |
| `2` | `NACCSEX` | `1 \| 2` | Default `2` (median imputation) — or explicit `1` Male / `2` Female if provided |
| `3` | `NACCMMSE` | `0 – 30` | `MMSE` (auto-populated from 11-section interactive MMSE) |
| `4` | `NACCMOCA` | `0 – 30` | Derived via clinical MMSE→MoCA conversion table when MoCA is not separately entered |
| `5` | `FAQ_CLEAN` | `0 – 30` (higher = more impaired) | Derived from `FunctionalAssessment` + `ADL` (`round((10 - avg(FA, ADL)) * 3)`) |
| `6` | `NPI_COUNT` | `0 – 12` | Derived from `BehavioralProblems` + `MemoryComplaints` (`BehavioralProblems * 2 + MemoryComplaints`) |
| `7` | `NACCGDS` | `0 – 15` | Derived gently from `SleepQuality` when GDS is not separately entered |
| `8` | `NACCFAM` | `0 \| 1` | `FamilyHistoryAlzheimers` (`0` or `1`) |
| `9` | `DEP2YRS` | `0 \| 1` | Derived from `BehavioralProblems` (`0` or `1`) |

> **Direct NACC input support:** `predict.ts` also accepts optional exact NACC fields (`FAQ_CLEAN`, `NPI_COUNT`, `NACCMOCA`, `NACCGDS`, `NACCSEX`, `DEP2YRS`) when supplied directly, so clinical callers get zero-approximation accuracy.

### Screening Threshold & Risk Tiers
- **Binary screening threshold:** `probability >= 0.45 ? 1 : 0` (tuned below `0.50` for higher recall).
- **Risk tiers:**
  - **Low:** `probability < 0.35`
  - **Moderate:** `0.35 <= probability < 0.65`
  - **High:** `probability >= 0.65`

---

## 2. Training Approach & Leakage Prevention

All final models were trained **100% on Google Colab (Tesla T4 GPU)** via `colab` CLI with strict clinical-ML safeguards:

1. **Zero Target / Circular Leakage:**
   - **NACC:** Strictly excluded `CDRGLOB`, `CDRSUM`, `CDRLANG`, `NACCALZD`, `NACCALZP`, `NACCNORM`, `DEMENTED`, and `NACCUDSD` from input features (enforced by runtime `assert`). Target `y` comes from clinical consensus diagnosis `NACCUDSD` (`1` = Normal vs `4` = Dementia; optional `1` vs `3,4` impaired mode).
   - **ADNI:** `CDR_28Aug2026.csv` (`CDGLOBAL`) is used **solely** to construct the ground-truth label (`0.0` = Normal vs `>=1.0` = Dementia) and is strictly dropped before training.
2. **Subject-Level Cross-Validation (`StratifiedGroupKFold`):**
   - Grouped by `NACCID` (NACC) and `RID` (ADNI) across 5 folds so a patient's repeat longitudinal visits **never** appear in both train and validation.
3. **In-Fold Preprocessing & Special-Code Cleaning:**
   - NACC missing/unknown codes (`-4, 88, 95, 96, 97, 98, 99, 888, 995–999, 8888, 9999`) converted to `NaN`.
   - Domain range validation applied (`MMSE/MoCA ∈ [0,30]`, `GDS ∈ [0,15]`, `EDUC ∈ [0,36]`, `AGE ∈ [18,115]`, `BMI ∈ [10,80]`).
   - FreeSurfer v7 MRI volumes (`ST*SV`, `ST*CV`) normalized by intracranial volume (`ST10CV`).
   - `SimpleImputer(strategy="median")` (and `StandardScaler` for PyTorch) fit **inside each CV fold**.
4. **Feature Engineering:**
   - NACC: `FAQ_CLEAN` (sum of 10 Functional Activities Questionnaire items), `NPI_COUNT` (sum of 12 NPI-Q symptom flags).
   - ADNI: `NPIQ_COUNT` (sum of 12 NPI-Q domain flags), ICV-normalized FreeSurfer volumes + `FOXLABBSI` atrophy + `UCD_WMH`.
5. **Models Evaluated:**
   - **Gradient Boosted Trees:** `XGBoost`, `LightGBM`, `CatBoost`, `HistGradientBoostingClassifier`
   - **Bagging:** `RandomForestClassifier`
   - **Deep Learning (CUDA T4):** PyTorch `TabularResNet` (NACC, residual `LayerNorm + SiLU + Dropout` blocks) & PyTorch `GatedFusionNet` (ADNI, separate Cognitive + MRI encoders with learned gating)
6. **Evaluation Metrics & Export:**
   - Accuracy, Balanced Accuracy, Recall, Precision, F1, ROC-AUC, PR-AUC, and **Brier score** (calibration quality).
   - Pure-JS zero-dependency offline export via **`m2cgen`** (duplicate `sigmoid` removed and verified with `node --check`).
   - Optional Tier-2 multimodal fusion export via **`torch.onnx.export` (`opset_version=18`)**.

---

## 3. Verified Google Colab Tesla T4 Training Results

### 3.1 Full NACC Clinical Model (`colab/notebooks/executed/01_nacc_clinical_model_output.ipynb`)
- **Dataset:** All `217,598` rows / `57,038` subjects from `NACC 1.csv` → **`169,433` CN vs. Dementia visits | `47,831` unique subjects | 36.19% positive rate**
- **CV:** 5-fold `StratifiedGroupKFold(NACCID)` | **Threshold:** `0.45`

| Feature Set | Model | Accuracy | BalAcc | Recall | Precision | F1 | ROC-AUC | PR-AUC | Brier |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`full_nacc` (47f)** | **`CatBoost_d5`** | **97.44%** | **97.13%** | 96.00% | **96.91%** | **0.9645** | **0.9961** | **0.9940** | **0.0196** |
| **`full_nacc` (47f)** | **`LightGBM_d4`** | 97.41% | 97.10% | 95.98% | 96.85% | 0.9641 | 0.9960 | 0.9940 | 0.0198 |
| **`full_nacc` (47f)** | **`HistGBM_d4`** | 97.38% | 97.07% | 95.93% | 96.81% | 0.9637 | 0.9959 | 0.9937 | 0.0202 |
| **`full_nacc` (47f)** | **PyTorch `TabularResNet` (CUDA)** | 97.38% | 97.00% | — | — | — | 0.9955 | — | 0.0206 |
| **`full_nacc` (47f)** | **`XGB_d4`** *(exported JS)* | 97.37% | 97.04% | 95.85% | 96.86% | 0.9635 | 0.9959 | 0.9938 | 0.0202 |
| **`full_nacc` (47f)** | **`RF_leaf3`** | 97.29% | 97.03% | **96.08%** | 96.43% | 0.9626 | 0.9956 | 0.9932 | 0.0210 |
| **`core_screening` (10f)** | **`CatBoost_d5`** | 96.80% | 96.43% | 95.09% | 96.03% | 0.9556 | 0.9935 | 0.9906 | 0.0247 |
| **`core_screening` (10f)** | **`XGB_d4`** *(deployed to frontend)* | 96.78% | 96.38% | 94.91% | 96.15% | 0.9553 | 0.9934 | 0.9903 | 0.0251 |
| **`core_screening` (10f)** | **`LightGBM_d4`** | 96.77% | 96.39% | 94.98% | 96.06% | 0.9552 | 0.9934 | 0.9904 | 0.0250 |
| **`core_screening` (10f)** | **`HistGBM_d4`** | 96.77% | 96.39% | 94.98% | 96.06% | 0.9552 | 0.9933 | 0.9902 | 0.0251 |
| **`core_screening` (10f)** | **`RF_leaf3`** | 96.75% | 96.41% | 95.19% | 95.79% | 0.9549 | 0.9928 | 0.9897 | 0.0254 |

- **Saved plots:** `colab/reports/nacc/calibration_cm.png` (calibration curve + confusion matrix), `colab/reports/nacc/shap_summary.png` (SHAP feature attribution).

---

### 3.2 Full ADNI Multimodal Model (`colab/notebooks/executed/02_adni_multimodal_model_output.ipynb`)
- **Dataset:** Merged on `['RID', 'VISCODE2']` — **`7,417` visits | `2,787` unique subjects | 26.98% positive rate | 25 cognitive + 339 MRI features** (`UCSFFSX7`, `FOXLABBSI`, `UCD_WMH`, `MMSE`, `MOCA`, `ADAS`, `NEUROBAT`, `NPIQ`)
- **CV:** 5-fold `StratifiedGroupKFold(RID)` | **Threshold:** `0.45`

| Modality | Model | Rows | Accuracy | BalAcc | Recall | F1 | ROC-AUC | PR-AUC | Brier |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`cog + mri` (DL)** | **PyTorch `GatedFusionNet`** *(exported ONNX)* | 5,319 | **97.71%** | **96.89%** | — | — | 0.9923 | — | **0.0193** |
| **`cog + mri`** | **`XGB_d4`** | 7,417 | 97.44% | 96.39% | 94.10% | 0.9520 | **0.9929** | **0.9878** | 0.0198 |
| **`cog + mri`** | **`CatBoost_d5`** | 7,417 | 97.45% | 96.40% | 94.10% | 0.9522 | 0.9923 | 0.9866 | 0.0204 |
| **`cog + mri`** | **`LightGBM_d4`** | 7,417 | 97.41% | 96.43% | 94.30% | 0.9516 | 0.9926 | 0.9872 | 0.0203 |
| **`cog + mri`** | **`RF_leaf3`** | 7,417 | 97.26% | 96.44% | 94.65% | 0.9491 | 0.9899 | 0.9834 | 0.0259 |
| **`cog_only`** | **`CatBoost_d5`** | 7,409 | 97.54% | 96.65% | 94.70% | 0.9541 | 0.9915 | 0.9867 | 0.0197 |
| **`cog_only`** | **`XGB_d4`** *(exported JS)* | 7,409 | 97.53% | 96.64% | 94.70% | 0.9539 | 0.9916 | 0.9868 | 0.0198 |
| **`cog_only`** | **`LightGBM_d4`** | 7,409 | 97.40% | 96.45% | 94.40% | 0.9513 | 0.9912 | 0.9861 | 0.0204 |
| **`cog_only`** | **`RF_leaf3`** | 7,409 | 97.37% | 96.45% | 94.45% | 0.9509 | 0.9910 | 0.9854 | 0.0208 |
| **`mri_only`** | **`CatBoost_d5`** | 5,327 | 92.00% | 88.75% | 82.02% | 0.8410 | 0.9541 | 0.9143 | 0.0609 |
| **`mri_only`** | **`LightGBM_d4`** | 5,327 | 91.93% | 88.98% | 82.90% | 0.8412 | 0.9543 | 0.9127 | 0.0615 |
| **`mri_only`** | **`XGB_d4`** | 5,327 | 91.78% | 88.74% | 82.46% | 0.8380 | 0.9536 | 0.9100 | 0.0628 |
| **`mri_only`** | **`RF_leaf3`** | 5,327 | 91.27% | 88.73% | 83.48% | 0.8315 | 0.9523 | 0.9044 | 0.0689 |

---

### 3.3 Blind Cross-Cohort Validation (`colab/notebooks/executed/03_cross_cohort_nacc_adni_validation_output.ipynb`)
- **Dataset:** Harmonized across both cohorts using 15 shared features (`MMSE`, `MOCA`, 12 NPI-Q flags, `NPI_COUNT`) — **`140,195` NACC rows (32.53% positive) + `7,297` ADNI rows (26.70% positive)**

| Experiment | Model | Accuracy | BalAcc | Recall | F1 | ROC-AUC | Brier |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Train NACC → Blind Test ADNI** | **`LightGBM_d4`** | **94.72%** | **91.49%** | 84.55% | **0.8954** | **0.9817** | 0.0399 |
| **Train NACC → Blind Test ADNI** | **`XGB_d4`** | 94.68% | 91.46% | 84.55% | 0.8946 | **0.9817** | **0.0397** |
| **Train NACC → Blind Test ADNI** | **`CatBoost_d4`** | 94.52% | 91.14% | 83.88% | 0.8909 | 0.9811 | 0.0416 |
| **Train ADNI → Blind Test NACC** | **`LightGBM_d4`** | **92.64%** | **90.28%** | 83.53% | **0.8807** | **0.9748** | **0.0593** |
| **Train ADNI → Blind Test NACC** | **`XGB_d4`** | 92.44% | 90.04% | 83.17% | 0.8775 | 0.9737 | 0.0612 |
| **Train ADNI → Blind Test NACC** | **`CatBoost_d4`** | 91.87% | 89.41% | 82.35% | 0.8683 | 0.9717 | 0.0635 |
| **Pooled 5-Fold GroupCV** | **`CatBoost_d4`** | **93.95%** | 92.71% | 89.24% | 0.9048 | **0.9809** | **0.0450** |
| **Pooled 5-Fold GroupCV** | **`XGB_d4`** *(exported JS)* | **93.95%** | 92.73% | 89.31% | **0.9049** | 0.9808 | 0.0451 |
| **Pooled 5-Fold GroupCV** | **`LightGBM_d4`** | 93.94% | **92.75%** | **89.39%** | 0.9048 | 0.9808 | 0.0451 |

---

## 4. Saved Model Artifacts (`colab/model/`)

| File | Size | Features | Best CV Metric | Runtime |
| :--- | :---: | :---: | :---: | :--- |
| `nacc_core10_alzheimersModel.js` *(attached to frontend)* | `356.7 KB` | 10 | **96.78% / 0.9934 AUC** | Pure JS (`<1 ms`, offline) |
| `nacc_full47_alzheimersModel.js` | `349.9 KB` | 47 | **97.37% / 0.9959 AUC** | Pure JS (`<1 ms`, offline) |
| `adni_cog_alzheimersModel.js` | `270.3 KB` | 25 | **97.53% / 0.9916 AUC** | Pure JS (`<1 ms`, offline) |
| `harmonized_alzheimersModel.js` | `304.6 KB` | 15 | **0.9817 AUC** *(cross-cohort)* | Pure JS (`<1 ms`, offline) |
| `adni_multimodal_fusion.onnx` | `22.9 KB` | 25 cog + 339 MRI | **97.71% / 0.0193 Brier** | ONNX (`onnxruntime-web`) |

---

## 5. `colab/` Directory Layout

```text
colab/
├── MODEL_TRAINING.md                  # Full methodology, metrics & feature mapping
├── alzheimers_disease_data.csv        # Legacy Kaggle v2 CSV (2,149 rows)
├── alzheimers_risk_prediction.ipynb   # Legacy v2 notebook
├── dataset/                           # Gitignored local raw ADNI & NACC data
├── model/                             # Exported offline pure-JS & ONNX models
│   ├── nacc_core10_alzheimersModel.js # Deployed to frontend/src/ml/
│   ├── nacc_full47_alzheimersModel.js
│   ├── adni_cog_alzheimersModel.js
│   ├── harmonized_alzheimersModel.js
│   └── adni_multimodal_fusion.onnx
├── notebooks/                         # Reproducible Colab T4 notebooks
│   ├── 01_nacc_clinical_model.ipynb
│   ├── 02_adni_multimodal_model.ipynb
│   ├── 03_cross_cohort_nacc_adni_validation.ipynb
│   ├── alzheimers_risk_prediction_v2.ipynb
│   └── executed/                      # Executed Colab outputs
├── reports/nacc/                      # Calibration, confusion matrix & SHAP plots
└── results/                           # Legacy v2 plots
```

---

## 6. Historical Baselines & Evolution

- **v1 — OASIS-style 5-feature Random Forest** (`373` rows, `150` subjects): Removing circular `CDR` leakage (~89% apparent) and switching from row-level (~76%–96.7%) to subject-level splitting yielded an honest baseline of **~59.8% accuracy** (~48.0% balanced accuracy).
- **v2 — Synthetic Kaggle 10-feature XGBoost** (`2,149` rows, `alzheimers_disease_data.csv`): Reached **95.21% ± 0.53% accuracy / 0.9516 ROC-AUC** (ceiling ~95.53% due to ~4.5% synthetic label flips; 5 extra lifestyle columns had near-zero correlation).
- **v3 (current) — Real NACC + ADNI Multi-Cohort Training (Colab T4)**: Eliminated synthetic noise, proved **0.9817 AUC** cross-cohort generalization, and pushed pure-JS offline accuracy to **96.78%–97.53%** (**97.71%** with multimodal PyTorch `GatedFusionNet` + MRI).
