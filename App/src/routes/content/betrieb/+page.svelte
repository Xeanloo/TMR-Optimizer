<script lang="ts">
  import InputLabel from '$lib/components/inputLabel.svelte';
  import { page } from '$app/stores';
  import { pageId, betriebsID } from '$lib/stores';
  import type { IBetrieb } from '$lib/types/db';
  import { getBetriebByID, listAllBetriebe } from '$lib/db/farmers';
  import { addBetrieb, listBetriebeDB, deleteBetriebDB, updateBetriebDB } from '$lib/db/farmers';
  import db from '$lib/db';
  import { backLink } from '$lib/stores';
  import { onMount } from 'svelte';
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

  pageId.set('betrieb');
</script>

<body>
  <div class="flex justify-center mt-12 mb-12">
    <div class="card w-5/6 bg-base-100 shadow-xl p-2">
      <div class="flex justify-center lg:flex-row">
        <div class="card bg-base-400 shadow-xl p-2">
          <div
            class="grid grid-cols-2 gap-4 p-4 flex-grow mx-auto my-auto rounded-lg place-items-center"
          >
            <!-------------------------- label for input name -------------------------->
            <label class="label" for="name"> Betriebsname </label>
            <input
              type="text"
              id="name"
              placeholder="Betriebsname"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={name}
            />
            <!-------------------------- label for input adresse -------------------------->
            <label class="label" for="adresse"> Adresse </label>
            <input
              type="text"
              id="adresse"
              placeholder="adresse"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={adresse}
            />
            <!-------------------------- label for input inhaber -------------------------->
            <label class="label" for="inhaber"> Inhaber </label>
            <input
              type="text"
              id="inhaber"
              placeholder="Inhaber"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={inhaber}
            />
            <!-------------------------- label for input Trockensteher -------------------------->
            <label class="label" for="trockensteher"> Anzahl Trockensteher </label>
            <input
              type="text"
              id="trockensteher"
              placeholder="trockensteher"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={trockensteher}
            />
            <!-------------------------- label for input melkendeKuehe -------------------------->
            <label class="label" for="inhaber"> Anzahl melkende Kühe </label>
            <input
              type="text"
              id="melkendeKuehe"
              placeholder="melkendeKuehe"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={melkendeKuehe}
            />
            <!-------------------------- end of input labels -------------------------->
          </div>
        </div>
      </div>

      <!-- Button to save changes to db -->
      <div class="flex justify-center ml-12 mr-12">
        <div class="grid grid-cols-2 gap-4 p-4 flex-grow bg-grey rounded-lg place-items-evenly">
          <button
            class="btn bg-green-600 m-6"
            on:click={async () => {
              await updateBetriebDB({
                id: betriebId,
                name: name,
                adresse: adresse,
                inhaber: inhaber,
                melkendeKühe: melkendeKuehe,
                trockenStehendeKühe: trockensteher
              });
            }}
          >
            Speichern</button
          >

          <!-- Button to delete Betrieb from db. Deletes also all Futtermittel with this betriebId from db. -->
          <button
            class="btn bg-red-600 m-6"
            on:click={async () => {
              await deleteBetriebDB(betriebId);
              location.href = '/';
            }}>Löschen</button
          >
        </div>
      </div>
    </div>
  </div>

  <!-- Debug -->
  <button
    class="btn btn-primary"
    on:click={async () => {
      await updateBetriebDB({
        id: betriebId,
        name: name,
        adresse: adresse,
        inhaber: inhaber,
        melkendeKühe: melkendeKuehe,
        trockenStehendeKühe: trockensteher
      });
      location.href = '/content/futtermittel/?betriebId=' + betriebId;
    }}>Speichern und weiter</button
  >
</body>
