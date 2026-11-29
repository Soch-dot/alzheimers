import type { AssessmentHistoryEntry } from './history';

const HISTORY_KEY = 'cogniguard_assessment_history_v1';

function triggerBlobDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function escapeCsv(val: string | number | undefined | null): string {
  const s = val === undefined || val === null ? '' : String(val);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadHistoryCsv(entries: AssessmentHistoryEntry[]): void {
  const headers = [
    'ID',
    'Timestamp',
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
    'MMSE',
    'RiskProbabilityPct',
    'RiskLevel',
  ];
  const rows = entries.map((e) =>
    [
      e.id,
      e.timestamp,
      e.patientName ?? 'Anonymous',
      e.input.Age,
      e.input.EducationLevel,
      e.input.FamilyHistoryAlzheimers,
      e.input.MemoryComplaints,
      e.input.BehavioralProblems,
      e.input.SleepQuality,
      e.input.PhysicalActivity,
      e.input.FunctionalAssessment,
      e.input.ADL,
      e.mmseScore,
      (e.result.probability * 100).toFixed(1),
      e.result.riskLevel,
    ]
      .map(escapeCsv)
      .join(',')
  );

  const csv = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  triggerBlobDownload(
    csv,
    `cogniguard-history-${new Date().toISOString().slice(0, 10)}.csv`,
    'text/csv;charset=utf-8'
  );
}

export function downloadClinicalReportHtml(entries: AssessmentHistoryEntry[]): void {
  const latest = entries[0];
  if (!latest) return;
  const riskPct = (latest.result.probability * 100).toFixed(1);
  const tierColor =
    latest.result.riskLevel === 'Low'
      ? '#047857'
      : latest.result.riskLevel === 'Moderate'
      ? '#b45309'
      : '#be123c';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>CogniGuard Clinical Report</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; margin: 0; padding: 32px; background: #f8fafc; }
  .card { max-width: 820px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; border-radius: 16px; padding: 32px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
  h1 { margin: 0 0 6px; font-size: 24px; }
  .meta { color: #475569; font-size: 13px; margin-bottom: 24px; }
  .badge { display: inline-block; padding: 6px 14px; border-radius: 999px; font-weight: 700; color: #fff; background: ${tierColor}; font-size: 14px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 20px; }
  .item { background: #f1f5f9; padding: 12px 14px; border-radius: 10px; display: flex; justify-content: space-between; font-size: 14px; }
  .footer { margin-top: 28px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; }
  @media print { body { background: #fff; padding: 0; } .card { border: none; box-shadow: none; } .no-print { display: none; } }
</style>
</head>
<body>
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div>
        <h1>CogniGuard Offline Clinical Screening Report</h1>
        <div class="meta">Patient: <strong>${escapeHtml(latest.patientName || 'Anonymous')}</strong> · Date: ${escapeHtml(new Date(latest.timestamp).toLocaleString())}</div>
      </div>
      <button class="no-print" onclick="window.print()" style="padding:10px 16px;border-radius:10px;border:none;background:#2563eb;color:#fff;font-weight:600;cursor:pointer;">Print / Save as PDF</button>
    </div>
    <div style="margin: 16px 0; display:flex; align-items:center; gap:16px; flex-wrap:wrap;">
      <span class="badge">${escapeHtml(latest.result.riskLevel)} Risk (${riskPct}%)</span>
      <span style="font-size:16px;font-weight:700;">MMSE Score: ${latest.mmseScore} / 30</span>
    </div>
    <div class="grid">
      <div class="item"><span>Age</span><strong>${latest.input.Age} yrs</strong></div>
      <div class="item"><span>Education Level</span><strong>${latest.input.EducationLevel} / 3</strong></div>
      <div class="item"><span>Family History</span><strong>${latest.input.FamilyHistoryAlzheimers ? 'Yes' : 'No'}</strong></div>
      <div class="item"><span>Memory Complaints</span><strong>${latest.input.MemoryComplaints ? 'Yes' : 'No'}</strong></div>
      <div class="item"><span>Behavioral Problems</span><strong>${latest.input.BehavioralProblems ? 'Yes' : 'No'}</strong></div>
      <div class="item"><span>Sleep Quality</span><strong>${latest.input.SleepQuality} / 10</strong></div>
      <div class="item"><span>Physical Activity</span><strong>${latest.input.PhysicalActivity} hrs/wk</strong></div>
      <div class="item"><span>Functional Assessment</span><strong>${latest.input.FunctionalAssessment} / 10</strong></div>
      <div class="item"><span>Activities of Daily Living (ADL)</span><strong>${latest.input.ADL} / 10</strong></div>
    </div>
    <div class="footer">
      <strong>Non-Diagnostic Screening Disclaimer:</strong> Generated 100% offline on-device. This tool is an informational cognitive screening aid and not a medical diagnosis.
    </div>
  </div>
</body>
</html>`;

  triggerBlobDownload(
    html,
    `cogniguard-report-${new Date().toISOString().slice(0, 10)}.html`,
    'text/html;charset=utf-8'
  );
}

export function downloadJsonBackup(entries: AssessmentHistoryEntry[]): void {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    entries,
  };
  triggerBlobDownload(
    JSON.stringify(payload, null, 2),
    `cogniguard-backup-${new Date().toISOString().slice(0, 10)}.json`,
    'application/json;charset=utf-8'
  );
}

export async function restoreJsonBackup(file: File): Promise<AssessmentHistoryEntry[]> {
  const text = await file.text();
  const parsed: unknown = JSON.parse(text);
  const rawList = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object' && Array.isArray((parsed as { entries?: unknown }).entries)
    ? (parsed as { entries: unknown[] }).entries
    : null;

  if (!rawList) {
    throw new Error('Invalid backup format');
  }

  const valid = rawList.filter(
    (item): item is AssessmentHistoryEntry =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as AssessmentHistoryEntry).id === 'string' &&
      typeof (item as AssessmentHistoryEntry).timestamp === 'string' &&
      typeof (item as AssessmentHistoryEntry).mmseScore === 'number' &&
      typeof (item as AssessmentHistoryEntry).result?.probability === 'number' &&
      ((item as AssessmentHistoryEntry).result?.riskLevel === 'Low' ||
        (item as AssessmentHistoryEntry).result?.riskLevel === 'Moderate' ||
        (item as AssessmentHistoryEntry).result?.riskLevel === 'High') &&
      typeof (item as AssessmentHistoryEntry).input === 'object' &&
      (item as AssessmentHistoryEntry).input !== null &&
      typeof (item as AssessmentHistoryEntry).input.Age === 'number' &&
      typeof (item as AssessmentHistoryEntry).input.FunctionalAssessment === 'number' &&
      typeof (item as AssessmentHistoryEntry).input.ADL === 'number'
  );

  localStorage.setItem(HISTORY_KEY, JSON.stringify(valid));
  return valid;
}
