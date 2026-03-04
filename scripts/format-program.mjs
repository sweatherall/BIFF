import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const inputArg = process.argv[2];
const useSelectedFilter = true;
const INPUT = resolve(inputArg || 'src/lib/2026-program.json');
const OUTPUT = resolve(
	inputArg ? inputArg.replace(/\.json$/i, '.formatted.json') : 'src/lib/2026-program.formatted.json'
);

const FIELDS = [
	'Name',
	'BLOCK',
	'City',
	'Country',
	'DAY',
	'Directors',
	'Duration',
	'Instagram',
	'Project Website',
	'State',
	'Synopsis',
	'Trailer URL',
	'Writers',
	'order',
	'Genres',
	'Judging Status',
	'Project Type',
	'Festival Year'
];

const KEY_MAP = /** @type {const} */ ({
	'Name': 'name',
	'BLOCK': 'block',
	'City': 'city',
	'Country': 'country',
	'DAY': 'day',
	'Directors': 'directors',
	'Duration': 'duration',
	'Instagram': 'instagram',
	'Project Website': 'project_website',
	'State': 'state',
	'Synopsis': 'synopsis',
	'Trailer URL': 'trailer_url',
	'Writers': 'writers',
	'order': 'order',
	'Genres': 'genres',
	'Judging Status': 'judging_status',
	'Project Type': 'project_type',
	'Festival Year': 'festival_year'
});

function normalizeFestivalYear(value) {
	if (value === null || value === undefined) return '';
	const digits = String(value).replace(/[^\d]/g, '');
	return digits;
}

function dayToDateIso(day) {
	if (!day) return '';
	const value = String(day);

	if (value === '1 - Thursday') return '2026-04-02T00:00:00.000Z';
	if (value === '2 - Meet and Greet') return '2026-04-03T00:00:00.000Z';
	if (value === '3 - Friday') return '2026-04-03T00:00:00.000Z';
	if (value === '4 - Saturday') return '2026-04-04T00:00:00.000Z';

	return '';
}

function dayToLabel(day) {
	if (!day) return '';
	const value = String(day);

	if (value === '1 - Thursday') return 'Thursday';
	if (value === '2 - Meet and Greet') return 'Friday';
	if (value === '3 - Friday') return 'Friday';
	if (value === '4 - Saturday') return 'Saturday';

	return value;
}

function pickFields(item) {
	/** @type {Record<string, unknown>} */
	const out = {};
	for (const key of FIELDS) out[key] = item?.[key] ?? '';
	return out;
}

function remapToSnakeCase(item) {
	/** @type {Record<string, unknown>} */
	const out = {};
	for (const [oldKey, newKey] of Object.entries(KEY_MAP)) {
		out[newKey] = item?.[oldKey] ?? '';
	}
	return out;
}

// ---

const raw = await readFile(INPUT, 'utf8');
/** @type {unknown} */
let parsed = JSON.parse(raw);

if (!Array.isArray(parsed)) {
	throw new Error(`Expected JSON array in ${INPUT}`);
}

const total = parsed.length;

// 1. Optional: filter by selected criteria
if (useSelectedFilter) {
	parsed = parsed.filter((item) => {
		if (!item || typeof item !== 'object') return false;
		const rec = /** @type {any} */ (item).Recommendations;
		const fest = normalizeFestivalYear(/** @type {any} */ (item)['Festival Year']);
		const status = /** @type {any} */ (item)['Judging Status'];
		if (rec === 'PASS') return false;
		if (fest !== '2026') return false;
		if (status !== 'Selected') return false;
		return true;
	});
}

// 2. Pick only selected fields
let data = parsed.map(pickFields);

// 3. Normalize Festival Year in each item
for (const item of data) {
	const val = item['Festival Year'];
	item['Festival Year'] = normalizeFestivalYear(val);
}

// 4. Remap keys to snake_case, add date from day, and normalize day to short label
data = data.map((item) => {
	const out = remapToSnakeCase(item);
	out.date = dayToDateIso(out.day);
	out.day = dayToLabel(out.day);
	return out;
});

await writeFile(OUTPUT, JSON.stringify(data, null, 2) + '\n', 'utf8');

process.stdout.write(
	`Wrote ${data.length} items to ${OUTPUT}\n` +
		(useSelectedFilter ? `(filtered from ${total} by Recommendations != "PASS", Festival Year == "2026", Judging Status == "Selected")\n` : '') +
		`Keys: ${[...Object.values(KEY_MAP), 'date'].join(', ')}\n`
);
