import type { PredictionResponse } from '../api';
import { DETAILS_FIELDS, formatDetailValue, type DetailsDraft } from './details';
import { getNamingObject } from './namingLibrary';
import {
  computeScores,
  computeTotal,
  copyingEffective,
  effectiveCorrect,
  type ItemState,
  type MMSEState,
  type ScoreMark,
} from './state';

export type PdfTheme = 'color' | 'bw';

export interface ReportData {
  patientName?: string;
  date?: Date;
  details: DetailsDraft;
  mmseScore: number;
  mmseState: MMSEState | null;
  result: PredictionResponse;
  pdfTheme?: PdfTheme;
}

function escapeHtml(raw: string): string {
  return (raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function itemBadge(mark: ScoreMark): string {
  if (mark === true) return '<span class="badge pass">✓ 1</span>';
  if (mark === false) return '<span class="badge fail">✕ 0</span>';
  return '<span class="badge pending">—</span>';
}

function renderAnswerChips(
  entries: { label: string; response: string; mark: ScoreMark }[]
): string {
  if (entries.length === 0) return '<div class="resp-empty">No responses recorded.</div>';
  return `<div class="resp-grid">${entries
    .map(
      (e) =>
        `<div class="resp-chip">
          <span class="resp-label">${escapeHtml(e.label)}:</span>
          <span class="resp-val">${e.response.trim() ? escapeHtml(e.response) : '<em>—</em>'}</span>
          ${itemBadge(e.mark)}
        </div>`
    )
    .join('')}</div>`;
}

function itemEntries(
  items: { label: string; item: ItemState }[]
): { label: string; response: string; mark: ScoreMark }[] {
  return items.map(({ label, item }) => ({
    label,
    response: item.response,
    mark: effectiveCorrect(item),
  }));
}

const REFERENCE_PENTAGONS_SVG = `
<svg width="150" height="72" viewBox="0 0 180 86" xmlns="http://www.w3.org/2000/svg" aria-label="Reference intersecting pentagons">
  <polygon points="48,10 86,34 72,76 24,76 10,34" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
  <polygon points="122,12 166,34 152,76 96,76 76,34" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
</svg>`;

export function buildReportHtml(data: ReportData): string {
  const dateObj = data.date ?? new Date();
  const dateFormatted = dateObj.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
  const patientName = (data.patientName ?? data.details.PatientName ?? '').trim();
  const riskPct = (data.result.probability * 100).toFixed(1);
  const tier = data.result.riskLevel;
  const isColor = data.pdfTheme === 'color';
  const tierColor =
    tier === 'High'
      ? { bg: '#ffe4e6', text: '#be123c', border: '#fda4af' }
      : tier === 'Moderate'
        ? { bg: '#fef3c7', text: '#b45309', border: '#fcd34d' }
        : { bg: '#d1fae5', text: '#047857', border: '#6ee7b7' };

  const st = data.mmseState;
  const scores = st ? computeScores(st) : null;
  const totalScore = st ? computeTotal(st) : data.mmseScore;

  const rows = [
    {
      max: 5,
      score: scores ? scores.orientationTime : '—',
      prompt: '“What is the year? Season? Date? Day? Month?”',
      responses: st
        ? renderAnswerChips(
            itemEntries([
              { label: 'Year', item: st.orientationTime.items.year },
              { label: 'Season', item: st.orientationTime.items.season },
              { label: 'Date', item: st.orientationTime.items.date },
              { label: 'Day', item: st.orientationTime.items.day },
              { label: 'Month', item: st.orientationTime.items.month },
            ])
          )
        : '',
    },
    {
      max: 5,
      score: scores ? scores.orientationPlace : '—',
      prompt: '“Where are we now? State? Division/District? Town/City? Hospital? Floor?”',
      responses: st
        ? renderAnswerChips(
            itemEntries([
              { label: 'State', item: st.orientationPlace.items.state },
              { label: 'Division/District', item: st.orientationPlace.items.county },
              { label: 'Town/City', item: st.orientationPlace.items.town },
              { label: 'Hospital', item: st.orientationPlace.items.building },
              { label: 'Floor', item: st.orientationPlace.items.floor },
            ])
          )
        : '',
    },
    {
      max: 3,
      score: scores ? scores.registration : '—',
      prompt:
        'The examiner names three unrelated objects clearly and slowly, then asks the patient to name all three of them. (Apple, Table, Penny)',
      responses: st
        ? renderAnswerChips(
            itemEntries([
              { label: 'Object 1', item: st.registration.items[0] },
              { label: 'Object 2', item: st.registration.items[1] },
              { label: 'Object 3', item: st.registration.items[2] },
            ])
          )
        : '',
    },
    {
      max: 5,
      score: scores ? scores.attention : '—',
      prompt:
        st?.attention.task === 'spellWorld'
          ? '“Spell WORLD backwards.” (D-L-R-O-W)'
          : '“I would like you to count backward from 100 by sevens.” (93, 86, 79, 72, 65, …) Alternative: “Spell WORLD backwards.”',
      responses: st
        ? st.attention.task === 'serial7'
          ? renderAnswerChips(
              itemEntries(
                st.attention.serial7.map((item, i) => ({
                  label: `Step ${i + 1}`,
                  item,
                }))
              )
            )
          : renderAnswerChips(
              itemEntries(
                st.attention.spellWorld.letters.map((item, i) => ({
                  label: `Letter ${i + 1}`,
                  item,
                }))
              )
            )
        : '',
    },
    {
      max: 3,
      score: scores ? scores.delayedRecall : '—',
      prompt:
        '“Earlier I told you the names of three things. Can you tell me what those were?”',
      responses: st
        ? renderAnswerChips(
            itemEntries([
              { label: 'Recall 1', item: st.delayedRecall.items[0] },
              { label: 'Recall 2', item: st.delayedRecall.items[1] },
              { label: 'Recall 3', item: st.delayedRecall.items[2] },
            ])
          )
        : '',
    },
    {
      max: 2,
      score: scores ? scores.naming : '—',
      prompt:
        'Show the patient two simple objects (e.g., wristwatch and pencil) and ask the patient to name them.',
      responses: st
        ? renderAnswerChips(
            itemEntries([
              {
                label: getNamingObject(st.naming.watchObject).label,
                item: st.naming.watch,
              },
              {
                label: getNamingObject(st.naming.pencilObject).label,
                item: st.naming.pencil,
              },
            ])
          )
        : '',
    },
    {
      max: 1,
      score: scores ? scores.repetition : '—',
      prompt: '“Repeat the phrase: ‘No ifs, ands, or buts.’”',
      responses: st
        ? renderAnswerChips([{ label: 'Repeated', item: st.repetition }].map((x) => ({
            label: x.label,
            response: x.item.response,
            mark: effectiveCorrect(x.item),
          })))
        : '',
    },
    {
      max: 3,
      score: scores ? scores.command : '—',
      prompt:
        '“Take the paper in your right hand, fold it in half, and put it on the floor.”',
      responses: st
        ? renderAnswerChips([
            {
              label: 'Right hand',
              response: st.command.tookPaper === true ? 'Done correctly' : st.command.tookPaper === false ? 'Incorrect' : '—',
              mark: st.command.tookPaper,
            },
            {
              label: 'Folded in half',
              response: st.command.foldedPaper === true ? 'Done correctly' : st.command.foldedPaper === false ? 'Incorrect' : '—',
              mark: st.command.foldedPaper,
            },
            {
              label: 'Put on floor',
              response: st.command.placedFloor === true ? 'Done correctly' : st.command.placedFloor === false ? 'Incorrect' : '—',
              mark: st.command.placedFloor,
            },
          ])
        : '',
    },
    {
      max: 1,
      score: scores ? scores.reading : '—',
      prompt:
        '“Please read this and do what it says.” (Written instruction is “CLOSE YOUR EYES.”)',
      responses: st
        ? renderAnswerChips([
            {
              label: 'Performed',
              response:
                st.reading.correct === true
                  ? st.reading.note
                    ? `Yes (${st.reading.note})`
                    : 'Yes'
                  : st.reading.correct === false
                    ? 'No'
                    : '—',
              mark: st.reading.correct,
            },
          ])
        : '',
    },
    {
      max: 1,
      score: scores ? scores.writing : '—',
      prompt:
        '“Make up and write a sentence about anything.” (This sentence must contain a noun and a verb.)',
      responses: st
        ? renderAnswerChips([
            {
              label: 'Sentence',
              response: st.writing.response,
              mark: effectiveCorrect(st.writing),
            },
          ])
        : '',
    },
    {
      max: 1,
      score: scores ? scores.copying : '—',
      prompt:
        '“Please copy this picture.” (All 10 angles must be present and two must intersect.)',
      responses: `
        <div class="copy-row">
          <div class="copy-box">
            <div class="copy-caption">Reference Figure</div>
            ${REFERENCE_PENTAGONS_SVG}
          </div>
          ${
            st?.copying.previewData
              ? `<div class="copy-box">
                  <div class="copy-caption">Patient Drawing</div>
                  <img src="${st.copying.previewData}" alt="Patient pentagon drawing" class="copy-img" />
                </div>`
              : ''
          }
          <div class="copy-status">
            ${itemBadge(st ? copyingEffective(st.copying) : null)}
            <span>${
              st?.copying.aiScore?.reason
                ? escapeHtml(st.copying.aiScore.reason)
                : st?.copying.manual !== null && st?.copying.manual !== undefined
                  ? st.copying.manual
                    ? 'Manual score: Pass (1/1)'
                    : 'Manual score: Fail (0/1)'
                  : 'Recorded'
            }</span>
          </div>
        </div>`,
    },
  ];

  const clinicalRows = DETAILS_FIELDS.map(
    (f) => `
      <div class="feat-item">
        <span class="feat-label">${escapeHtml(f.label)}</span>
        <span class="feat-val">${escapeHtml(formatDetailValue(f.name, data.details))}</span>
      </div>`
  ).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>CogniGuard MMSE &amp; Risk Screening Report</title>
  <style>
    @page {
      size: A4;
      margin: 12mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      margin: 0;
      padding: 18px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: ${isColor ? '#0f172a' : '#000000'};
      background: #ffffff;
      font-size: 11.5px;
      line-height: 1.4;
    }
    .report-shell {
      max-width: 820px;
      margin: 0 auto;
    }
    .brand-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: ${isColor ? 'linear-gradient(135deg, #0f172a, #1e3a8a)' : '#ffffff'};
      color: ${isColor ? '#ffffff' : '#000000'};
      padding: ${isColor ? '14px 18px' : '10px 14px'};
      border-radius: ${isColor ? '10px' : '0'};
      border: ${isColor ? 'none' : '1.5px solid #000000'};
      margin-bottom: 12px;
    }
    .brand-title {
      font-size: ${isColor ? '17px' : '16px'};
      font-weight: 700;
      letter-spacing: -0.01em;
      color: ${isColor ? '#ffffff' : '#000000'};
    }
    .brand-sub {
      font-size: ${isColor ? '11px' : '10.5px'};
      color: ${isColor ? '#bfdbfe' : '#222222'};
      margin-top: 2px;
    }
    .meta-row {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 8px;
      font-size: 12.5px;
      font-weight: 600;
      padding: 6px 2px;
      color: ${isColor ? '#0f172a' : '#000000'};
    }
    .meta-line {
      border-bottom: 1.5px solid ${isColor ? '#334155' : '#000000'};
      padding: 0 8px 2px 6px;
      min-width: 170px;
      display: inline-block;
      font-weight: 500;
    }
    .instructions {
      font-style: italic;
      font-weight: 600;
      color: ${isColor ? '#1e293b' : '#000000'};
      margin: 6px 0 10px;
      font-size: 11.5px;
    }
    table.mmse {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid ${isColor ? '#1e293b' : '#000000'};
      margin-bottom: 14px;
    }
    table.mmse th {
      background: ${isColor ? '#eff6ff' : '#ffffff'};
      color: ${isColor ? '#0f172a' : '#000000'};
      font-weight: 700;
      text-align: center;
      padding: 7px 8px;
      border: 1px solid ${isColor ? '#334155' : '#000000'};
      font-size: 11.5px;
    }
    table.mmse th.q-col {
      text-align: left;
    }
    table.mmse td {
      border: 1px solid ${isColor ? '#475569' : '#000000'};
      padding: 6px 8px;
      vertical-align: top;
      color: ${isColor ? '#0f172a' : '#000000'};
    }
    table.mmse td.num {
      text-align: center;
      font-weight: 400;
      width: 72px;
      vertical-align: middle;
      font-size: 12px;
    }
    table.mmse td.score-cell {
      background: ${isColor ? '#f8fafc' : '#ffffff'};
      color: ${isColor ? '#1d4ed8' : '#000000'};
      font-weight: 700;
    }
    table.mmse tr.total-row td {
      background: ${isColor ? '#0f172a' : '#ffffff'};
      color: ${isColor ? '#ffffff' : '#000000'};
      font-weight: 700;
      font-size: 12.5px;
      padding: 8px;
      border-top: 2px solid ${isColor ? '#0f172a' : '#000000'};
    }
    table.mmse tr.total-row td.num:first-child {
      font-weight: 400;
    }
    .q-prompt {
      color: ${isColor ? '#0f172a' : '#000000'};
      margin-bottom: 5px;
    }
    .resp-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 10px;
      margin-top: 4px;
    }
    .resp-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: transparent;
      border: none;
      padding: 2px 6px 2px 0;
      font-size: 10.5px;
    }
    .resp-label {
      color: ${isColor ? '#475569' : '#222222'};
      font-weight: 600;
    }
    .resp-val {
      color: ${isColor ? '#0f172a' : '#000000'};
    }
    .resp-empty {
      font-size: 10.5px;
      color: ${isColor ? '#64748b' : '#333333'};
      font-style: italic;
    }
    .badge {
      display: inline-block;
      padding: 1px 5px;
      border-radius: 3px;
      font-size: 9.5px;
      font-weight: 700;
      border: 1px solid ${isColor ? '#cbd5e1' : '#000000'};
      background: #ffffff;
      color: #000000;
    }
    .badge.pass {
      background: ${isColor ? '#d1fae5' : '#ffffff'};
      color: ${isColor ? '#047857' : '#000000'};
      border-color: ${isColor ? '#6ee7b7' : '#000000'};
    }
    .badge.fail {
      background: ${isColor ? '#ffe4e6' : '#ffffff'};
      color: ${isColor ? '#be123c' : '#000000'};
      border-color: ${isColor ? '#fda4af' : '#000000'};
    }
    .badge.pending {
      background: ${isColor ? '#e2e8f0' : '#ffffff'};
      color: ${isColor ? '#475569' : '#000000'};
      border-color: ${isColor ? '#cbd5e1' : '#000000'};
    }
    .copy-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      margin-top: 4px;
    }
    .copy-box {
      border: 1px solid ${isColor ? '#cbd5e1' : '#000000'};
      border-radius: ${isColor ? '6px' : '4px'};
      padding: 4px 8px;
      background: #ffffff;
      text-align: center;
    }
    .copy-caption {
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: ${isColor ? '#64748b' : '#000000'};
      margin-bottom: 2px;
      font-weight: 700;
    }
    .copy-img {
      max-width: 150px;
      max-height: 72px;
      object-fit: contain;
      display: block;
    }
    .copy-status {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 10.5px;
      color: ${isColor ? '#334155' : '#000000'};
      flex: 1;
      min-width: 140px;
    }
    .risk-card {
      border: 1.5px solid ${isColor ? '#cbd5e1' : '#000000'};
      border-radius: ${isColor ? '10px' : '4px'};
      padding: 12px 14px;
      background: ${isColor ? '#f8fafc' : '#ffffff'};
      margin-bottom: 10px;
      page-break-inside: avoid;
    }
    .risk-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 10px;
      padding-bottom: 8px;
      border-bottom: 1px solid ${isColor ? '#e2e8f0' : '#000000'};
    }
    .risk-title {
      font-size: 13px;
      font-weight: 700;
      color: ${isColor ? '#0f172a' : '#000000'};
    }
    .tier-badge {
      padding: 3px 10px;
      border-radius: ${isColor ? '999px' : '4px'};
      font-size: 11.5px;
      font-weight: 700;
      background: ${isColor ? tierColor.bg : '#ffffff'};
      color: ${isColor ? tierColor.text : '#000000'};
      border: 1.5px solid ${isColor ? tierColor.border : '#000000'};
    }
    .feat-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px 12px;
    }
    .feat-item {
      display: flex;
      justify-content: space-between;
      gap: 6px;
      font-size: 10.5px;
      background: #ffffff;
      border: 1px solid ${isColor ? '#e2e8f0' : '#444444'};
      border-radius: ${isColor ? '5px' : '3px'};
      padding: 4px 8px;
    }
    .feat-label {
      color: ${isColor ? '#475569' : '#222222'};
    }
    .feat-val {
      font-weight: 700;
      color: ${isColor ? '#0f172a' : '#000000'};
    }
    .disclaimer {
      border: 1px solid ${isColor ? '#fcd34d' : '#000000'};
      background: ${isColor ? '#fffbeb' : '#ffffff'};
      color: ${isColor ? '#92400e' : '#000000'};
      border-radius: ${isColor ? '8px' : '4px'};
      padding: 8px 12px;
      font-size: 10px;
      line-height: 1.45;
      page-break-inside: avoid;
    }
  </style>
