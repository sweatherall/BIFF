<script lang="ts">
	import '../app.css';
	let { children } = $props();
</script>

<!--Header container-->
<div class="mt-20">
	<header class="bg-opacity-50 absolute inset-x-0 top-0 z-50 bg-zinc-50">
		<nav class="flex items-center justify-between px-3 py-5 lg:px-8 lg:py-3" aria-label="Global">
			<div class="flex lg:flex-1">
				<a href="/" class="-m-1.5 p-1.5">
					<span class="sr-only">BIFF Bloomington</span>
					<img class="h-8 w-auto" src="/img/biff-logo.png" alt="" />
				</a>
			</div>
			<!-- Mobile menu button. -->
			<div class="mobileMenuButton flex lg:hidden">
				<button
					type="button"
					class="hoverButton -m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
				>
					<span class="sr-only">Open main menu</span>
					<svg
						class="size-6"
						fill="none"
						viewBox="0 0 24 24"
						stroke-width="1.5"
						stroke="currentColor"
						aria-hidden="true"
						data-slot="icon"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
						/>
					</svg>
				</button>
			</div>
			<div class="hidden lg:flex lg:gap-x-6">
				<a
					href="/program"
					class="rounded-md px-3 py-3 text-sm/6 font-semibold text-gray-900 hover:bg-zinc-100"
					>Program</a
				>
				<a
					href="/about"
					class="rounded-md px-3 py-3 text-sm/6 font-semibold text-gray-900 hover:bg-zinc-100"
					>About</a
				>
				<a
					href="/contact"
					class="rounded-md px-3 py-3 text-sm/6 font-semibold text-gray-900 hover:bg-zinc-100"
					>Contact</a
				>
			</div>
		</nav>
		<!-- Mobile menu, show/hide based on menu open state. -->
		<div class="mobileMenu hide lg:hidden" role="dialog" aria-modal="true">
			<!-- Background backdrop, show/hide based on slide-over state. -->
			<div class="backdrop fixed inset-0 z-50"></div>
			<div
				class="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10"
			>
				<div class="flex items-center justify-between">
					<a href="/" class="-m-1.5 p-1.5">
						<span class="sr-only">BIFF</span>
						<img class="h-8 w-auto" src="/img/biff-logo.png" alt="" />
					</a>
					<button
						type="button"
						class="closeMenuButton hoverButton -m-2.5 rounded-md p-2.5 text-gray-700"
					>
						<span class="sr-only">Close menu</span>
						<svg
							class="size-6"
							fill="none"
							viewBox="0 0 24 24"
							stroke-width="1.5"
							stroke="currentColor"
							aria-hidden="true"
							data-slot="icon"
						>
							<path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
						</svg>
					</button>
				</div>

				<div class="mt-6 flow-root">
					<div class="-my-6 divide-y divide-gray-500/10">
						<div class="mobileMenuList space-y-2 py-6">
							<a
								href="/program"
								class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
								>Program</a
							>
							<a
								href="/about"
								class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
								>About</a
							>
							<a
								href="/contact"
								class="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
								>Contact</a
							>
						</div>
						<!-- <div class="py-6">
							<a
								href="https://filmfreeway.com/BloomingtonIndianaFilmFestival/tickets"
								target="_blank"
								class="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
								>Get tickets</a
							>
						</div> -->
					</div>
				</div>
			</div>
		</div>
	</header>
</div>

<!--Main content container-->
<main>
	{@render children()}
</main>

<!--Space filler-->
<div class="flex-grow"></div>

<!--Footer container-->
<footer
	class="text-surface flex flex-col items-center bg-zinc-50 text-center dark:bg-neutral-700 dark:text-white"
>
	<div class="container pt-3">
		<!-- Social media icons container -->
		<div class="mb-1 flex justify-center space-x-2">
			<a
				href="https://www.facebook.com/BIFFBloomingtonIN"
				type="button"
				target="_blank"
				class="text-surface rounded-full bg-transparent p-3 leading-normal font-medium uppercase transition duration-150 ease-in-out hover:bg-zinc-100 focus:ring-0 focus:outline-none dark:text-white"
				data-twe-ripple-init
			>
				<span class="[&>svg]:h-5 [&>svg]:w-5">
					<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 320 512">
						<!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc. -->
						<path
							d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z"
						/>
					</svg>
				</span>
			</a>

			<a
				href="https://x.com/biffbloomfest"
				type="button"
				target="_blank"
				class="text-surface rounded-full bg-transparent p-3 leading-normal font-medium uppercase transition duration-150 ease-in-out hover:bg-zinc-100 focus:ring-0 focus:outline-none dark:text-white"
				data-twe-ripple-init
			>
				<span class="mx-auto [&>svg]:h-5 [&>svg]:w-5">
					<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 512 512">
						<!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc. -->
						<path
							d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"
						/>
					</svg>
				</span>
			</a>

			<a
				href="https://www.instagram.com/biffbloom/"
				type="button"
				target="_blank"
				class="text-surface rounded-full bg-transparent p-3 leading-normal font-medium uppercase transition duration-150 ease-in-out hover:bg-zinc-100 focus:ring-0 focus:outline-none dark:text-white"
				data-twe-ripple-init
			>
				<span class="mx-auto [&>svg]:h-5 [&>svg]:w-5">
					<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 448 512">
						<!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc. -->
						<path
							d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"
						/>
					</svg>
				</span>
			</a>
		</div>
		<div class="mb-3 flex justify-center space-x-2">
			<p>biffbloom@gmail.com</p>
		</div>
	</div>
</footer>
