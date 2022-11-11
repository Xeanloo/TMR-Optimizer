<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  export let totalPages: number;
  export let page: number;

  const dispatch = createEventDispatcher();
</script>

<div class="btn-group">
  {#each Array(totalPages) as _, i}
    <button
      class="btn"
      on:click={() => dispatch('gotoPage', i + 1)}
      class:btn-active={i + 1 === page}
    >
      {i + 1}
    </button>
  {/each}
</div>
