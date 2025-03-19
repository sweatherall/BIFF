<script lang="ts">
	import type { Film } from '../../ambient';

	export let film: Film;
</script>

<div class="mb-10 overflow-hidden rounded-xl bg-white shadow-md">
	<div class="md:flex">
		<div class="bg-biff-red-500 md:shrink-0">
			<img
				class="h-48 w-full object-cover md:h-full md:w-48"
				src={film.image ? `/img/films/${film.image}` : '/img/biff-bison-head.png'}
				alt={film.name}
			/>
		</div>
		<div class="p-8">
			<div class="text-biff-red-500 text-sm font-semibold tracking-wide uppercase">
				{film.director}
			</div>
			<a
				href={film.website}
				class="mt-1 block text-lg leading-tight font-medium text-black hover:underline"
			>
				{film.name}
			</a>
			<p class="mt-2 text-gray-500">
				{film.description}
			</p>
		</div>
	</div>
</div>
