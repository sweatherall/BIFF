<script lang="ts">
	import { getFilmsByDayAndBlock } from '$lib/helpers/getFilmsByDayBlock';
	import { getBlock, type BlockItem } from '$lib/helpers/getBlock';
	import { friendlyDate } from '$lib/helpers/friendlyDate';

	import FilmCard from './FilmCard.svelte';
	import BlockTitle from './BlockTitle.svelte';

	const block1Films = getFilmsByDayAndBlock('Saturday', 1);
	const block3Films = getFilmsByDayAndBlock('Saturday', 2);

	const block1 = getBlock('Saturday', 1); // Block 1
	const block2 = getBlock('Saturday', 2); // Interview
	const block3 = getBlock('Saturday', 3); // Block 2
	const block4 = getBlock('Saturday', 4); // Interview
</script>

<div>
	<div class="text-center">
		<h1 class="text-5xl font-semibold tracking-tight text-pretty text-black md:text-7xl">
			{friendlyDate(new Date(block1?.date ?? ''))}
		</h1>

		<a
			href={'https://www.thebishopbar.com/'}
			target="_blank"
			class="mt-3 block text-lg leading-tight font-medium text-black hover:underline"
		>
			<h3
				class="flex items-center justify-center gap-2 text-center text-xl font-semibold tracking-tight text-slate-600 md:text-2xl"
			>
				<!-- Heroicons solid location pin (SVG) -->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="text-biff-red-500 h-5 w-5"
					viewBox="0 0 20 20"
					fill="currentColor"
					aria-hidden="true"
				>
					<path
						fill-rule="evenodd"
						d="M10 2a6 6 0 016 6c0 4.418-5.37 9.208-5.595 9.412a1 1 0 01-1.41 0C9.37 17.208 4 12.418 4 8a6 6 0 016-6zm0 8a2 2 0 100-4 2 2 0 000 4z"
						clip-rule="evenodd"
					/>
				</svg>
				Bishop Bar
			</h3>
		</a>

		<div class="mt-5 flex items-center justify-center gap-x-6">
			<a
				href="https://filmfreeway.com/BloomingtonIndianaFilmFestival/tickets"
				target="_blank"
				class="bg-biff-red-500 hover:bg-biff-red-600 focus-visible:outline-biff-red-500 text-md rounded-md px-5.5 py-3.5 font-semibold text-white uppercase shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2"
				>Get tickets</a
			>
		</div>
	</div>

	<div class="mt-10">
		{#if block1}
			<BlockTitle block={block1} />
		{/if}

		<ul class="mx-auto mt-5">
			{#each block1Films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>

	<div class="bg-biff-red-050 my-10 rounded-2xl px-10 py-10 text-center">
		<h1 class="text-3xl font-semibold tracking-tight text-pretty text-black md:text-5xl">
			{block2?.timeBlock} | {block2?.title ?? ''}
		</h1>
	</div>

	<div class="mt-10">
		{#if block3}
			<BlockTitle block={block3} />
		{/if}

		<ul class="mx-auto mt-5">
			{#each block3Films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>

	<div class="bg-biff-red-050 my-10 rounded-2xl px-10 py-10 text-center">
		<h1 class="text-3xl font-semibold tracking-tight text-pretty text-black md:text-5xl">
			{block4?.timeBlock} | {block4?.title ?? ''}
		</h1>
	</div>

	<h1
		class="my-10 text-center text-3xl font-semibold tracking-tight text-pretty text-black md:text-5xl"
	>
		...Fin! See you next year!
	</h1>
</div>
