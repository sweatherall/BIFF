<script lang="ts">
	import { getFilmsByDayAndBlock } from '$lib/helpers/getFilmsByDayBlock';
	import { getBlock, type BlockItem } from '$lib/helpers/getBlock';
	import { friendlyDate } from '$lib/helpers/friendlyDate';

	import FilmCard from './FilmCard.svelte';
	import BlockTitle from './BlockTitle.svelte';

	const block1Films = getFilmsByDayAndBlock('Friday', 1);
	const block2Films = getFilmsByDayAndBlock('Friday', 2);

	const block1 = getBlock('Friday', 1); // Meet & Greet
	const block2 = getBlock('Friday', 2); // Block 1
	const block3 = getBlock('Friday', 3); // Interviews
	const block4 = getBlock('Friday', 4); // Block 2
	const block5 = getBlock('Friday', 5); // Interviews
	const block6 = getBlock('Friday', 6); // Awards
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

	<div class="bg-biff-red-050 my-10 rounded-2xl px-10 py-10 text-center">
		<h1 class="text-3xl font-semibold tracking-tight text-pretty text-black md:text-5xl">
			{block1?.timeBlock} | {block1?.title ?? ''}
		</h1>
	</div>

	<div class="mt-10">
		{#if block2}
			<BlockTitle block={block2} />
		{/if}

		<ul class="mx-auto mt-5">
			{#each block1Films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>

	<div class="bg-biff-red-050 my-10 rounded-2xl px-10 py-10 text-center">
		<h1 class="text-3xl font-semibold tracking-tight text-pretty text-black md:text-5xl">
			{block3?.timeBlock} | {block3?.title ?? ''}
		</h1>
	</div>

	<div class="mt-10">
		{#if block4}
			<BlockTitle block={block4} />
		{/if}

		<ul class="mx-auto mt-5">
			{#each block2Films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>

	<div class="bg-biff-red-050 my-10 rounded-2xl px-10 py-10 text-center">
		<h1 class="text-3xl font-semibold tracking-tight text-pretty text-black md:text-5xl">
			{block5?.timeBlock} | {block5?.title ?? ''}
		</h1>
	</div>

	<div class="bg-biff-red-050 my-10 rounded-2xl px-10 py-10 text-center">
		<h1 class="text-3xl font-semibold tracking-tight text-pretty text-black md:text-5xl">
			{block6?.timeBlock} | {block6?.title ?? ''}
		</h1>
	</div>
</div>