</head>
<body>
  <div class="report-shell">
    <div class="brand-bar">
      <div>
        <div class="brand-title">CogniGuard — MMSE &amp; Alzheimer's Risk Screening Report</div>
        <div class="brand-sub">Cognitive Assessment &amp; Clinical Summary</div>
      </div>
    </div>

    <div class="meta-row">
      <div>Patient's Name: <span class="meta-line">${patientName ? escapeHtml(patientName) : '&nbsp;'}</span></div>
      <div>Date: <span class="meta-line">${escapeHtml(dateFormatted)}</span></div>
    </div>

    <p class="instructions">Instructions: Score one point for each correct response within each question or activity.</p>

    <table class="mmse">
      <thead>
        <tr>
          <th style="width: 78px;">Maximum Score</th>
          <th style="width: 78px;">Patient's Score</th>
          <th class="q-col">Questions &amp; Patient Responses</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <td class="num">${r.max}</td>
            <td class="num score-cell">${r.score}</td>
            <td>
              <div class="q-prompt">${r.prompt}</div>
              ${r.responses}
            </td>
          </tr>`
          )
          .join('')}
        <tr class="total-row">
          <td class="num">30</td>
          <td class="num">${totalScore}</td>
          <td>TOTAL MMSE SCORE</td>
        </tr>
      </tbody>
    </table>

    <div class="risk-card">
      <div class="risk-header">
        <div>
          <div class="risk-title">Offline ML Risk Assessment Summary</div>
          <div style="font-size: 11px; color: #475569; margin-top: 2px;">
            Calibrated Risk Probability: <strong>${riskPct}%</strong> · Classification:
            <strong>${data.result.prediction === 1 ? 'Elevated Risk Signal' : 'Within Baseline Range'}</strong>
          </div>
        </div>
        <span class="tier-badge">${escapeHtml(tier)} Risk</span>
      </div>
      <div class="feat-grid">
        <div class="feat-item">
          <span class="feat-label">MMSE Score</span>
          <span class="feat-val">${totalScore} / 30</span>
        </div>
        ${clinicalRows}
      </div>
    </div>

    <div class="disclaimer">
      <strong>Non-Diagnostic Screening Disclaimer:</strong> This report is generated 100% offline as an informational cognitive screening aid only and does not constitute a medical diagnosis. All scores and risk probabilities should be reviewed by a qualified healthcare professional alongside comprehensive clinical evaluation.
    </div>
  </div>
</body>
</html>`;
}

