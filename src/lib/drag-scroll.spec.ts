import { describe, expect, it } from 'vitest';
import { getDragScrollSpeed } from './drag-scroll';

describe('getDragScrollSpeed', () => {
	it('scrolls down faster as the drag approaches the bottom edge', () => {
		const nearBottom = getDragScrollSpeed(380, 100, 400);
		expect(nearBottom).toBeGreaterThan(0);
		expect(getDragScrollSpeed(400, 100, 400)).toBeGreaterThan(nearBottom);
	});

	it('scrolls up faster as the drag approaches the top edge', () => {
		const nearTop = getDragScrollSpeed(120, 100, 400);
		expect(nearTop).toBeLessThan(0);
		expect(getDragScrollSpeed(100, 100, 400)).toBeLessThan(nearTop);
	});

	it('keeps scrolling when the drag extends past either edge', () => {
		expect(getDragScrollSpeed(410, 100, 400)).toBe(getDragScrollSpeed(400, 100, 400));
		expect(getDragScrollSpeed(90, 100, 400)).toBe(getDragScrollSpeed(100, 100, 400));
	});

	it('stops away from the edges and when the list is outside the viewport', () => {
		expect(getDragScrollSpeed(250, 100, 400)).toBe(0);
		expect(getDragScrollSpeed(250, 400, 100)).toBe(0);
	});

	it('keeps the top and bottom scroll zones separate on short lists', () => {
		expect(getDragScrollSpeed(105, 100, 140)).toBeLessThan(0);
		expect(getDragScrollSpeed(120, 100, 140)).toBe(0);
		expect(getDragScrollSpeed(135, 100, 140)).toBeGreaterThan(0);
	});
});
