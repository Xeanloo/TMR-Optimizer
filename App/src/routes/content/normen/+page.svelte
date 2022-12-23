<script lang="ts">
  import {
    getSetPointsMinTrockensteher,
    getSetPointsMaxTrockensteher,
    getSetPointsMinMelkend,
    getSetPointsMaxMelkend,
    updateSetPoint,
    getElementById,
    listSetPoints,
  } from '$lib/db/setPoints';
  import type { ISetPoint,} from '$lib/types/db';
  import { backLink } from '$lib/stores';
  import { onMount } from 'svelte';
  import db from '$lib/db';
  import { page } from '$app/stores';
  import Paginate from '$lib/components/layout/paginate.svelte';

  import InputLabel from '$lib/components/inputLabel.svelte';
  import { pageId, betriebsID } from '$lib/stores';
  import { get } from 'svelte/store';

  //let betriebId: number;
  const pageSize = 1;

  // Variables for displaying tasks in a paginited way
  let setPoints: ISetPoint[] = [];
  let currentSetPoint: ISetPoint | null = null;
  let currentPage = 1;
  let totalPages = 1;

  // Variables for showing profile state
 // let betrieb: IBetrieb | null = null;

  //vars to save input
  let setPointBezeichnung = '';
  let setPointId = -1;
  let tsGehalt = 0;
  let energieDichte = 0;
  let peNDF = 0;
  let xPEiweiß = 0;
  let zucker = 0;
  let staerke = 0;
  let bestStaerke = 0;
  let zuckerUndStaerke = 0;
  let pansenverfügbarerAnteilDerStaerke = 0;

  let selectedValue = '';

  //copy paste template
  /*
  const gotoPage = async (p: number) => {
    const res = await listFuttermittelByBetrieb(p - 1, pageSize, betriebId);
    currentPage = p;
    totalPages = res.totalPages;
  };
  */

  //Was 
  //copy paste template
  onMount(async () => {
    backLink.set('/');
    //betriebId = parseInt($page.url.searchParams.get('betriebsID') || '0');
    setPoints = await listSetPoints();
    //await gotoPage(1);
  });

  function setCurrentSetPoint(iSetPoint: ISetPoint) {
    currentSetPoint = iSetPoint;
  }

  //Was?
  //get value of selected option in dropdown menu. returns id of selected setPoint
  async function getSelectValue() {
    var selectedValue: number = +(document.getElementById('FuttMitDropdown') as HTMLInputElement)
      .value;
    console.log('selectedValue: ' + selectedValue);
    return selectedValue;
  }

  //set values of input fields to values of selected setPoint
  async function setValues(id: number) {
    console.log('id: ' + id);
    var selectedsetPoint = await getSetPointById(id);
    console.log('selectedsetPoint: ' + selectedsetPoint);
    if (selectedsetPoint.id !== undefined) {
      setPointId = selectedsetPoint.id;
    }
    setPointBezeichnung = selectedsetPoint.bezeichnung;
    ts = selectedsetPoint.tsGehalt;
    energieDichte = selectedsetPoint.energieDichteMJ;
    peNDF = selectedsetPoint.peNDF;
    xPEiweiß = selectedsetPoint.xPEiweiß;
    zucker = selectedsetPoint.staerkezucker;
    staerke = selectedsetPoint.staerke;
    bestStaerke = selectedsetPoint.bestStaerke;
    zuckerUndStaerke = selectedsetPoint.zuckerUndStaerke;
    pansenverfügbarerAnteilDerStaerke = selectedsetPoint.pansenverfügbarerAnteilDerStaerke;
  }

  //save input values to db if id is set, else create new setPoint
  async function savesetPoint() {
    let setPoint: ISetPoint = {
      id: id,
      name: bezeichnung,
      tsGehalt: tsGehalt,
      energieDichteMJ: energieDichteMJ,
      peNDF: peNDF,
      xPEiweiß: xPEiweiß,
      zucker: zucker,
      staerke: staerke,
      bestStaerke: bestStaerke,
      zuckerUndStaerke: zuckerUndStaerke,
      pansenverfügbarerAnteilDerStaerke: pansenverfügbarerAnteilDerStaerke
    };
    if (setPointId !== -1) {
      let setPoint: ISetPoint = {
      id: id,
      name: bezeichnung,
      tsGehalt: tsGehalt,
      energieDichteMJ: energieDichteMJ,
      peNDF: peNDF,
      xPEiweiß: xPEiweiß,
      zucker: zucker,
      staerke: staerke,
      bestStaerke: bestStaerke,
      zuckerUndStaerke: zuckerUndStaerke,
      pansenverfügbarerAnteilDerStaerke: pansenverfügbarerAnteilDerStaerke
      };
      await updateSetPoint(setPoint);
    } else {
      let setPoint: ISetpoint = {
        id: id,
        name: bezeichnung,
        tsGehalt: tsGehalt,
        energieDichteMJ: energieDichteMJ,
        peNDF: peNDF,
        xPEiweiß: xPEiweiß,
        zucker: zucker,
        staerke: staerke,
        bestStaerke: bestStaerke,
        zuckerUndStaerke: zuckerUndStaerke,
        pansenverfügbarerAnteilDerStaerke: pansenverfügbarerAnteilDerStaerke
      };
      await addSetPoint(setPoint);
      window.location.reload();
    }
  }

  //Set values of input fields to default values if new setPoint is created
  async function selectFunction() {
    let selectedValue = await getSelectValue();

    if (selectedValue === -999) {
      let setPointBezeichnung = '';
    	let setPointId = -1;
      let tsGehalt = 0;
      let energieDichte = 0;
      let peNDF = 0;
      let xPEiweiß = 0;
      let zucker = 0;
      let staerke = 0;
      let bestStaerke = 0;
      let zuckerUndStaerke = 0;
      let pansenverfügbarerAnteilDerStaerke = 0;
    } else {
      await setValues(selectedValue);
    }
  }
  pageId.set('normen');
