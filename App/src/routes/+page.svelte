<script lang="ts">
  import { backLink } from '$lib/stores';
  import type { IBetrieb } from '$lib/types/db';
  import { onMount } from 'svelte';
  import {
    listAllBetriebe,
    addBetrieb,
    getNewestBetriebID,
    listBetriebeDB,
    deleteAllBetriebDB,
    isBetriebeEmpty,
    addStandartBetrieb
  } from '$lib/db/farmers';
  import { initSetPoints } from '$lib/db/setPoints';
  import Paginate from '$lib/components/layout/paginate.svelte';
  import MdArrowForward from 'svelte-icons/md/MdArrowForward.svelte';
  import db from '$lib/db/index';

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
    //Amount of Betriebe in DB
    const res = await db.betriebe.count();
    //Amount of SetPoints in DB
    const res2 = await db.setPoints.count();
    //If no Betriebe in DB, add Standart Betrieb which is used for testing. Can be deleted after First other betrieb is added
    if(res == 0){
      await addStandartBetrieb();
    }
    //If there are not 4 set point s in the db there is sth wrong and all setpoints will be restored to the default values
    if(res2 != 4) {
      await initSetPoints();
    }
  
  });

  async function addNewBetrieb() {
    await addBetrieb({
      name: 'Betriebsname',
      adresse: 'adresse',
      inhaber: 'inhaber',
      melkendeKühe: 0,
      trockenStehendeKühe: 0
    });
    const id = await getNewestBetriebID();
    console.log('typeof id:', typeof id);
    console.log('newID profile', id);
    location.href = '/';
    return false;
  }

  pageId.set('home');
  import { pageId, betriebsID } from '$lib/stores';
  //import { initDatabase } from '$lib/db';
  import { listSetPoints } from '$lib/db/setPoints';
</script>

<!-- HOME PAGE NAVBAR-->
<div class="navbar bg-primary text-primary-content sticky top-0 z-40">
  <div class="navbar-start px-4">
    <a class="btn btn-ghost" href="/">TMR Optimizer</a>
  </div>
</div>

<!-- Listing of all Betriebe -->

<div class="flex justify-center mt-12">
  <div class="card shadow-xl w-5/6 bg-base-300 p-4">
    <h1 class="w-full text-center text-3xl p-12">Betriebsauswahl</h1>
    <div class="flex flex-col items-stretch gap-2">
      {#each betriebe as betrieb}
        <div class="flex justify-between w-full p-6">
          <div>{betrieb.id}</div>
          <div>{betrieb.name}</div>
          <div>{betrieb.adresse}</div>
          <div>{betrieb.inhaber}</div>
          <!-- Button to choose Betrieb and go to next page (now futtermittel) -->
          <a
            class="btn btn-primary btn-circle"
            href="/content/betrieb/?betriebsID={betrieb.id || 0}"
            on:click={() => {
              betriebsID.set(betrieb.id || 0);
            }}><MdArrowForward /></a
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
      <button
        class="btn btn-primary mx-4"
        on:click={async () => {
          addNewBetrieb();
        }}>Neuer Betrieb</button
      >
    </div>
  </div>
</div>

<!-- Init Database for testing -->
<button
  on:click={async () => {
    //await initDatabase();
  }}>init</button
>
<button on:click={async () => listBetriebeDB()} class="btn-secondary p-2"
  >List all Betriebe in Console</button
>

<!-- Delete all Betriebe for testing -->
<button
  on:click={async () => {
    if (true) {
      deleteAllBetriebDB();
    }
  }}
  class="bg-red-600 text-white p-2">DELETE ALL BETRIEBE</button
>
