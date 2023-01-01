<script lang="ts">
  import { pageId, betriebsIDQueryParam, betriebsID } from '../../lib/stores';
  import type { Page } from '../../lib/types/view';
  import { backLink } from '../../lib/stores';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';

  // set betriebsID from query param

  try {
    betriebsID.set(parseInt($page.url.searchParams.get('betriebsID') || '0'));
    console.log('1');
  } catch (e) {
    console.log('2');
    betriebsID.set(null);
  }

  onMount(async () => {
    backLink.set('/');
  });

  const pages: {
    name: string;
    href: string;
    pageId: Page;
  }[] = [
    {
      name: 'Betrieb',
      href: '/content/betrieb',
      pageId: 'betrieb'
    },
    {
      name: 'Futtermittel',
      href: '/content/futtermittel',
      pageId: 'futtermittel'
    },
    {
      name: 'Normen',
      href: '/content/normen',
      pageId: 'normen'
    },
    {
      name: 'Optimieren',
      href: '/content/optimieren',
      pageId: 'optimieren'
    },
    {
      name: 'Manuelle Optimierung',
      href: '/content/manOpt',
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
      <a class={$pageId == p.pageId ? 'underline' : ''} href="{p.href}{$betriebsIDQueryParam}"
        >{p.name}</a
      >
    {/each}
  </div>
</div>
<slot />
