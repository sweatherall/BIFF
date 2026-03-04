import programData from '../2026-program.formatted.json';

export type ProgramItem = (typeof programData)[number];

/**
 * Returns items from the formatted program that match the given day and block.
 * @param day - Day label (e.g. "Thursday", "Friday", "Saturday")
 * @param block - Block number (e.g. 1, 2)
 */
export function getFilmsByDayAndBlock(day: string, block: number): ProgramItem[] {
	return programData
		.filter(
			(item) => String(item.day) === String(day) && Number(item.block) === Number(block)
		)
		.sort((a, b) => {
			const orderA = typeof a.order === 'number' ? a.order : 0;
			const orderB = typeof b.order === 'number' ? b.order : 0;
			return orderA - orderB;
		});
}
