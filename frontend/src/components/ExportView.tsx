import React, { useRef, useState } from 'react';
import type { AssessmentHistoryEntry } from '../mmse/history';
import {
  downloadClinicalReportHtml,
  downloadHistoryCsv,
  downloadJsonBackup,
  restoreJsonBackup,
} from '../mmse/offlineExport';
import { useI18n } from '../i18n';

interface ExportViewProps {
  entries: AssessmentHistoryEntry[];
  onRestored: (next: AssessmentHistoryEntry[]) => void;
}

export const ExportView: React.FC<ExportViewProps> = ({ entries, onRestored }) => {
  const { t } = useI18n();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleRestore = async (file: File | null) => {
    if (!file) return;
    try {
      const next = await restoreJsonBackup(file);
      onRestored(next);
      setIsError(false);
      setStatusMsg(t('export.restoredCount', { count: next.length }));
    } catch {
      setIsError(true);
      setStatusMsg(t('export.invalidBackup'));
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const hasData = entries.length > 0;

  return (
    <div className="cg-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5">
      <div>
        <h2 className="text-2xl font-bold">{t('export.title')}</h2>
        <p className="text-sm cg-text-muted mt-1">{t('export.subtitle')}</p>
      </div>

      {!hasData && (
        <div className="cg-subtle rounded-xl p-4 text-sm font-medium">
          {t('export.noData')}
        </div>
      )}

      {statusMsg && (
        <div
          className={`cg-subtle rounded-xl p-4 text-sm font-semibold ${
            isError ? 'border-l-4 border-l-rose-500' : 'border-l-4 border-l-emerald-500'
          }`}
        >
          {statusMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          disabled={!hasData}
          onClick={() => downloadClinicalReportHtml(entries)}
          className="cg-option min-h-[88px] text-left rounded-2xl p-5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <p className="text-base font-bold">{t('export.htmlReport')}</p>
          <p className="text-xs sm:text-sm cg-text-muted mt-1">{t('export.htmlReportDesc')}</p>
        </button>

        <button
          type="button"
          disabled={!hasData}
          onClick={() => downloadHistoryCsv(entries)}
          className="cg-option min-h-[88px] text-left rounded-2xl p-5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <p className="text-base font-bold">{t('export.csvHistory')}</p>
          <p className="text-xs sm:text-sm cg-text-muted mt-1">{t('export.csvHistoryDesc')}</p>
        </button>

        <button
          type="button"
          disabled={!hasData}
          onClick={() => downloadJsonBackup(entries)}
          className="cg-option min-h-[88px] text-left rounded-2xl p-5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <p className="text-base font-bold">{t('export.jsonBackup')}</p>
          <p className="text-xs sm:text-sm cg-text-muted mt-1">{t('export.jsonBackupDesc')}</p>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="cg-option min-h-[88px] text-left rounded-2xl p-5"
        >
          <p className="text-base font-bold">{t('export.jsonRestore')}</p>
          <p className="text-xs sm:text-sm cg-text-muted mt-1">{t('export.jsonRestoreDesc')}</p>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(e) => void handleRestore(e.target.files?.[0] ?? null)}
      />
    </div>
  );
};
