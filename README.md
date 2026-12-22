## CogniGuard — Offline Alzheimer's Risk Prediction & MMSE Screening PWA

This project estimates Alzheimer's disease risk from routine clinical, functional, and cognitive measurements. Originally built with a FastAPI backend serving a 5-feature Random Forest model, the application has been refactored into a **100% client-side, offline-first Progressive Web App (PWA)** powered by an in-browser decision-tree ensemble (`frontend/src/ml/alzheimersModel.js`), deterministic/fuzzy MMSE scoring, and local PDF report generation—with **zero backend dependencies**.

### Project motivation

Alzheimer's is often diagnosed late, after cognitive decline is already noticeable. This project asks whether a lightweight, offline-capable screening tool—combining an interactive Mini-Mental State Examination (MMSE) with clinical and functional features—can flag individuals who should get a closer look from a neurologist, even in low-connectivity or clinic environments.

This is a screening tool, not a diagnostic one. It flags risk — it doesn't replace clinical judgment.

---

## Dataset & Features (10 Clinical Variables)

The offline model (`frontend/src/ml/alzheimersModel.js`) evaluates **10 features** in exact order (`MODEL_FEATURES`):

1. **MMSE** – Mini-Mental State Examination score (`0–30`, auto-populated from the interactive 11-section screening)
2. **FunctionalAssessment** – Functional assessment score (`0–10`)
3. **ADL** – Activities of Daily Living score (`0–10`)
4. **MemoryComplaints** – Self/informant memory complaints (`0` = No, `1` = Yes)
5. **BehavioralProblems** – Behavioral problems (`0` = No, `1` = Yes)
6. **Age** – Patient age in years (`50–100`)
7. **EducationLevel** – Education level (`0` = None, `1` = High School, `2` = Bachelor's, `3` = Higher Degree)
8. **SleepQuality** – Sleep quality score (`4–10`)
9. **PhysicalActivity** – Weekly physical activity (`0–10`)
10. **FamilyHistoryAlzheimers** – Family history of Alzheimer's (`0` = No, `1` = Yes)

### A note on data leakage (CDR removal)

An earlier 5-feature research version of this project included CDR (Clinical Dementia Rating) as an input. That was a mistake — CDR is assigned by clinicians *after* they've already assessed dementia severity, so using it to predict dementia is circular. Catching and removing CDR leakage was an important part of the project's evolution (see [MODEL_TRAINING.md](./colab/MODEL_TRAINING.md) for full details on both the historical 5-feature baseline and the current full-NACC offline model).

---

## Offline Architecture

- **Offline ML Model**: Full-NACC XGBoost ensemble (`n=169,433` real clinical visits across `47,831` subjects, **96.78% accuracy / 0.9934 ROC-AUC**) transpiled to pure JavaScript (`frontend/src/ml/alzheimersModel.js`), lazy-loaded on demand and precached by the service worker (`dist/sw.js`). See [colab/MODEL_TRAINING.md](./colab/MODEL_TRAINING.md) for full NACC, ADNI multimodal (**97.71% / 0.0193 Brier**), and cross-cohort results.
- **Offline MMSE Engine** (`frontend/src/mmse/offlineRules.ts`): Deterministic scoring for Orientation to Time/Place, Registration, Serial 7s / WORLD backwards, Naming, Repetition, Three-Step Command, Reading, and Writing—using number-word parsing, case-insensitive Levenshtein fuzzy matching, and sentence heuristics.
- **Q11 Intersecting Pentagons** (`frontend/src/mmse/pentagonScorer.ts`): Interactive pointer-events `<canvas>` (Ramer–Douglas–Peucker simplification, endpoint auto-closing, vertex counting, and overlap detection) plus an offline photo-upload scanner using adaptive thresholding and flood-fill region analysis.
- **Offline History & PDF Reports** (`frontend/src/mmse/history.ts`, `reportPdf.ts`): Full assessment backups persisted in `localStorage` with an in-app **Report Preview Modal** supporting **Color** and **Black & White** printable/Save-as-PDF formats.

---

## Project structure

```text
alzheimers/
├── README.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── public/
    │   ├── icons/                 # PWA 192x192 & 512x512 icons
    │   ├── objects/               # 12 SVG naming objects
    │   └── mmse-copying-figure.png
    └── src/
        ├── api.ts                 # Local offline inference & MMSE batch wrapper
        ├── App.tsx
        ├── main.tsx               # Registers vite-plugin-pwa service worker
        ├── style.css              # Tailwind v4 + Light/Dark theme styles
        ├── components/
        │   ├── AssessmentDetails.tsx
        │   ├── AssessmentModePicker.tsx
        │   ├── HistoryPanel.tsx
        │   ├── PredictionPieChart.tsx
        │   ├── ReportPreviewModal.tsx
        │   ├── ResultCard.tsx
        │   └── mmse/
        │       ├── MMSEAssessment.tsx
        │       ├── MMSESummary.tsx
        │       ├── Q11CanvasAssessment.tsx
        │       ├── primitives.tsx
        │       └── sections.tsx
        ├── ml/
        │   ├── alzheimersModel.js # Bundled 120-tree offline model
        │   ├── predict.ts         # TypeScript wrapper & input clamping
        │   └── predict.test.ts
        └── mmse/
            ├── offlineRules.ts    # Deterministic & fuzzy MMSE scorer
            ├── pentagonScorer.ts  # Canvas & offline photo pentagon scorer
            ├── reportPdf.ts       # Color & B&W HTML-to-PDF report builder
            ├── history.ts         # localStorage assessment backup
            ├── session.ts         # In-progress session persistence
            └── *.test.ts          # Vitest unit tests
```

---

## Running Locally

```bash
cd frontend
npm install
npm run dev      # Start Vite dev server at http://localhost:5173/
npm test         # Run Vitest unit tests
npm run build    # Type-check, build production bundle, and generate dist/sw.js
```

---

## End-to-End Flow

1. Choose assessment mode (**Patient**, **Examiner**, or **Examiner + Patient**).
2. Enter **Patient's Name** (optional, for the report) and the 9 clinical/demographic features.
3. Complete the 11-section interactive MMSE (with optional on-device/online voice input and Q11 canvas drawing or offline photo scan).
4. Run offline MMSE scoring (`Assess MMSE with AI` — executes 100% locally) to compute the `/ 30` MMSE score.
5. Run **Analyze** to compute the calibrated Alzheimer's risk probability and tier (`Low` / `Moderate` / `High`), save the full record to **Offline History**, and preview/print **Color** or **B&W** PDF reports.

---

## Roadmap

- **Version 1**: 5-feature clinical screening prototype with FastAPI backend.
- **Version 2 (current)**: 100% offline installable PWA with 10-feature GBDT model, full 11-section MMSE, Q11 canvas + offline photo scanner, local history, and Color/B&W PDF reports.
- **Version 3**: Multi-language MMSE packs and optional encrypted export/import.

---

## Notes and limitations

This is a research/educational screening project, not a medical device. Predictions shouldn't inform clinical decisions without proper validation by a qualified healthcare professional.
