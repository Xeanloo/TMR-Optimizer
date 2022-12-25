<script lang="ts">
  import {
    getSetPointsMinTrockensteher,
    getSetPointsMaxTrockensteher,
    getSetPointsMinMelkend,
    getSetPointsMaxMelkend,
    updateSetPoint,
    listSetPoints,
    getSetPointById
  } from '../../../lib/db/setPoints';
  import type { ISetPoint,} from '../../../lib/types/db';
  import { backLink } from '../../../lib/stores';
  import { onMount } from 'svelte';
  import db from '../../../lib/db';
  import { page } from '$app/stores';
  import Paginate from '../../../lib/components/layout/paginate.svelte';

  import InputLabel from '../../../lib/components/inputLabel.svelte';
  import { pageId, betriebsID } from '../../../lib/stores';
  import { get } from 'svelte/store';

  //let betriebId: number;
  const pageSize = 1;

  // Variables for displaying tasks in a paginited way
  let setPoint: ISetPoint[] = [];
  let currentSetPoint: ISetPoint | null = null;
  let currentPage = 1;
  let totalPages = 1;

  // Variables for showing profile state
 // let betrieb: IBetrieb | null = null;

  //vars to save input
  let sbezeichnung = '';
  let sid = -1;
  let stsGehalt = 0;
  let senergieDichteMJ = 0;
  let speNDF = 0;
  let sxPEiweiß = 0;
  let szucker = 0;
  let sstaerke = 0;
  let sbestStaerke = 0;
  let szuckerUndStaerke = 0;
  let spansenverfügbarerAnteilDerStaerke = 0;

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
    setPoint = await listSetPoints();
  });

  function setCurrentSetPoint(iSetPoint: ISetPoint) {
    currentSetPoint = iSetPoint;
  }

  //Was?
  //get value of selected option in dropdown menu. returns id of selected setPoint
  async function getSelectValue() {
    var selectedValue: number = +(document.getElementById('SetPointDropdown') as HTMLInputElement)
      .value;
    console.log('selectedValue: ' + selectedValue);
    setCurrentSetPoint(await getSetPointById(selectedValue));
    return selectedValue;
  }

  //set values of input fields to values of selected setPoint
  async function setValues(id: number) {
    console.log('id: ' + id);
    var selectedsetPoint = await getSetPointById(id);
    console.log('selectedsetPoint: ' + selectedsetPoint);
    if (selectedsetPoint.id !== undefined) {
      sid = selectedsetPoint.id;
    }
    sbezeichnung = selectedsetPoint.bezeichnung;
    stsGehalt = selectedsetPoint.tsGehalt;
    senergieDichteMJ = selectedsetPoint.energiedichteMJ;
    speNDF = selectedsetPoint.peNDF;
    sxPEiweiß = selectedsetPoint.xPEiweiß;
    szucker = selectedsetPoint.zucker;
    sstaerke = selectedsetPoint.staerke;
    sbestStaerke = selectedsetPoint.bestStaerke;
    szuckerUndStaerke = selectedsetPoint.zuckerUndStaerke;
    spansenverfügbarerAnteilDerStaerke = selectedsetPoint.pansenverfügbarerAnteilDerStaerke;
  }

  //save input values to db if id is set, else create new setPoint
  async function savesetPoint() {
    let nSetPoint: ISetPoint = {
      id: sid,
      bezeichnung: sbezeichnung,
      tsGehalt: stsGehalt,
      energiedichteMJ: senergieDichteMJ,
      peNDF: speNDF,
      xPEiweiß: sxPEiweiß,
      zucker: szucker,
      staerke: sstaerke,
      bestStaerke: sbestStaerke,
      zuckerUndStaerke: szuckerUndStaerke,
      pansenverfügbarerAnteilDerStaerke: spansenverfügbarerAnteilDerStaerke
    };
    await updateSetPoint(nSetPoint);
    window.location.reload();
  }


  //Set values of input fields to default values if new setPoint is created
  async function selectFunction() {
    let selectedValue = await getSelectValue();

    if (selectedValue === -999) {
      let sbezeichnung = '';
    	let sId = -1;
      let stsGehalt = 0;
      let senergieDichteMJ = 0;
      let speNDF = 0;
      let sxPEiweiß = 0;
      let szucker = 0;
      let sstaerke = 0;
      let sbestStaerke = 0;
      let szuckerUndStaerke = 0;
      let spansenverfügbarerAnteilDerStaerke = 0;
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
        id="SetPointDropdown"
        on:change={async () => {
          await selectFunction();
        }}
      >
        {#each setPoint as setPnt}
          <option value={setPnt.id}>
            {setPnt.bezeichnung}
          </option>
        {/each}
        <option value="-999">Normen</option>
      </select>
      <div class="dropdown dropdown-hover">
      </div>
    </div>

    <div class="flex justify-center lg:flex-row">
      <div class="card bg-base-400 shadow-xl p-2">
        <div
          class="grid grid-cols-2 gap-4 flex-grow m-4 p-3 bg-base-100 rounded-lg place-items-center"
        >
          <!-------------------------- label for input name -------------------------->
          <label class="label" for="setPointName"> SetPointName </label>
          <input
            type="text"
            id="setPointName"
            placeholder="Name"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={sbezeichnung}
          />

          <!-------------------------- label for input ts -------------------------->
          <label class="label" for="tsGehalt"> ts </label>
          <input
            type="number"
            id="tsGehalt"
            placeholder="tsGehalt in %"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={stsGehalt}
          />
          <!-------------------------- label for input EnergiedichteMJ -------------------------->
          <label class="label" for="energiedichteMJ"> EnergieDichteMJ </label>
          <input
            type="number"
            id="energiedichteMJ"
            placeholder="in MJ pro kg TS"
            class = "input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={senergieDichteMJ}
          />
          <!-------------------------- label for input peNDF -------------------------->
          <label class="label" for="peNDF"> PENDF </label>
          <input
            type="number"
            id="peNDF"
            placeholder="peNDF"
            class ="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={speNDF}
          />
          <!-------------------------- label for input xPEiweiß -------------------------->
          <label class="label" for="xPEiweiß"> XPEiweiß </label>
          <input
            type="number"
            id="xPEiweiß"
            placeholder="xPEiweiß"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={sxPEiweiß}
          />
          <!-------------------------- label for input zucker -------------------------->
          <label class="label" for="zucker"> Zucker </label>
          <input
            type="number"
            id="zucker"
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={szucker}
          />
          <!-------------------------- label for input staerke -------------------------->
          <label class="label" for="staerke"> Staerke </label>
          <input
            type="number"
            id="staerke"
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={sstaerke}
          />
          <!-------------------------- label for input bestStaerke -------------------------->
          <label class="label" for="bestStaerke"> bestStaerke </label>
          <input
            type="number"
            id="bestStaerke"
            placeholder="bestStaerke"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={sbestStaerke}
          />
          <!-------------------------- label for input ZuckerUndStaerke -------------------------->
          <label class="label" for="zuckerUndStaerke"> ZuckerUndStaerke </label>
          <input
            type="number"
            id="zuckerUndStaerke"
            placeholder="zuckerUndStaerke"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={szuckerUndStaerke}
          />
          <!-------------------------- label for input pansenverfügbarerAnteilDerStaerke -------------------------->
          <label class="label" for="pansenverfügbarerAnteilDerStaerke"> pansenverfügbarerAnteilDerStaerke </label>
          <input
            type="number"
            id="pansenverfügbarerAnteilDerStaerke"
            placeholder="pansenverfügbarerAnteilDerStaerke"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={spansenverfügbarerAnteilDerStaerke}
          />
        </div>
      </div>
    </div>
    <div class="flex justify-center ml-12 mr-12">
      
        <button
          class="btn bg-green-600 m-6"
          on:click={async () => {
            savesetPoint();
          }}>Speichern</button
        >
     
    </div>
  </div>
</div>