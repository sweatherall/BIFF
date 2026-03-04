export interface Film {
	name: string;
	city: string;
	country: string;
	day: string;
	directors: string;
	duration: string;
	instagram: string;
	project_website: string;
	state: string;
	synopsis: string;
	trailer_url: string;
	writers: string;
	order: number;
	genres: string;
	judging_status: string;
	project_type: string;
	festival_year: string;
	date: string;
	image?: string;
}

export interface FilmBlock {
	day: string;
	type: string;
	date: string;
	title: string;
	timeBlock: string;
	order: number;
}

export interface TabItem {
	label: string;
	value: number;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	component: any;
}
