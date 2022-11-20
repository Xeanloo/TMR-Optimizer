<script>
  import '../app.css';
  import { backLink } from '$lib/stores';
  import { page } from '$app/stores';
  import MdArrowBack from 'svelte-icons/md/MdArrowBack.svelte';
  import PageTransition from '$lib/components/layout/pageTransition.svelte';
</script>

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
</nav>
<slot />
