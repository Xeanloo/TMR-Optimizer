<script>
  import '../app.css';
  import { backLink } from '$lib/stores';
  import { page } from '$app/stores';
  import MdArrowBack from 'svelte-icons/md/MdArrowBack.svelte';
  import PageTransition from '$lib/components/layout/pageTransition.svelte';
</script>

<div class="navbar bg-primary">
  <div class="navbar-start">
    {#if $backLink}
      <a class="btn btn-ghost btn-circle text-primary-content" href={$backLink}>
        <MdArrowBack />
      </a>
    {/if}
  </div>
  <div class="navbar-center">
    <a href="/" class="btn btn-ghost btn-circle text-primary-content">App</a>
  </div>
</div>
<slot />
