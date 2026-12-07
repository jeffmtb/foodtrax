/** Returns the signed scroll speed in pixels per second for a drag near a list edge. */
export function getDragScrollSpeed(y: number, top: number, bottom: number): number {
	const edgeSize = Math.min(48, (bottom - top) / 2);
	if (edgeSize <= 0) return 0;

	const distanceFromTop = y - top;
	const distanceFromBottom = bottom - y;
	const distance = Math.min(distanceFromTop, distanceFromBottom);
	if (distance >= edgeSize) return 0;

	const direction = distanceFromTop < distanceFromBottom ? -1 : 1;
	const edgeDepth = 1 - Math.max(0, distance) / edgeSize;
	return direction * (120 + 600 * edgeDepth);
}
