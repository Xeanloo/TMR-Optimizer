<script lang="ts">
  import {
    listFuttermittelByBetrieb,
    createFuttermittelDB,
    updateFuttermittel,
    getFuttermittel,
    deleteFuttermittel
  } from '$lib/db/cowFood';
  import { pageId, betriebsID, betriebsIDQueryParam } from '$lib/stores';
  import type { IBetrieb, IFuttermittel } from '$lib/types/db';
  import { backLink } from '$lib/stores';
  import { onMount } from 'svelte';
  import { get } from 'svelte/store';

  let betriebId: number;

  // Variables for displaying tasks in a paginited way
  let futtermitteln: IFuttermittel[] = [];

  // Variables for showing profile state
  let betrieb: IBetrieb | null = null;

  //vars to save input
  let futtmitName = '';
  let futtmitId = -1;
  let ts = 0;
  let mjnel = 0;
  let xp = 0;
  let lysin = 0;
  let staerke = 0;
  let zucker = 0;
  let ndf = 0;
  let rnb = 0;
  let adl = 0;
  let preis = 0;
  let eiweiß = 0;
  let energiedichte = 0;
  let bestStaerke = 0;
  let meth = 0;
  let previousCache = 0;
  let checkedVar = false;
  let istKF = false;

  onMount(async () => {
    backLink.set('/');
    const test = get(betriebsID);
    if (test) {
      betriebId = test;
    } else {
      betriebId = 0;
    }
    console.log('guttmit betID', betriebId);
    futtermitteln = await listFuttermittelByBetrieb(betriebId);
  });

  //get value of selected option in dropdown menu. returns id of selected food
  async function getSelectValue() {
    var selectedValue: number = +(document.getElementById('FuttMitDropdown') as HTMLInputElement)
      .value;
    return selectedValue;
  }

  //set values of input fields to values of selected food
  async function setValues(id: number) {
    var selectedFood = await getFuttermittel(id);
    if (selectedFood.id !== undefined) {
      futtmitId = selectedFood.id;
    }
    futtmitName = selectedFood.name;
    ts = selectedFood.tsInProzent;
    mjnel = selectedFood.mjNEL;
    xp = selectedFood.xp;
    lysin = selectedFood.lysin;
    staerke = selectedFood.staerke;
    zucker = selectedFood.zucker;
    ndf = selectedFood.ndf;
    rnb = selectedFood.rnb;
    adl = selectedFood.adl;
    preis = selectedFood.euroProKG;
    eiweiß = selectedFood.eiweiß;
    energiedichte = selectedFood.energiedichte;
    bestStaerke = selectedFood.bestStaerke;
    meth = selectedFood.meth;
    previousCache = selectedFood.mengeLetzteBerrechnung;
    checkedVar = selectedFood.checked;
    istKF = selectedFood.istKraftFutter;
  }

  //save input values to db if id is set, else create new food
  async function saveFood() {
    let food: IFuttermittel = {
      id: futtmitId,
      name: futtmitName,
      tsInProzent: ts,
      mjNEL: mjnel,
      xp: xp,
      lysin: lysin,
      staerke: staerke,
      zucker: zucker,
      ndf: ndf,
      rnb: rnb,
      adl: adl,
      euroProKG: preis,
      eiweiß: eiweiß,
      energiedichte: energiedichte,
      bestStaerke: bestStaerke,
      meth: meth,
      mengeLetzteBerrechnung: previousCache,
      betriebID: betriebId,
      checked: checkedVar,
      istKraftFutter: istKF
    };
    if (futtmitId !== -1) {
      let food: IFuttermittel = {
        id: futtmitId,
        name: futtmitName,
        tsInProzent: ts,
        mjNEL: mjnel,
        xp: xp,
        lysin: lysin,
        staerke: staerke,
        zucker: zucker,
        ndf: ndf,
        rnb: rnb,
        adl: adl,
        euroProKG: preis,
        eiweiß: eiweiß,
        energiedichte: energiedichte,
        bestStaerke: bestStaerke,
        meth: meth,
        mengeLetzteBerrechnung: previousCache,
        betriebID: betriebId,
        checked: checkedVar,
        istKraftFutter: istKF
      };
      await updateFuttermittel(food);
    } else {
      let food: IFuttermittel = {
        name: futtmitName,
        tsInProzent: ts,
        mjNEL: mjnel,
        xp: xp,
        lysin: lysin,
        staerke: staerke,
        zucker: zucker,
        ndf: ndf,
        rnb: rnb,
        adl: adl,
        euroProKG: preis,
        eiweiß: eiweiß,
        energiedichte: energiedichte,
        bestStaerke: bestStaerke,
        meth: meth,
        mengeLetzteBerrechnung: previousCache,
        betriebID: betriebId,
        checked: checkedVar,
        istKraftFutter: istKF
      };
      await createFuttermittelDB(food);
      window.location.reload();
    }
  }

  //Set values of input fields to default values if new food is created
  async function selectFunction() {
    let selectedValue = await getSelectValue();

    if (selectedValue === -999) {
      await refresh();
    } else {
      await setValues(selectedValue);
    }
  }

  async function refresh() {
    futtmitId = -1;
    futtmitName = '';
    ts = 0;
    mjnel = 0;
    xp = 0;
    lysin = 0;
    staerke = 0;
    zucker = 0;
    ndf = 0;
    rnb = 0;
    adl = 0;
    preis = 0;
    eiweiß = 0;
    energiedichte = 0;
    bestStaerke = 0;
    meth = 0;
    previousCache = 0;
    checkedVar = false;
    istKF = false;
  }

  pageId.set('futtermittel');
