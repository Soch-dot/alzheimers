import { describe, expect, it } from 'vitest';
import { scoreIntersectingPentagons, type Point } from './pentagonScorer';

function makePentagon(cx: number, cy: number, r: number): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + i * ((2 * Math.PI) / 5);
    pts.push({ x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) });
  }
  pts.push({ ...pts[0] });
  return pts;
}

describe('scoreIntersectingPentagons', () => {
  it('passes for two intersecting 5-sided pentagons', () => {
    const p1 = makePentagon(200, 180, 90);
    const p2 = makePentagon(310, 180, 90);
    const res = scoreIntersectingPentagons([p1, p2]);
    expect(res.correct).toBe(true);
    expect(res.score).toBe(1);
    expect(res.details.polygonCount).toBe(2);
    expect(res.details.overlapVertices).toBeGreaterThanOrEqual(3);
  });

  it('fails for two separated non-intersecting pentagons', () => {
    const p1 = makePentagon(120, 180, 70);
    const p2 = makePentagon(450, 180, 70);
    const res = scoreIntersectingPentagons([p1, p2]);
    expect(res.correct).toBe(false);
    expect(res.score).toBe(0);
  });

  it('fails for empty strokes or a single polygon', () => {
    expect(scoreIntersectingPentagons([]).correct).toBe(false);
    expect(scoreIntersectingPentagons([makePentagon(200, 180, 80)]).correct).toBe(false);
  });
});
