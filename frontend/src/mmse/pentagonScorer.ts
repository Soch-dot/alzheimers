export interface Point {
  x: number;
  y: number;
}

export interface PentagonScoreResult {
  correct: boolean;
  score: 0 | 1;
  confidence: number;
  reason: string;
  reviewRequired: boolean;
  details: {
    polygonCount: number;
    vertexCounts: number[];
    intersectionPoints: number;
    overlapVertices: number;
  };
}

function dist(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function strokeLength(pts: Point[]): number {
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += dist(pts[i - 1], pts[i]);
  }
  return len;
}

function bboxDiagonal(pts: Point[]): number {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of pts) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  return Math.hypot(maxX - minX, maxY - minY);
}

/**
 * Perpendicular distance from point `p` to segment `a`-`b`.
 */
function perpendicularDistance(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return dist(p, a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  return dist(p, { x: a.x + t * dx, y: a.y + t * dy });
}

/**
 * Ramer–Douglas–Peucker (RDP) polyline simplification.
 */
export function rdpSimplify(points: Point[], epsilon: number): Point[] {
  if (points.length <= 2) return points.slice();

  let maxDist = 0;
  let maxIdx = 0;
  const first = points[0];
  const last = points[points.length - 1];

  for (let i = 1; i < points.length - 1; i++) {
    const d = perpendicularDistance(points[i], first, last);
    if (d > maxDist) {
      maxDist = d;
      maxIdx = i;
    }
  }

  if (maxDist > epsilon) {
    const left = rdpSimplify(points.slice(0, maxIdx + 1), epsilon);
    const right = rdpSimplify(points.slice(maxIdx), epsilon);
    return [...left.slice(0, -1), ...right];
  }
  return [first, last];
}

/**
 * Merge strokes whose endpoints are within `closeThreshold` px so users can
 * draw a pentagon in either 1 continuous stroke or multiple connected strokes.
 */
function mergeNearbyStrokes(strokes: Point[][], closeThreshold: number): Point[][] {
  const valid = strokes.filter((s) => s.length >= 2 && strokeLength(s) >= 12);
  if (valid.length <= 1) return valid.map((s) => s.slice());

  const remaining = valid.map((s) => s.slice());
  const merged: Point[][] = [];

  while (remaining.length > 0) {
    let current = remaining.shift()!;
    let changed = true;

    while (changed) {
      changed = false;
      const curStart = current[0];
      const curEnd = current[current.length - 1];

      // If already closed onto itself, stop merging into this polygon
      if (current.length >= 4 && dist(curStart, curEnd) <= closeThreshold && strokeLength(current) > 60) {
        break;
      }

      for (let i = 0; i < remaining.length; i++) {
        const cand = remaining[i];
        const cStart = cand[0];
        const cEnd = cand[cand.length - 1];

        if (dist(curEnd, cStart) <= closeThreshold) {
          current = [...current, ...cand];
          remaining.splice(i, 1);
          changed = true;
          break;
        }
        if (dist(curEnd, cEnd) <= closeThreshold) {
          current = [...current, ...cand.slice().reverse()];
          remaining.splice(i, 1);
          changed = true;
          break;
        }
        if (dist(curStart, cEnd) <= closeThreshold) {
          current = [...cand, ...current];
          remaining.splice(i, 1);
          changed = true;
          break;
        }
        if (dist(curStart, cStart) <= closeThreshold) {
          current = [...cand.slice().reverse(), ...current];
          remaining.splice(i, 1);
          changed = true;
          break;
        }
      }
    }

    merged.push(current);
  }

  return merged;
}

/**
 * Extract simplified closed polygon vertices from a raw stroke.
 * Auto-closes endpoints if within `closeThreshold` px.
 */
function extractPolygonVertices(
  stroke: Point[],
  closeThreshold = 18
): { vertices: Point[]; closed: boolean } {
  if (stroke.length < 3) return { vertices: [], closed: false };

  const first = stroke[0];
  const last = stroke[stroke.length - 1];
  const gap = dist(first, last);
  const closed = gap <= closeThreshold;

  const working = closed ? [...stroke, first] : stroke.slice();
  const diag = bboxDiagonal(working);
  const epsilon = Math.max(8, diag * 0.055);
  let simplified = rdpSimplify(working, epsilon);

  // Remove closing duplicate vertex
  if (simplified.length > 1 && dist(simplified[0], simplified[simplified.length - 1]) <= closeThreshold) {
    simplified = simplified.slice(0, -1);
  }

  // Merge consecutive vertices that are too close
  const deduped: Point[] = [];
  for (const p of simplified) {
    if (deduped.length === 0 || dist(deduped[deduped.length - 1], p) > 10) {
      deduped.push(p);
    }
  }
  if (deduped.length > 2 && dist(deduped[0], deduped[deduped.length - 1]) <= 10) {
    deduped.pop();
  }

  return { vertices: deduped, closed };
}

/**
 * Ray-casting point-in-polygon test.
 */
function pointInPolygon(pt: Point, poly: Point[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;

    const intersect =
      yi > pt.y !== yj > pt.y &&
      pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Segment-segment intersection between AB and CD.
 */
function segmentIntersection(a: Point, b: Point, c: Point, d: Point): Point | null {
  const rX = b.x - a.x;
  const rY = b.y - a.y;
  const sX = d.x - c.x;
  const sY = d.y - c.y;

  const denom = rX * sY - rY * sX;
  if (Math.abs(denom) < 1e-9) return null;

  const u = ((c.x - a.x) * rY - (c.y - a.y) * rX) / denom;
  const t = ((c.x - a.x) * sY - (c.y - a.y) * sX) / denom;

  if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
    return { x: a.x + t * rX, y: a.y + t * rY };
  }
  return null;
}

function deduplicatePoints(pts: Point[], minDist = 6): Point[] {
  const out: Point[] = [];
  for (const p of pts) {
    if (!out.some((q) => dist(p, q) < minDist)) {
      out.push(p);
    }
  }
  return out;
}

/**
 * Score an MMSE Q11 intersecting pentagons drawing 100% offline.
 * Checks for:
 *  - 2 closed polygons (endpoint auto-closing within ~18px)
 *  - ~5 sides each (4-6 vertices after RDP simplification, 5 ideal)
 *  - Polygon intersection forming a ~4-sided overlap region
 */
export function scoreIntersectingPentagons(
  strokes: Point[][],
  closeThreshold = 18
): PentagonScoreResult {
  if (strokes.length === 0) {
    return {
      correct: false,
      score: 0,
      confidence: 1,
      reason: 'No drawing detected. Draw two intersecting 5-sided pentagons.',
      reviewRequired: false,
      details: { polygonCount: 0, vertexCounts: [], intersectionPoints: 0, overlapVertices: 0 },
    };
  }

  const merged = mergeNearbyStrokes(strokes, closeThreshold);
  const extracted = merged.map((s) => extractPolygonVertices(s, closeThreshold));
  const polygons = extracted.filter((e) => e.vertices.length >= 3);
  const vertexCounts = polygons.map((p) => p.vertices.length);

  if (polygons.length < 2) {
    return {
      correct: false,
      score: 0,
      confidence: 0.9,
      reason: `Detected ${polygons.length} polygon(s); expected 2 intersecting pentagons.`,
      reviewRequired: false,
      details: {
        polygonCount: polygons.length,
        vertexCounts,
        intersectionPoints: 0,
        overlapVertices: 0,
      },
    };
  }

  // Use the two largest polygons by bounding-box diagonal
  const sorted = [...polygons].sort(
    (a, b) => bboxDiagonal(b.vertices) - bboxDiagonal(a.vertices)
  );
  const polyA = sorted[0].vertices;
  const polyB = sorted[1].vertices;
  const closedA = sorted[0].closed;
  const closedB = sorted[1].closed;

  const isPentagonLike = (n: number) => n >= 4 && n <= 6;
  const bothPentagonLike = isPentagonLike(polyA.length) && isPentagonLike(polyB.length);
  const exactPentagons = polyA.length === 5 && polyB.length === 5;

  // Compute all edge-edge intersections
  const edgeIntersections: Point[] = [];
  for (let i = 0; i < polyA.length; i++) {
    const a1 = polyA[i];
    const a2 = polyA[(i + 1) % polyA.length];
    for (let j = 0; j < polyB.length; j++) {
      const b1 = polyB[j];
      const b2 = polyB[(j + 1) % polyB.length];
      const hit = segmentIntersection(a1, a2, b1, b2);
      if (hit) edgeIntersections.push(hit);
    }
  }

  const uniqueCrossings = deduplicatePoints(edgeIntersections, 6);
  const insideA = polyA.filter((p) => pointInPolygon(p, polyB));
  const insideB = polyB.filter((p) => pointInPolygon(p, polyA));
  const overlapPts = deduplicatePoints([...uniqueCrossings, ...insideA, ...insideB], 6);

  const hasOverlap = uniqueCrossings.length >= 2;
  const fourSidedOverlap = overlapPts.length >= 3 && overlapPts.length <= 5;

  if (!bothPentagonLike) {
    return {
      correct: false,
      score: 0,
      confidence: 0.85,
      reason: `Detected shapes with ${polyA.length} and ${polyB.length} sides; expected two 5-sided pentagons.`,
      reviewRequired: false,
      details: {
        polygonCount: polygons.length,
        vertexCounts: [polyA.length, polyB.length],
        intersectionPoints: uniqueCrossings.length,
        overlapVertices: overlapPts.length,
      },
    };
  }

  if (!hasOverlap) {
    return {
      correct: false,
      score: 0,
      confidence: 0.9,
      reason: 'Two pentagons detected, but they do not intersect.',
      reviewRequired: false,
      details: {
        polygonCount: polygons.length,
        vertexCounts: [polyA.length, polyB.length],
        intersectionPoints: uniqueCrossings.length,
        overlapVertices: overlapPts.length,
      },
    };
  }

  if (!fourSidedOverlap) {
    return {
      correct: false,
      score: 0,
      confidence: 0.65,
      reason: `Pentagons intersect (${overlapPts.length} overlap vertices), but a 4-sided overlap was not clearly formed.`,
      reviewRequired: true,
      details: {
        polygonCount: polygons.length,
        vertexCounts: [polyA.length, polyB.length],
        intersectionPoints: uniqueCrossings.length,
        overlapVertices: overlapPts.length,
      },
    };
  }

  const confidence = exactPentagons && closedA && closedB && overlapPts.length === 4 ? 0.95 : 0.82;
  return {
    correct: true,
    score: 1,
    confidence,
    reason: `Two intersecting pentagons detected (${polyA.length} & ${polyB.length} sides, ${overlapPts.length}-sided overlap).`,
    reviewRequired: confidence < 0.7,
    details: {
      polygonCount: polygons.length,
      vertexCounts: [polyA.length, polyB.length],
      intersectionPoints: uniqueCrossings.length,
      overlapVertices: overlapPts.length,
    },
  };
}

/**
 * 100% offline image scanner for uploaded Q11 paper-drawing photos.
 * Uses adaptive thresholding + flood-fill region counting:
 *  - 2 intersecting pentagons enclose 3 distinct white regions (2 outer lobes + 1 overlap).
 *  - 2 separate shapes enclose 2 regions; 1 shape encloses 1 region.
 */
export async function scoreDrawingImageOffline(
  imageDataUrl: string
): Promise<PentagonScoreResult> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not decode uploaded image.'));
    el.src = imageDataUrl;
  });

  const maxDim = 280;
  const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
  const w = Math.max(40, Math.round((img.width || maxDim) * scale));
  const h = Math.max(40, Math.round((img.height || maxDim) * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      correct: false,
      score: 0,
      confidence: 0,
      reason: 'Canvas context unavailable for offline scan.',
      reviewRequired: true,
      details: { polygonCount: 0, vertexCounts: [], intersectionPoints: 0, overlapVertices: 0 },
    };
  }

  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);
  const n = w * h;
  const gray = new Float32Array(n);
  let sum = 0;

  for (let i = 0; i < n; i++) {
    const idx = i * 4;
    const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
    gray[i] = lum;
    sum += lum;
  }

  const mean = sum / n;
  let varSum = 0;
  for (let i = 0; i < n; i++) {
    const diff = gray[i] - mean;
    varSum += diff * diff;
  }
  const std = Math.sqrt(varSum / n);
  const threshold = Math.max(40, Math.min(mean - 0.75 * std, mean - 15));

  // Binary ink mask (1 = ink, 0 = paper)
  const ink = new Uint8Array(n);
  let inkCount = 0;
  for (let i = 0; i < n; i++) {
    if (gray[i] < threshold) {
      ink[i] = 1;
      inkCount++;
    }
  }

  const inkRatio = inkCount / n;
  if (inkRatio < 0.003) {
    return {
      correct: false,
      score: 0,
      confidence: 0.95,
      reason: 'No drawing ink detected in uploaded photo.',
      reviewRequired: false,
      details: { polygonCount: 0, vertexCounts: [], intersectionPoints: 0, overlapVertices: 0 },
    };
  }
  if (inkRatio > 0.65) {
    return {
      correct: false,
      score: 0,
      confidence: 0.5,
      reason: 'Photo appears too dark or low-contrast for automatic scan; please review manually.',
      reviewRequired: true,
      details: { polygonCount: 0, vertexCounts: [], intersectionPoints: 0, overlapVertices: 0 },
    };
  }

  // Dilate ink by 1px to bridge tiny anti-aliased pen gaps
  const dilated = new Uint8Array(ink);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (ink[p]) {
        dilated[p - 1] = 1;
        dilated[p + 1] = 1;
        dilated[p - w] = 1;
        dilated[p + w] = 1;
      }
    }
  }

  // Flood-fill paper (0) from image borders to separate outer background from enclosed holes
  const visited = new Uint8Array(n);
  const queue = new Int32Array(n);
  let head = 0;
  let tail = 0;

  const pushSeed = (idx: number) => {
    if (!dilated[idx] && !visited[idx]) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    pushSeed(x);
    pushSeed((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    pushSeed(y * w);
    pushSeed(y * w + (w - 1));
  }

  while (head < tail) {
    const cur = queue[head++];
    const cx = cur % w;
    const cy = (cur - cx) / w;
    if (cx > 0) pushSeed(cur - 1);
    if (cx < w - 1) pushSeed(cur + 1);
    if (cy > 0) pushSeed(cur - w);
    if (cy < h - 1) pushSeed(cur + w);
  }

  // Count significant enclosed regions (holes >= 0.4% of image area)
  const minHolePixels = Math.max(25, Math.round(n * 0.004));
  const holeAreas: number[] = [];

  for (let i = 0; i < n; i++) {
    if (!dilated[i] && !visited[i]) {
      let area = 0;
      head = 0;
      tail = 0;
      visited[i] = 1;
      queue[tail++] = i;
      while (head < tail) {
        const cur = queue[head++];
        area++;
        const cx = cur % w;
        const cy = (cur - cx) / w;
        if (cx > 0) pushSeed(cur - 1);
        if (cx < w - 1) pushSeed(cur + 1);
        if (cy > 0) pushSeed(cur - w);
        if (cy < h - 1) pushSeed(cur + w);
      }
      if (area >= minHolePixels) {
        holeAreas.push(area);
      }
    }
  }

  if (holeAreas.length >= 3) {
    return {
      correct: true,
      score: 1,
      confidence: holeAreas.length === 3 ? 0.85 : 0.72,
      reason: `Offline photo scan detected ${holeAreas.length} enclosed regions (2 intersecting polygons with overlap).`,
      reviewRequired: holeAreas.length !== 3,
      details: {
        polygonCount: 2,
        vertexCounts: [5, 5],
        intersectionPoints: 2,
        overlapVertices: 4,
      },
    };
  }

  if (holeAreas.length === 2) {
    return {
      correct: false,
      score: 0,
      confidence: 0.75,
      reason: 'Offline photo scan detected 2 separate closed shapes without a clear overlap region.',
      reviewRequired: true,
      details: {
        polygonCount: 2,
        vertexCounts: [5, 5],
        intersectionPoints: 0,
        overlapVertices: 0,
      },
    };
  }

  return {
    correct: false,
    score: 0,
    confidence: 0.65,
    reason: `Offline photo scan detected ${holeAreas.length} enclosed region(s); expected 2 intersecting pentagons.`,
    reviewRequired: true,
    details: {
      polygonCount: holeAreas.length,
      vertexCounts: [],
      intersectionPoints: 0,
      overlapVertices: 0,
    },
  };
}
