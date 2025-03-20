<script lang="ts">
	import '../app.css';
	let { children } = $props();
</script>

<!--Header container-->
<div class="mt-20">
	<header class="bg-opacity-50 absolute inset-x-0 top-0 z-50 bg-zinc-50">
		<nav class="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
			<div class="flex lg:flex-1">
				<a href="/" class="-m-1.5 p-1.5">
					<span class="sr-only">BIIFF Bloomington</span>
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
			<div class="hidden lg:flex lg:gap-x-12">
				<a href="/program" class="text-sm/6 font-semibold text-gray-900">Program</a>
				<a href="/about" class="text-sm/6 font-semibold text-gray-900">About</a>
				<a href="/contact" class="text-sm/6 font-semibold text-gray-900">Contact</a>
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
						<span class="sr-only">BIIFF</span>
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
						<div class="py-6">
							<a
								href="https://filmfreeway.com/BloomingtonIndianaFilmFestival/tickets"
								target="_blank"
								class="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
								>Get tickets</a
							>
						</div>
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
				class="text-surface hover:bg-biff-red-010 dark:hover:bg-secondary-900 rounded-full bg-transparent p-3 leading-normal font-medium uppercase transition duration-150 ease-in-out focus:ring-0 focus:outline-none dark:text-white"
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
				class="text-surface hover:bg-biff-red-010 dark:hover:bg-secondary-900 rounded-full bg-transparent p-3 leading-normal font-medium uppercase transition duration-150 ease-in-out focus:ring-0 focus:outline-none dark:text-white"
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
		</div>
		<div class="mb-3 flex justify-center space-x-2">
			<p>biffbloom@gmail.com</p>
		</div>
	</div>
</footer>
