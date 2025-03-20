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
				{film.director}
			</div>
			<a
				href={film.website}
				target="_blank"
				class="mt-1 block text-lg leading-tight font-medium text-black hover:underline {film.website
					? ''
					: 'disabledLink'}"
			>
				{film.name}
			</a>
			<p class="mt-2 text-gray-500">
				{film.description}
			</p>
			<div
				class="flex justify-center space-x-2 pt-2 sm:justify-start"
				hidden={!film.socials.facebook && !film.socials.x}
			>
				<a
					href={film.socials.facebook}
					type="button"
					target="_blank"
					class="text-surface rounded-full bg-slate-100 p-3 leading-normal font-medium uppercase transition duration-150 ease-in-out hover:bg-slate-200 focus:ring-0 focus:outline-none dark:text-white"
					hidden={!film.socials.facebook}
				>
					<span class="[&>svg]:h-5 [&>svg]:w-5">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#000" viewBox="0 0 320 512">
							<!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc. -->
							<path
								d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z"
							/>
						</svg>
					</span>
				</a>

				<a
					href={film.socials.x}
					type="button"
					target="_blank"
					class="text-surface rounded-full bg-slate-100 p-3 leading-normal font-medium uppercase transition duration-150 ease-in-out hover:bg-slate-200 focus:ring-0 focus:outline-none dark:text-white"
					hidden={!film.socials.x}
				>
					<span class="mx-auto [&>svg]:h-5 [&>svg]:w-5">
						<svg xmlns="http://www.w3.org/2000/svg" fill="#000" viewBox="0 0 512 512">
							<!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc. -->
							<path
								d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"
							/>
						</svg>
					</span>
				</a>
			</div>
		</div>
		<div class="absolute top-0 right-0 bg-slate-900 px-3 py-2" hidden={!film.origin}>
			<div class="text-xs font-semibold tracking-wide text-white uppercase">
				{film.origin}
			</div>
		</div>
	</div>
</div>
