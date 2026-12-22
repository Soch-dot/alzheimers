import React, { useEffect, useRef, useState } from 'react';
import { buildReportHtml, type PdfTheme, type ReportData } from '../mmse/reportPdf';
import { CloseIcon } from './icons';

interface ReportPreviewModalProps {
  open: boolean;
  data: ReportData | null;
  initialTheme?: PdfTheme;
  title?: string;
  onClose: () => void;
}

export const ReportPreviewModal: React.FC<ReportPreviewModalProps> = ({
  open,
  data,
  initialTheme = 'color',
  title = 'Report Review',
  onClose,
}) => {
  const [theme, setTheme] = useState<PdfTheme>(initialTheme);
  const frameRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    setTheme(initialTheme);
  }, [initialTheme, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !data) return null;

  const html = buildReportHtml({ ...data, pdfTheme: theme });

  return (
    <div
      className="fixed inset-0 z-[60] cg-overlay flex items-center justify-center p-2 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Report Review"
    >
      <div className="w-full max-w-4xl h-[90vh] cg-card rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b-2 border-current/10 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-extrabold">{title}</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme('color')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors ${
                theme === 'color' ? 'cg-option-active' : 'cg-option'
              }`}
            >
              Color
            </button>
            <button
              type="button"
              onClick={() => setTheme('bw')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors ${
                theme === 'bw' ? 'cg-option-active' : 'cg-option'
              }`}
            >
              B&amp;W
            </button>
            <button
              type="button"
              onClick={() => {
                const win = frameRef.current?.contentWindow;
                if (win) {
                  win.focus();
                  win.print();
                }
              }}
              className="cg-btn-primary px-3.5 py-1.5 rounded-xl text-xs font-extrabold"
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cg-btn-secondary px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5"
            >
              <CloseIcon className="w-3.5 h-3.5" aria-hidden="true" />
              Close
            </button>
          </div>
        </div>
        <div className="flex-1 bg-white">
          <iframe
            ref={frameRef}
            title="MMSE Report Preview"
            srcDoc={html}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
