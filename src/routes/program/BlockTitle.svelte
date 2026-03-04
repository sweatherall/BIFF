<script lang="ts">
	import type { FilmBlock } from '../../ambient';

	export let block: FilmBlock;
</script>

<h3 class="text-3xl font-semibold tracking-tight text-slate-600 md:text-5xl">
	{block.title}
</h3>
<h3 class="text-2xl font-semibold tracking-tight text-slate-600 md:text-3xl">
	{block.timeBlock}
</h3>