</script>

<div class="flex justify-center mt-12 mb-12 ">
  <div class="card w-5/6 bg-base-100 shadow-xl">
    <div class="flex justify-center">
      <!-- Dropdown to select saved Futtermittel for chosen betrieb or create new Futtermittel-->
      <select
        class="p-2 rounded-lg"
        name="Futtermittel"
        id="FuttMitDropdown"
        on:change={async () => {
          await selectFunction();
        }}
      >
        <option value="-999">Neue Futtermittel</option>
        {#each futtermitteln as futtmit}
          <option value={futtmit.id}>
            {futtmit.name}
          </option>
        {/each}
      </select>
      <div class="dropdown dropdown-hover" />
    </div>

    <!--------------input fields for creating new or changing values of chosen Futtermittel --------------->
    <div class="flex justify-center lg:flex-row">
      <div class="card bg-base-400 shadow-xl p-2">
        <div
          class="grid grid-cols-2 gap-4 flex-grow m-4 p-3 bg-base-100 rounded-lg place-items-center"
        >
          <!-------------------------- label for input name -------------------------->
          <label class="label" for="futtmitName"> Futtermittel Name </label>
          <input
            type="text"
            id="futtmitName"
            placeholder="Name"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={futtmitName}
          />
          <!--------------- checkbox to choose or unchoose futtermittel ------------>
          <!-- Value has to be binded -->
          <label class="label" for="futtmitChecked"> In Berechnung einbeziehen </label>
          <input
            type="checkbox"
            id="futtmitChecked"
            class="checkbox checkbox-primary checkbox-lg"
            bind:checked={checkedVar}
          />

          <!-------------------------- label for input ts -------------------------->
          <label class="label" for="ts"> TS </label>
          <input
            type="number"
            id="ts"
            placeholder="TS in %"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={ts}
          />
          <!-------------------------- label for input mjnel -------------------------->
          <label class="label" for="mjnel"> MJ NEL </label>
          <input
            type="number"
            id="mjnel"
            placeholder="TS in %"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={mjnel}
          />
          <!-------------------------- label for input XP -------------------------->
          <label class="label" for="xp"> XP </label>
          <input
            type="number"
            id="xp"
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={xp}
          />
          <!-------------------------- label for input lysin -------------------------->
          <label class="label" for="lysin"> Lysin </label>
          <input
            type="number"
            id="lysin"
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={lysin}
          />
          <!-------------------------- label for input staerke -------------------------->
          <label class="label" for="staerke"> Stärke </label>
          <input
            type="number"
            id="staerke"
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={staerke}
          />
          <!-------------------------- label for input staerke -------------------------->
          <!-------------------------- quick fix please review -------------------------->
          <label class="label" for="best Staerke"> best. Stärke </label>
          <input
            type="number"
            id="staerke"
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={bestStaerke}
          />
          <!-------------------------- label for input zucker -------------------------->
          <label class="label" for="zucker"> Zucker </label>
          <input
            type="number"
            id="zucker"
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={zucker}
          />
          <!-------------------------- label for input NDF -------------------------->
          <label class="label" for="ndf"> NDF </label>
          <input
            type="number"
            id="ndf"
            placeholder="NDF"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={ndf}
          />
          <!-------------------------- label for input rnb -------------------------->
          <label class="label" for="rnb"> RNB </label>
          <input
            type="number"
            id="ndf"
            placeholder="rnb"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={rnb}
          />
          <!-------------------------- label for input rnb -------------------------->
          <label class="label" for="adl"> ADL </label>
          <input
            type="number"
            id="adl"
            placeholder="ADL"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={adl}
          />
          <!-------------------------- label for input rnb -------------------------->
          <label class="label" for="preis"> Preis </label>
          <input
            type="number"
            id="preis"
            placeholder="preis"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={preis}
          />
        </div>
      </div>
    </div>

    <div class="flex justify-center ml-12 mr-12">
      <div class="grid grid-cols-2 gap-4 p-4 flex-grow bg-grey rounded-lg place-items-evenly">
        <!-- Button to save changes of Futtermittel-->
        <button
          class="btn bg-green-600 m-6"
          on:click={async () => {
            await saveFood();
          }}>Speichern</button
        >
        <!-- Button to delete Futtermittel from db-->
        <button
          class="btn bg-red-600 m-6"
          on:click={async () => {
            if (futtmitId !== -999 && futtmitId !== -1) {
              await deleteFuttermittel(futtmitId);
              futtermitteln = await listFuttermittelByBetrieb(betriebId);
              futtmitId = -999;
              refresh();
              let torefresh = window.location.href;
              console.log('torefresh= ', torefresh);
              let testPath = '/content/futtermittel' + { $betriebsIDQueryParam };
              console.log('testPath= ', testPath);
              return false;
            }
          }}>Löschen</button
        >
      </div>
    </div>
  </div>
</div>
<!-- Debug -->
<button on:click={async () => listFuttermittelByBetrieb(betriebId)} class="btn-secondary p-2"
  >List all Betriebe in Console</button
>
