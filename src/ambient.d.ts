export interface Film {
	name: string;
	image: string | null;
	director: string;
	website: string | null;
	description: string;
	socials: {
		facebook?: string | null;
		instagram?: string | null;
	};
}

export interface FilmBlock {
	date: string;
	title: string;
	location: string;
	locationWebsite: string;
	startTime: string;
	lightsOutTime: string | null;
	films: Film[];
}

export interface TabItem {
	label: string;
	value: number;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	component: any;
}