</script>

<div class="flex justify-center mt-12 mb-12 ">
  <div class="card w-5/6 bg-base-100 shadow-xl">
    <div class="flex justify-center">
      <!-- Dropdown to select SetPoint-->
      <select
        class="p-2 rounded-lg"
        name="SetPoint"
        id="SetPointDropDown"
        on:change={async () => {
          await selectFunction();
        }}
      >
        {#each setPoint as setPnT}
          <option value={setPnT.id}>
            {setPnT.name}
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

    <div class="flex justify-center lg:flex-row">
      <div class="card bg-base-400 shadow-xl p-2">
        <div
          class="grid grid-cols-2 gap-4 flex-grow m-4 p-3 bg-base-100 rounded-lg place-items-center"
        >
          <!-------------------------- label for input name -------------------------->
          <label class="label" for="setPnTName"> SetPointName </label>
          <input
            type="text"
            id="setPnTName"
            placeholder="Name"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={setPnTName}
          />

          <!-------------------------- label for input ts -------------------------->
          <label class="label" for="tsGehalt"> ts </label>
          <input
            type="number"
            id="tsGehalt"
            placeholder="tsGehalt in %"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={tsGehalt}
          />
          <!-------------------------- label for input EnergiedichteMJ -------------------------->
          <label class="label" for="energiedichteMJ"> energieDichteMJ </label>
          <input
            type="number"
            id="energiedichteMJ"
            placeholder="in MJ pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={energieDichteMJ}
          />
          <!-------------------------- label for input XP -------------------------->
          <label class="label" for="peNDF"> PENDF </label>
          <input
            type="number"
            id="peNDF"
            placeholder="peNDF"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent"
            bind:value={peNDF}
          />
          <!-------------------------- label for input yPEiweiß -------------------------->
          <label class="label" for="xPEiweiß"> xPEiweiß </label>
          <input
            type="number"
            id="xPEiweiß"
            placeholder="xPEiweiß"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={xPEiweiß}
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
          <!-------------------------- label for input staerke -------------------------->
          <label class="label" for="staerke"> Staerke </label>
          <input
            type="number"
            id="staerke"
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={staerke}
          />
          <!-------------------------- label for input bestStaerke -------------------------->
          <label class="label" for="bestStaerke"> bestStaerke </label>
          <input
            type="number"
            id="bestStaerke"
            placeholder="bestStaerke"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={bestStaerke}
          />
          <!-------------------------- label for input ZuckerUndStaerke -------------------------->
          <label class="label" for="zuckerUndStaerke"> ZuckerUndStaerke </label>
          <input
            type="number"
            id="zuckerUndStaerke"
            placeholder="zuckerUndStaerke"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={zuckerUndStaerke}
          />
          <!-------------------------- label for input pansenverfügbarerAnteilDerStaerke -------------------------->
          <label class="label" for="pansenverfügbarerAnteilDerStaerke"> pansenverfügbarerAnteilDerStaerke </label>
          <input
            type="number"
            id="pansenverfügbarerAnteilDerStaerke"
            placeholder="pansenverfügbarerAnteilDerStaerke"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={pansenverfügbarerAnteilDerStaerke}
          />
        </div>
      </div>
    </div>

    <div class="flex justify-center ml-12 mr-12">
      <div class="grid grid-cols-2 gap-4 p-4 flex-grow bg-grey rounded-lg place-items-evenly">
        <button
          class="btn bg-green-600 m-6"
          on:click={async () => {
            await savesetPoint();
          }}>Speichern</button
        >
      </div>
    </div>
  </div>
</div>
<button on:click={async () => listFuttermittelByBetrieb(betriebId)} class="btn-secondary p-2"
  >List all Betriebe in Console</button
>
