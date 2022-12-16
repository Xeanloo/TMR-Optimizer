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
  let grundfuttSumme = 0;
  let kraftfuttSumme = 0;

  // Variables for displaying tasks in a paginited way
  let betriebe: IBetrieb[] = [];
  let currentPage = 1;
  let totalPages = 1;

  let trock = true; //true = trockenstehende, false = melkende
  let nurGrundfutter = true; //true = nur Grundfutter, false = Grundfutter mit Kraftfutter optimieren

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

  let buttonLabel = 'Trockensteher'; //true = trockenstehende, false = melkende
  let buttonLabel2 = 'nur Grundfutter'; //true = nur Grundfutter, false = Grundfutter mit Kraftfutter optimieren

  pageId.set('optimieren');
</script>

<div class="flex justify-center lg:flex-row flex-none">
  <div class="card bg-base-400 shadow-xl p-2 gap-3">
    <button
      class="btn btn-primary"
      on:click={() => {
        if (!trock) {
          buttonLabel = 'Milchkühe (click zu ändern)';
        } else {
          buttonLabel = 'Trockensteher (click zu ändern)';
        }
        trock = !trock;
      }}>{buttonLabel}</button
    >

    <label class="label" for="grundfuttSumme"> Summe von Grundfutter </label>
    <input
      type="number"
      id="grundfuttSumme"
      placeholder=""
      class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
      bind:value={grundfuttSumme}
    />

    <label class="label" for="kraftfuttSumme"> Summe von Kraftfutter </label>
    <input
      type="number"
      id="kraftfuttSumme"
      placeholder=""
      class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
      bind:value={kraftfuttSumme}
    />

    <button
      class="btn btn-secondary "
      on:click={() => {
        if (!nurGrundfutter) {
          buttonLabel2 = 'nur Grundfutter optimieren (click zu ändern)';
        } else {
          buttonLabel2 = 'Grundfutter mit Kraftufutter optimieren (click zu ändern)';
        }
        nurGrundfutter = !nurGrundfutter;
      }}>{buttonLabel2}</button
    >

    <button
      class="btn btn-accent"
      on:click={async () => {
        var a = await listFuttermittelByBetriebArr(betriebId);
        a.unshift(trock, nurGrundfutter, grundfuttSumme, kraftfuttSumme);
        //var a = s.toString();

        window.channelPython(a, (data) => {
          window.datas = data;
          console.log(data);
        });
      }}>OPTIMIZE</button
    >
  </div>
</div>

<h1
  on:click={() => {
    console.log(window.datas);
  }}
>
  opt
</h1>
