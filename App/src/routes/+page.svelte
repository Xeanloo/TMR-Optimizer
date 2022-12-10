<script lang="ts">
  import { backLink } from '$lib/stores';
  import type { IBetrieb } from '$lib/types/db';
  import { onMount } from 'svelte';
  import {listAllBetriebe, addBetrieb, getNewestBetriebID, listBetriebeDB, deleteAllBetriebDB} from '$lib/db/farmers';
  import Paginate from '$lib/components/layout/paginate.svelte';
  import MdArrowForward from 'svelte-icons/md/MdArrowForward.svelte';
  //import { page } from '$lib/stores';

  const pageSize = 10;

  let betriebe: IBetrieb[] = [];
  let page = 1;
  let totalPages = 1;

  const gotoPage = async (p: number) => {
    const res = await listAllBetriebe(p - 1, pageSize);
    page = p;
    betriebe = res.betriebe;
    totalPages = res.totalPages;
  };

  onMount(async () => {
    backLink.set(null);
    await gotoPage(1);
  });

  async function addNewBetrieb() {
    await addBetrieb({ name: 'Betriebsname', adresse: 'adresse', inhaber: 'inhaber', melkendeKühe: 0, trockenStehendeKühe: 0});
    const id = await getNewestBetriebID();
    console.log('typeof id:',typeof id);
    console.log('newID profile', id);
    location.href = 'betrieb/?betriebId=' + id;
  }

  pageId.set('home');
  import { pageId, betriebsID, betriebsIDQueryParam } from '$lib/stores';
</script>

<div class="flex justify-center mt-12">
  <div class="card shadow-xl w-5/6 bg-base-300 p-4">
    <h1 class="w-full text-center text-3xl">Profiles</h1>
    <div class="flex flex-col items-stretch gap-2">
      {#each betriebe as betrieb}
        <div class="flex justify-between w-full">
          <div>{betrieb.id}</div>
          <div>{betrieb.name}</div>
          <div>{betrieb.adresse}</div>
          <div>{betrieb.inhaber}</div>
          <a class="btn btn-primary btn-circle" href="betrieb/?betriebId={betrieb.id || 0}"
            ><MdArrowForward /></a
          >
        </div>
      {/each}
    </div>
    <div class="flex justify-center">
      <Paginate
        {page}
        {totalPages}
        on:gotoPage={(p) => {
          gotoPage(p.detail);
        }}
      />
      <button class="btn btn-primary mx-4" on:click={async () => {
        addNewBetrieb();
        }
      }>Neuer Betrieb</button>
    </div>
  </div>
</div>
<div class="flex justify-center">
  <div class="card w-96 bg-base-100 shadow-xl m-12 p-12">
    <div class="flex justify-center">
      <div class="dropdown">
        <label tabindex="0" class="btn m-1">Betriebauswahl</label>
        <ul tabindex="0" class="p-2 shadow menu dropdown-content bg-base-100 rounded-box w-52">
          <li>
            <!-- sets betriebsID in page Store on click-->
            <button
              on:click={() => {
                betriebsID.set(1);
              }}>Betrieb 1</button
            >
          </li>
          <li>
            <button
              on:click={() => {
                betriebsID.set(2);
              }}>Betrieb 2</button
            >
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>

<button
  on:click={async () => {
    if (true) {
      await Promise.all([
        addBetrieb({ name: 'name', adresse: 'adresse', inhaber: 'avsc', melkendeKühe: 1, trockenStehendeKühe: 2}),
        addBetrieb({ name: 'John Doec', adresse: 'asdasdasd', inhaber: 'avsc', melkendeKühe: 1, trockenStehendeKühe: 2}),
        addBetrieb({ name: 'John Doec', adresse: 'asdasdasd', inhaber: 'avsc', melkendeKühe: 1, trockenStehendeKühe: 2}),
        addBetrieb({ name: 'John Doec', adresse: 'asdasdasd', inhaber: 'avsc', melkendeKühe: 1, trockenStehendeKühe: 2}),
      ]);
    }
  }}>init</button
>
<button on:click={async () => listBetriebeDB()} class="btn-secondary p-2">List all Betriebe in Console</button>

<button
  on:click={async () => {
    if (true) {
        deleteAllBetriebDB();
    }
  }} class="bg-red-600 text-white p-2">DELETE ALL BETRIEBE</button
>