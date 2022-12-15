<script lang="ts">
  import { listFuttermittelByBetriebArr } from '$lib/db/cowFood';
  import { betriebsID, pageId } from '$lib/stores';
  import { dataset_dev } from 'svelte/internal';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import type { IBetrieb } from '$lib/types/db';
  import { getBetriebByID, listAllBetriebe } from '$lib/db/farmers';
  import { backLink } from '$lib/stores';
  import { get } from 'svelte/store';

  let betriebId: number;
  const pageSize = 1;

  let name = '';
  let adresse = '';
  let inhaber = '';
  let melkendeKuehe = 0;
  let trockensteher = 0;

  // Variables for displaying tasks in a paginited way
  let betriebe: IBetrieb[] = [];
  let currentPage = 1;
  let totalPages = 1;

  // Variables for showing profile state
  let betrieb: IBetrieb | null = null;

  //copy paste template
  const gotoPage = async (p: number) => {
    const res = await listAllBetriebe(p - 1, pageSize);
    currentPage = p;
    betriebe = res.betriebe;
    totalPages = res.totalPages;
  };

  //copy paste template
  onMount(async () => {
    backLink.set('/');
    console.log('rndom', get(betriebsID));
    betriebId = parseInt($page.url.searchParams.get('betriebsID') || '0');
    console.log('rndom2', betriebId);
    betrieb = await getBetriebByID(betriebId);
    //await gotoPage(1);
    name = betrieb.name;
    adresse = betrieb.adresse;
    inhaber = betrieb.inhaber;
    melkendeKuehe = betrieb.melkendeKühe;
    trockensteher = betrieb.trockenStehendeKühe;
    betriebsID.set(betriebId);
  });

  pageId.set('optimieren');
</script>

<button
  on:click={async () => {
    var a = await listFuttermittelByBetriebArr(betriebId);
    //var a = s.toString();

    window.channelPython(a, (data) => {
      window.datas = data;
      console.log(data);
    });
  }}>pythonButton</button
>
<h1
  on:click={() => {
    console.log(window.datas);
  }}
>
  opt
</h1>
