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

<div class="navbar bg-primary text-primary-content sticky top-0 z-40">
  <div class="navbar-start px-4">
    <a class="btn btn-ghost" href="/">TMR Optimizer</a>
  </div>
</div>
<slot />
