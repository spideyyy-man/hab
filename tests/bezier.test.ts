import { describe, expect, it } from 'vitest';
import { cubicBezier } from '../src/motion/bezier';

describe('cubicBezier (replaces CustomEase for the brand curves)', () => {
  const silk = cubicBezier(0.22, 1, 0.36, 1);
  const pour = cubicBezier(0.65, 0, 0.35, 1);

  it('pins the endpoints', () => {
    for (const ease of [silk, pour]) {
      expect(ease(0)).toBe(0);
      expect(ease(1)).toBe(1);
      expect(ease(-0.5)).toBe(0);
      expect(ease(1.5)).toBe(1);
    }
  });

  it('is monotonic for both brand curves', () => {
    for (const ease of [silk, pour]) {
      let prev = 0;
      for (let p = 0.01; p <= 1; p += 0.01) {
        const v = ease(p);
        expect(v).toBeGreaterThanOrEqual(prev - 1e-9);
        prev = v;
      }
    }
  });

  it('pour is symmetric (ease-in-out): f(0.5) = 0.5 and f(p) + f(1 - p) = 1', () => {
    expect(pour(0.5)).toBeCloseTo(0.5, 5);
    expect(pour(0.2) + pour(0.8)).toBeCloseTo(1, 5);
  });

  it('silk front-loads progress like an ease-out', () => {
    expect(silk(0.2)).toBeGreaterThan(0.5);
    expect(silk(0.5)).toBeGreaterThan(0.85);
  });

  it('matches the linear identity curve exactly', () => {
    const linear = cubicBezier(0, 0, 1, 1);
    for (const p of [0.1, 0.33, 0.5, 0.77]) expect(linear(p)).toBeCloseTo(p, 5);
  });
});
