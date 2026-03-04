import blocks from '../blocks.json';

export type BlockItem = (typeof blocks)[number];

/**
 * Returns the block metadata for a given day and in-day order.
 * @param day - Day label (e.g. "Thursday", "Friday", "Saturday")
 * @param order - 1-based order within that day
 */
export function getBlock(day: string, order: number): BlockItem | undefined {
	return blocks.find(
		(block) => String(block.day) === String(day) && Number(block.order) === Number(order)
	);
}

