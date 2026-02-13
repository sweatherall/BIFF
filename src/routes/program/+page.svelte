<script lang="ts">
	import { browser } from '$app/environment';
	import Thursday from './Thursday.svelte';
	import Friday from './Friday.svelte';
	import Saturday from './Saturday.svelte';
	import Tabs from './Tabs.svelte';

	// List of tab items with labels, values and assigned components
	let items = [
		{ label: 'Thursday', value: 1, component: Thursday },
		{ label: 'Friday', value: 2, component: Friday },
		{ label: 'Saturday', value: 3, component: Saturday }
	];
</script>

<div class="mx-auto max-w-[1200px]">
	<!-- <Tabs {items} /> -->
	<h1 class="text-center text-5xl font-semibold tracking-tight text-pretty text-black md:text-7xl">
		Coming soon
	</h1>
</div>
