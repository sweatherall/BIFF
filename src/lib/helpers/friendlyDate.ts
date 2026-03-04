function getOrdinal(day: number): string {
	const rem10 = day % 10;
	const rem100 = day % 100;

	if (rem10 === 1 && rem100 !== 11) return `${day}st`;
	if (rem10 === 2 && rem100 !== 12) return `${day}nd`;
	if (rem10 === 3 && rem100 !== 13) return `${day}rd`;
	return `${day}th`;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
const MONTHS = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
] as const;

/**
 * Formats a Date into a friendly string like "Thursday, April 2nd".
 */
export function friendlyDate(date: Date): string {
	// Use UTC-based getters so that ISO strings like "2026-04-02T00:00:00.000Z"
	// are formatted by calendar date, not shifted by local timezone.
	const dayName = WEEKDAYS[date.getUTCDay()];
	const monthName = MONTHS[date.getUTCMonth()];
	const dayOfMonth = date.getUTCDate();

	return `${dayName}, ${monthName} ${getOrdinal(dayOfMonth)}`;
}

