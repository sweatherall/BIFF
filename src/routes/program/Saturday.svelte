<script lang="ts">
	import FilmCard from './FilmCard.svelte';
	import { saturday_docs, saturday_shorts_1, saturday_shorts_2 } from '$lib';
	import BlockTitle from './BlockTitle.svelte';
	import type { FilmBlock } from '../../ambient';
	const docs: FilmBlock = saturday_docs;
	const shorts_1: FilmBlock = saturday_shorts_1;
	const shorts_2: FilmBlock = saturday_shorts_2;
</script>

<div>
	<div class="text-center">
		<h1 class="text-5xl font-semibold tracking-tight text-pretty text-black md:text-7xl">
			{docs.date}
		</h1>

		<a
			href={docs.locationWebsite}
			target="_blank"
			class="mt-3 block text-lg leading-tight font-medium text-black hover:underline"
		>
			<h3 class="text-xl font-semibold tracking-tight text-slate-600 md:text-2xl">
				{docs.location}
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
		<BlockTitle block={docs} />

		<ul class="mx-auto mt-5">
			{#each docs.films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>

	<div class="mt-10">
		<BlockTitle block={shorts_1} />

		<ul class="mx-auto mt-5">
			{#each shorts_1.films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>

	<div class="mt-10">
		<BlockTitle block={shorts_2} />

		<ul class="mx-auto mt-5">
			{#each shorts_2.films as film}
				<FilmCard {film} />
			{/each}
		</ul>
	</div>
</div>
