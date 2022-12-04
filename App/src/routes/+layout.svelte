<script lang="ts">
  import '../app.css';
  import { page } from '$lib/stores';
  import type { Page } from '$lib/types/view';
  const pages: {
    name: string;
    href: string;
    pageId: Page;
  }[] = [
    {
      name: 'Manuelle Optimierung',
      href: '/manOpt2',
      pageId: 'manOpt'
    }
  ];
</script>

<div class="navbar bg-primary text-primary-content sticky top-0 z-40">
  <div class="navbar-start px-4">
    <a class="btn btn-ghost" href="/">TMR Optimizer</a>
  </div>
  <div class="navbar-end flex gap-4 px-4">
    {#each pages as p}
      <a class={$page == p.pageId ? 'underline' : ''} href={p.href}>{p.name}</a>
    {/each}
  </div>
</div>
<slot />