/**
 * Generates and directly downloads a crisp, multi-page A4 vector PDF report
 * matching the MMSE clinical form layout 100% offline using jsPDF.
 */
/**
 * Opens the self-contained HTML report in a new browser tab via Blob URL
 * for viewing 100% offline without triggering the print dialog.
 */
export function viewReport(data: ReportData): void {
  const html = buildReportHtml(data);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, '_blank');
  if (win) {
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  } else {
    URL.revokeObjectURL(url);
  }
}

/**
 * Opens the self-contained HTML report in a new browser tab via Blob URL
 * and triggers the native Print / Save as PDF dialog 100% offline.
 */
export async function downloadReportAsPdf(data: ReportData): Promise<void> {
  const html = buildReportHtml(data).replace(
    '</body>',
    '<script>window.addEventListener("load",function(){setTimeout(function(){window.focus();window.print();},250);});</script></body>'
  );
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, '_blank');
  if (!win) {
    URL.revokeObjectURL(url);
    downloadReportHtml(data);
    return;
  }
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/**
 * Downloads the exact self-contained HTML report offline as a local file.
 */
export function downloadReportHtml(data: ReportData): void {
  const html = buildReportHtml(data);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const dateSlug = (data.date ?? new Date()).toISOString().slice(0, 10);
  const a = document.createElement('a');
  a.href = url;
  a.download = `CogniGuard-MMSE-Report-${dateSlug}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
