import React, { useEffect, useRef, useState } from 'react';
import { buildReportHtml, type PdfTheme, type ReportData } from '../mmse/reportPdf';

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
      className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Report Review"
    >
      <div className="w-full max-w-4xl h-[90vh] bg-gray-950 border border-white/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-white">{title}</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme('color')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                theme === 'color'
                  ? 'bg-blue-500/20 border-blue-400/50 text-blue-300'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
              }`}
            >
              Color
            </button>
            <button
              type="button"
              onClick={() => setTheme('bw')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                theme === 'bw'
                  ? 'bg-white/20 border-white/40 text-white'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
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
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white hover:from-blue-500 hover:to-blue-400 transition-all"
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
            >
              ✕ Close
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
