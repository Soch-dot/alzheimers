import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { CopyingState } from '../../mmse/state';
import { useAssessmentMode } from '../../mmse/mode';
import { useI18n } from '../../i18n';
import {
  scoreDrawingImageOffline,
  scoreIntersectingPentagons,
  type PentagonScoreResult,
  type Point,
} from '../../mmse/pentagonScorer';
import { CheckIcon, XMarkIcon } from '../icons';

interface Q11CanvasAssessmentProps {
  copying: CopyingState;
  updateCopying: (patch: Partial<CopyingState>) => void;
}

const LOGICAL_WIDTH = 640;
const LOGICAL_HEIGHT = 380;

const ghostButtonClass =
  'px-4 py-1.5 rounded-lg text-sm font-semibold border border-white/10 bg-white/5 text-gray-300 transition-all duration-200 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed';

export const Q11CanvasAssessment: React.FC<Q11CanvasAssessmentProps> = ({
  copying,
  updateCopying,
}) => {
  const mode = useAssessmentMode();
  const { t } = useI18n();
  const isPatientOnly = mode === 'patient';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const [activeStroke, setActiveStroke] = useState<Point[] | null>(null);
  const [scoreResult, setScoreResult] = useState<PentagonScoreResult | null>(null);
  const [showManual, setShowManual] = useState(false);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [scanningPhoto, setScanningPhoto] = useState(false);

  const redrawCanvas = useCallback(
    (allStrokes: Point[][], current: Point[] | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

      // Subtle guide grid
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 40; x < LOGICAL_WIDTH; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, LOGICAL_HEIGHT);
        ctx.stroke();
      }
      for (let y = 40; y < LOGICAL_HEIGHT; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(LOGICAL_WIDTH, y);
        ctx.stroke();
      }
      ctx.restore();

      const drawStroke = (pts: Point[]) => {
        if (pts.length === 0) return;
        ctx.save();
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();
        ctx.restore();
      };

      allStrokes.forEach(drawStroke);
      if (current) drawStroke(current);
    },
    []
  );

  useEffect(() => {
    redrawCanvas(strokes, activeStroke);
  }, [strokes, activeStroke, redrawCanvas]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * LOGICAL_WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * LOGICAL_HEIGHT,
    };
  };

  const evaluateStrokes = useCallback(
    (nextStrokes: Point[][]) => {
      if (nextStrokes.length === 0) {
        setScoreResult(null);
        updateCopying({
          status: 'empty',
          aiScore: null,
          reviewRequired: false,
          reviewed: false,
          manual: null,
          errorKind: null,
          errorDetail: null,
        });
        return;
      }

      const res = scoreIntersectingPentagons(nextStrokes);
      const previewData = canvasRef.current?.toDataURL('image/png') ?? null;
      setScoreResult(res);
      updateCopying({
        status: 'assessed',
        previewData,
        aiScore: {
          correct: res.correct,
          confidence: res.confidence,
          reason: res.reason,
        },
        reviewRequired: res.reviewRequired,
        reviewed: false,
        manual: null,
        errorKind: null,
        errorDetail: null,
      });
    },
    [updateCopying]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getPoint(e);
    setActiveStroke([pt]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeStroke) return;
    const pt = getPoint(e);
    setActiveStroke((prev) => (prev ? [...prev, pt] : [pt]));
  };

  const finishStroke = () => {
    if (!activeStroke) return;
    const finalized = activeStroke.length >= 2 ? [...strokes, activeStroke] : strokes;
    setActiveStroke(null);
    setStrokes(finalized);
    evaluateStrokes(finalized);
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    const next = strokes.slice(0, -1);
    setStrokes(next);
    evaluateStrokes(next);
  };

  const handleClear = () => {
    setStrokes([]);
    setActiveStroke(null);
    setUploadedPreview(null);
    setScoreResult(null);
    setShowManual(false);
    if (uploadInputRef.current) uploadInputRef.current.value = '';
    evaluateStrokes([]);
  };

  const handlePhotoUpload = async (file: File | null) => {
    if (!file) return;
    setScanningPhoto(true);
    setShowManual(false);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Could not read image file.'));
        reader.readAsDataURL(file);
      });
      setUploadedPreview(dataUrl);
      setStrokes([]);
      setActiveStroke(null);
      const res = await scoreDrawingImageOffline(dataUrl);
      setScoreResult(res);
      updateCopying({
        status: 'assessed',
        previewData: dataUrl,
        previewName: file.name,
        aiScore: {
          correct: res.correct,
          confidence: res.confidence,
          reason: res.reason,
        },
        reviewRequired: res.reviewRequired,
        reviewed: false,
        manual: null,
        errorKind: null,
        errorDetail: null,
      });
    } finally {
      setScanningPhoto(false);
    }
  };

  const ai = copying.aiScore;
  const effective = copying.manual ?? ai?.correct ?? null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gray-400">
          Draw intersecting pentagons below (touch, stylus, or mouse)
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {!isPatientOnly && (
            <button
              type="button"
              onClick={() => uploadInputRef.current?.click()}
              disabled={scanningPhoto}
              className={ghostButtonClass}
            >
              {scanningPhoto ? 'Scanning…' : '📷 Camera / Photo'}
            </button>
          )}
          <button
            type="button"
            onClick={handleUndo}
            disabled={strokes.length === 0 || Boolean(uploadedPreview)}
            className={ghostButtonClass}
          >
            Undo
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={strokes.length === 0 && !uploadedPreview}
            className={ghostButtonClass}
          >
            Clear
          </button>
        </div>
        {!isPatientOnly && (
          <input
            ref={uploadInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => void handlePhotoUpload(e.target.files?.[0] ?? null)}
          />
        )}
      </div>

      {uploadedPreview ? (
        <div className="rounded-xl border border-white/15 bg-gray-950/80 overflow-hidden p-3 flex flex-col items-center gap-2">
          <img
            src={uploadedPreview}
            alt="Uploaded patient drawing"
            className="max-h-72 w-auto object-contain rounded-lg"
          />
          <p className="text-xs text-gray-400">Scanned locally offline from uploaded photo</p>
        </div>
      ) : (
        <div className="rounded-xl border border-white/15 bg-gray-950/80 overflow-hidden shadow-inner">
          <canvas
            ref={canvasRef}
            width={LOGICAL_WIDTH}
            height={LOGICAL_HEIGHT}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishStroke}
            onPointerCancel={finishStroke}
            style={{ touchAction: 'none' }}
            className="w-full h-auto block cursor-crosshair select-none"
          />
        </div>
      )}

      {!isPatientOnly && !ai && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => setShowManual((v) => !v)}
            className="text-xs text-gray-500 hover:text-white transition-colors"
          >
            {showManual ? 'Hide manual score' : 'Scored on paper? Enter manual score'}
          </button>
          {showManual && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateCopying({ status: 'assessed', manual: true, reviewed: true })}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  copying.manual === true
                    ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                }`}
              >
                {t('mmse.pass')}
              </button>
              <button
                type="button"
                onClick={() => updateCopying({ status: 'assessed', manual: false, reviewed: true })}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  copying.manual === false
                    ? 'bg-rose-500/20 border-rose-400/40 text-rose-300'
                    : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                }`}
              >
                {t('mmse.fail')}
              </button>
            </div>
          )}
        </div>
      )}

      {isPatientOnly && ai && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 flex items-center gap-2 text-sm text-emerald-200">
          <CheckIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Drawing recorded</span>
        </div>
      )}

      {!isPatientOnly && ai && (
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-base font-semibold inline-flex items-center gap-1.5 ${
                effective ? 'text-emerald-300' : 'text-rose-300'
              }`}
            >
              {effective ? <CheckIcon className="w-4.5 h-4.5 shrink-0" aria-hidden="true" /> : <XMarkIcon className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />}
              {effective ? 'Pass — Intersecting Pentagons' : 'Fail — Criteria Not Met'}
            </span>
            <span className="text-sm font-semibold text-white">
              Score: {effective ? '1' : '0'} / 1
            </span>
          </div>

          <p className="text-sm text-gray-300">{ai.reason}</p>

          {scoreResult && (
            <p className="text-xs text-gray-500">
              Polygons: {scoreResult.details.polygonCount} · Sides:{' '}
              {scoreResult.details.vertexCounts.length > 0
                ? scoreResult.details.vertexCounts.join(' & ')
                : '—'}{' '}
              · Overlap vertices: {scoreResult.details.overlapVertices}
            </p>
          )}

          {copying.reviewRequired && !copying.reviewed ? (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => updateCopying({ reviewed: true })}
                className="px-4 py-1.5 rounded-lg text-sm font-semibold border border-emerald-400/30 bg-emerald-500/10 text-emerald-300 transition-all duration-200 hover:bg-emerald-500/20"
              >
                Accept offline result
              </button>
              <button
                type="button"
                onClick={() => setShowManual((v) => !v)}
                className={ghostButtonClass}
              >
                Override
              </button>
            </div>
          ) : (
            <div>
              {copying.manual !== null ? (
                <p className="text-xs text-gray-400">
                  Examiner override:{' '}
                  <span className={copying.manual ? 'text-emerald-300' : 'text-rose-300'}>
                    {copying.manual ? 'Pass (1/1)' : 'Fail (0/1)'}
                  </span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowManual((v) => !v)}
                  className="text-sm text-gray-500 hover:text-white transition-colors"
                >
                  {showManual ? 'Hide override' : 'Review / Override'}
                </button>
              )}

              {showManual && (
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs text-gray-500">Manual score:</span>
                  <button
                    type="button"
                    onClick={() => updateCopying({ manual: true, reviewed: true })}
                    className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 border ${
                      copying.manual === true
                        ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Pass (1)
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCopying({ manual: false, reviewed: true })}
                    className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 border ${
                      copying.manual === false
                        ? 'bg-rose-500/20 border-rose-400/40 text-rose-300'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Fail (0)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
