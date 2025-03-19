<script lang="ts">
	export let block: {
		title: string;
		startTime: string;
	};
</script>

<h3 class="text-3xl font-semibold tracking-tight text-slate-600 md:text-5xl">
	{block.title}
</h3>
<h3 class="text-2xl font-semibold tracking-tight text-slate-600 md:text-3xl">
	{block.startTime}
</h3>
