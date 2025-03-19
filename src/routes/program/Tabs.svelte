<script lang="ts">
	import type { TabItem } from '../../ambient';

	export let items: TabItem[];
	export let activeTabValue = 1;

	const handleClick = (tabValue: number) => () => (activeTabValue = tabValue);
</script>

<ul class="flex flex-wrap justify-center pt-5">
	{#each items as item}
		<li class="flex {activeTabValue === item.value ? 'active' : ''}">
			<span
				class="hover:border-biff-red-500 mx-1 rounded-md border-2 border-transparent px-5 py-3 hover:border-2"
				onkeydown={handleClick(item.value)}
				role={'tab'}
				onclick={handleClick(item.value)}
			>
				{item.label}
			</span>
		</li>
	{/each}
</ul>

{#each items as item}
	{#if activeTabValue == item.value}
		<div class="mx-auto px-10 py-10">
			<svelte:component this={item.component} />
		</div>
	{/if}
{/each}

<style>
	span {
		cursor: pointer;
	}

	li.active > span {
		color: white;
		background-color: var(--color-slate-900);
	}
</style>
