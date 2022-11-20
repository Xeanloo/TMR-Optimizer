<script>
  import '../app.css';
  import { backLink } from '$lib/stores';
  import { page } from '$app/stores';
  import MdArrowBack from 'svelte-icons/md/MdArrowBack.svelte';
  import PageTransition from '$lib/components/layout/pageTransition.svelte';
</script>

<nav class="navbar bg-gray-100 p-1">
  <div class="navbar-start ml-5">
    <a class="px-5 py-1 mt-2 border rounded-lg bg-gray-300" href="/">Home</a>
  </div>
  <div class="hidden w-full md:block md:w-auto" id="navbar-default">
    <ul class="flex flex-row px-5 py-1 mt-2 border border-gray-100 rounded-lg bg-gray-500">
      <li>
        <a
          href="/futtermittel"
          class="block px-1 py-1 text-gray-900 rounded-md hover:bg-gray-100 md:px-4 md:py-2"
          >futtermittel</a
        >
      </li>
      <li>
        <a
          href="/betrieb"
          class="block px-1 py-1 text-gray-900 rounded-md hover:bg-gray-100 md:px-4 md:py-2"
          >betrieb</a
        >
      </li>
      <li>
        <a
          href="/optimieren"
          class="block px-1 py-1 text-gray-900 rounded-md hover:bg-gray-100 md:px-4 md:py-2"
          >optimieren</a
        >
      </li>
      <li>
        <a
          href="/manOpt"
          class="block px-1 py-1 text-gray-900 rounded-md hover:bg-gray-100 md:px-4 md:py-2"
          >Manuelle Optimierung</a
        >
      </li>
    </ul>
  </div>
</nav>

<slot />
