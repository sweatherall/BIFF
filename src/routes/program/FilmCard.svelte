<script lang="ts">
	import type { Film } from '../../ambient';

	export let film: Film;
</script>

<div class="relative mb-10 overflow-hidden rounded-xl bg-white shadow-md">
	<div class="md:flex">
		<div class="bg-biff-red-500 md:shrink-0">
			<img
				class="h-48 w-full object-cover md:h-full md:w-48"
				src={film.image ? `/img/films/${film.image}` : '/img/biff-bison-head.png'}
				alt={film.name}
			/>
		</div>
		<div class="px-6 py-4">
			<div class="text-biff-red-500 text-sm font-semibold tracking-wide uppercase">
				{film.directors}
			</div>
			<a
				href={film.project_website}
				target="_blank"
				class="mt-1 block text-lg leading-tight font-medium text-black hover:underline {film.project_website
					? ''
					: 'disabledLink'}"
			>
				{film.name}
			</a>
			<p class="mt-2 text-gray-500">
				{film.synopsis}
			</p>
			<div class="flex justify-center space-x-2 pt-2 sm:justify-start" hidden={!film.instagram}>
				<a
					href={film.instagram}
					type="button"
					target="_blank"
					class="text-surface rounded-full bg-slate-100 p-3 leading-normal font-medium uppercase transition duration-150 ease-in-out hover:bg-slate-200 focus:ring-0 focus:outline-none dark:text-white"
					hidden={!film.instagram}
				>
					<span class="[&>svg]:h-5 [&>svg]:w-5">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#000" viewBox="0 0 448 512">
							<!-- Instagram icon from Font Awesome Free 6.5.1 -->
							<path
								d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"
							/>
						</svg>
					</span>
				</a>
			</div>
		</div>
		<div class="absolute top-0 right-0 bg-slate-900 px-3 py-2" hidden={!film.city && !film.country}>
			<div class="text-xs font-semibold tracking-wide text-white uppercase">
				{film.city ?? ''} | {film.country}
			</div>
		</div>
	</div>
</div>
