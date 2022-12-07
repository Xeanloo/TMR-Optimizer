<script lang="ts">
  import '../app.css';
  import { pageId, betriebsIDQueryParam, betriebsID } from '$lib/stores';
  import type { Page } from '$lib/types/view';

  // set betriebsID from query param
  export let data: { betriebsId: string | null };
  try {
    betriebsID.set(data.betriebsId ? parseInt(data.betriebsId) : null);
  } catch (e) {
    betriebsID.set(null);
  }
  const pages: {
    name: string;
    href: string;
    pageId: Page;
  }[] = [
    {
      name: 'Home',
      href: '/',
      pageId: 'home'
    },
    {
      name: 'Futtermittel',
      href: '/futtermittel',
      pageId: 'futtermittel'
    },
    {
      name: 'Betrieb',
      href: '/betrieb',
      pageId: 'betrieb'
    },
    {
      name: 'Optimieren',
      href: '/optimieren',
      pageId: 'optimieren'
    },
    {
      name: 'Manuelle Optimierung',
      href: '/manOpt2',
      pageId: 'manOpt'
    }
  ];
</script>

<!--
<nav class="navbar bg-gray-100 p-1">
  <div class="navbar-start ml-5">
    <a class="px-5 py-1 mt-2 border rounded-lg bg-gray-500 text-white" href="/">Home</a>
  </div>
  <div class="hidden w-full md:block md:w-auto" id="navbar-default">
    <ul
      class="flex flex-row px-5 py-1 mt-2 border text-white border-gray-100 rounded-lg bg-gray-500"
    >
      <li>
        <a
          href="/futtermittel"
          class="block px-1 py-1 rounded-md hover:bg-green-800 md:px-4 md:py-2 hover:rounded-mg"
          >futtermittel</a
        >
      </li>
      <li>
        <a
          href="/betrieb"
          class="block px-1 py-1 rounded-md hover:bg-green-800 md:px-4 md:py-2 hoverrounded-mg:"
          >betrieb</a
        >
      </li>
      <li>
        <a
          href="/optimieren"
          class="block px-1 py-1 rounded-md hover:bg-green-800 md:px-4 md:py-2 hover:rounded-mg"
          >optimieren</a
        >
      </li>
      <li>
        <a
          href="/manOpt"
          class="block px-1 py-1rounded-md hover:bg-green-800 md:px-4 md:py-2 hover:rounded-mg"
          >Manuelle Optimierung</a
        >
      </li>
    </ul>
  </div>
</nav>-->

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
