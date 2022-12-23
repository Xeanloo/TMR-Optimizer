<script lang="ts">
  import {
    listFuttermittelByBetrieb,
    createFuttermittelDB,
    updateFuttermittel,
    getFuttermittel,
    deleteFuttermittel
  } from '$lib/db/cowFood';
  import type { IBetrieb, IFuttermittel } from '$lib/types/db';
  import { getBetriebByID } from '$lib/db/farmers';
  import { backLink } from '$lib/stores';
  import { onMount } from 'svelte';
  import db from '$lib/db';
  import { page } from '$app/stores';
  import Paginate from '$lib/components/layout/paginate.svelte';

  import InputLabel from '$lib/components/inputLabel.svelte';
  import { pageId } from '$lib/stores';

  let betriebId: number;
  const pageSize = 1;

  // Variables for displaying tasks in a paginited way
  let futtermitteln: IFuttermittel[] = [];
  let currentFood: IFuttermittel | null = null;
  let currentPage = 1;
  let totalPages = 1;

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

  let selectedValue = '';

  //copy paste template
  /*
  const gotoPage = async (p: number) => {
    const res = await listFuttermittelByBetrieb(p - 1, pageSize, betriebId);
    currentPage = p;
    totalPages = res.totalPages;
  };
  */

  //copy paste template
  onMount(async () => {
    backLink.set('/');
    betriebId = parseInt($page.url.searchParams.get('betriebsID') || '0');
    console.log('guttmit betID', betriebId);
    futtermitteln = await listFuttermittelByBetrieb(betriebId);
    //await gotoPage(1);
  });

  function setCurrentFood(IFuttermittel: IFuttermittel) {
    currentFood = IFuttermittel;
  }

  //get value of selected option in dropdown menu. returns id of selected food
  async function getSelectValue() {
    var selectedValue: number = +(document.getElementById('FuttMitDropdown') as HTMLInputElement)
      .value;
    console.log('selectedValue: ' + selectedValue);
    return selectedValue;
  }

  //set values of input fields to values of selected food
  async function setValues(id: number) {
    console.log('id: ' + id);
    var selectedFood = await getFuttermittel(id);
    console.log('selectedFood: ' + selectedFood);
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

  pageId.set('futtermittel');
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
    } else {
      await setValues(selectedValue);
    }
  }

  //page.set('futtermittel');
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
        {#each futtermitteln as futtmit}
          <option value={futtmit.id}>
            {futtmit.name}
          </option>
        {/each}
        <option value="-999">Neue Futtermittel</option>
      </select>
      <div class="dropdown dropdown-hover">
        <!--------- OLD DROP DOWN MENU ------------>
        <!-------
        <label class="btn m-1">Futtermittel</label>
        <ul tabindex="0" class="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
          <li>Option 1</li>
          <li>Option 2</li>
          <li>Option 3</li>
        </ul>
        --------->
      </div>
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
            console.log('deleting futtmitId', futtmitId);
            await deleteFuttermittel(futtmitId);
            window.location.reload();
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
