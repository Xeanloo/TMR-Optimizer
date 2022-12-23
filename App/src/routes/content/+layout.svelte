<script lang="ts">
  import { pageId, betriebsIDQueryParam, betriebsID } from '../../lib/stores';
  import type { Page } from '../../lib/types/view';
  import InputLabel from '../../lib/components/inputLabel.svelte';
  import { page } from '$app/stores';
  import type { IBetrieb } from '../../lib/types/db';
  import { getBetriebByID } from '../../lib/db/farmers';
  import { backLink } from '../../lib/stores';
  import { onMount } from 'svelte';

  // set betriebsID from query param
  export let data: { betriebsId: string | null };

  try {
    betriebsID.set(data.betriebsId ? parseInt(data.betriebsId) : null);
    console.log('betriebsID', betriebsID);
  } catch (e) {
    betriebsID.set(null);
    console.log('betriebsID', betriebsID);
  }

  /** @type {import('./$types').PageLoad} */
  function load({ url }: { url: URL }) {
    const betriebsId = url.searchParams.get('betriebsID');
    console.log('betriebsId', betriebsId);
    return {
      betriebsId: betriebsId || null
    };
  }

  let betriebId: number;

  onMount(async () => {
    backLink.set('/');
    betriebId = parseInt($page.url.searchParams.get('betriebsID') || '0');
    console.log('layout setting betriebId', betriebId);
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
