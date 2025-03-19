<script lang="ts">
	import FilmCard from './FilmCard.svelte';
	import BlockTitle from './BlockTitle.svelte';
	import { thursday_shorts_u14, thursday_shorts_1, thursday_shorts_2 } from '$lib';
	import type { FilmBlock } from '../../ambient';
	const shorts_u14: FilmBlock = thursday_shorts_u14;
	const shorts_block_1: FilmBlock = thursday_shorts_1;
	const shorts_block_2: FilmBlock = thursday_shorts_2;
</script>

<div>
	<div class="text-center">
		<h1 class="text-5xl font-semibold tracking-tight text-pretty text-black md:text-7xl">
			{shorts_u14.date}
		</h1>

		<a
			href={shorts_u14.locationWebsite}
			target="_blank"
			class="mt-3 block text-lg leading-tight font-medium text-black hover:underline"
		>
			<h3 class="text-xl font-semibold tracking-tight text-slate-600 md:text-2xl">
				{shorts_u14.location}
			</h3>
		</a>

		<div class="mt-5 flex items-center justify-center gap-x-6">
			<a
				href="https://filmfreeway.com/BloomingtonIndianaFilmFestival/tickets"
				target="_blank"
				class="bg-biff-red-500 hover:bg-biff-red-600 focus-visible:outline-biff-red-500 text-md rounded-md px-5.5 py-3.5 font-semibold text-white shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2"
				>Get tickets</a
			>
		</div>
	</div>

	<div class="mt-10">
		<BlockTitle block={shorts_u14} />

		<ul class="mx-auto mt-5">
			{#each shorts_u14.films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>

	<div class="mt-10">
		<BlockTitle block={shorts_block_1} />

		<ul class="mx-auto mt-5">
			{#each shorts_block_1.films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>

	<div class="mt-10">
		<BlockTitle block={shorts_block_2} />

		<ul class="mx-auto mt-5">
			{#each shorts_block_2.films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>
</div>
