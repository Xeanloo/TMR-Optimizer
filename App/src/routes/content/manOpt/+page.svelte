<script lang="ts">
  import type {
    FuttermittelManOpt,
    ResultManOpt,
    NormsManOpt,
    ResultColorsManOpt,
    FutterMittelListe
  } from '$lib/types/view';
  import { exportPDF } from '$lib/pdfExport/pdfExport';
  import { onMount } from 'svelte';
  import { listFuttermittelByBetrieb } from '$lib/db/cowFood';
  import {
    getSetPointsMaxMelkend,
    getSetPointsMaxTrockensteher,
    getSetPointsMinMelkend,
    getSetPointsMinTrockensteher
  } from '$lib/db/setPoints';
  import { CalculateMilkProduction } from '$lib/calculateMilkProduction';
  import { betriebsID } from '$lib/stores';
  import { get } from 'svelte/store';


  import{CalculateValues, FuttermittelAdapter, normAdapter, UpdateColors} from "$lib/displayFunctions";
  import{successColor, warningColor, errorColor} from "$lib/displayFunctions";

  //Toggle for bottom of page
  //0 -> off
  //1 -> Milchbildung
  //2 -> Nomrmen
  let toggle = 0;

  //saves id of current betrieb
  let id: number;

  //Variables needed to switch button text and load correct norms
  let trockensteher = true;
  let buttonLabel = 'Trockensteher';

  //saves norms for trockensteher, loaded from db in onMount()
  let normsTrokensteher: NormsManOpt;

  //saves norms for milchkühe, loaded form db in onMount()
  let normsMilchkühe: NormsManOpt;

  //saves currently relevant norms, set in onMount()
  let norms: NormsManOpt;

  //save the result, overwritten at runtime from calculateValues()
  let result: ResultManOpt = {
    tm: 0,
    menge: 0,
    ts: 0,
    mj: 0,
    xp: 0,
    stärke: 0,
    bestStärke: 0,
    zucker: 0,
    ndf: 0,
    kosten: 0,
    pansen: 0,
    zuckerStärke: 0
  };

  //saves the colors by field, overwritten at runtime from updateColors()
  let resultColors: ResultColorsManOpt = {
    tm: errorColor,
    menge: errorColor,
    ts: errorColor,
    mj: errorColor,
    xp: errorColor,
    stärke: errorColor,
    bestStärke: errorColor,
    zucker: errorColor,
    ndf: errorColor,
    kosten: errorColor,
    pansen: errorColor,
    zuckerStärke: errorColor
  };

  //inculdes all futtermitel of the current betrieb, filled dynamicly in OnMount
  let futterMittelListe: FutterMittelListe = [];

  //vars for calculation of Milkproduction
  let weigth = 1;
  let fat = 1;

  //get relevant data from db and calcualtes first results
  onMount(async () => {
    //get norms from database

    normsTrokensteher = normAdapter(
      await getSetPointsMinTrockensteher(),
      await getSetPointsMaxTrockensteher()
    );
    normsMilchkühe = normAdapter(await getSetPointsMinMelkend(), await getSetPointsMaxMelkend());

    //get id of current betrieb
    const test = get(betriebsID);
    if (test) {
      id = test;
    } else {
      id = 0;
    }

    //get futtermittel from db
    let fml = await listFuttermittelByBetrieb(id);

    for (let i = 0; i < fml.length; i++) {
      if (fml[i].checked == true) {
        futterMittelListe.push({
          futterMittel: FuttermittelAdapter(fml[i]),
          tm: 0,
          menge: 0
        });
      }
    }
    //curently cosidered norm, default is trockensteher
    norms = normsTrokensteher;

    //update displayed results and colors
    [result, futterMittelListe] = CalculateValues(futterMittelListe);
    resultColors = UpdateColors(result, norms);
  });
</script>

<div class="flex justify-center mt-12">
  <div class="card overflow-x-auto bg-base-300 shadow-xl w-11/12">
    <!-- This button and the toggle down below is redundant. One has to be set deprecated after Team-Meeting -->
    <!-- deprecated
    <button
      class="btn"
      on:click={() => {
        if (!trockensteher) {
          buttonLabel = 'Trockensteher';
          norms = normsTrokensteher;
        } else {
          buttonLabel = 'Milchkühe';
          norms = normsMilchkühe;
        }
        trockensteher = !trockensteher;
        resultColors = UpdateColors(result, norms);
      }}>{buttonLabel}</button
    >
    -->
    <!-- Toggle to choose between optimization for Milchkühe or Trockensteher -->
    <div class="flex justify-center p-2">
      <p class="pr-2">Milchkühe</p>
      <input
        type="checkbox" 
        class="toggle" 
        bind:checked={trockensteher}
        on:click={() => {
        if (!trockensteher) {
          norms = normsTrokensteher;
        } else {
          norms = normsMilchkühe;
        }
        trockensteher = !trockensteher;
        resultColors = UpdateColors(result, norms);
      }}/>
      <p class="pl-2">Trockensteher</p>
    </div>

    <!-- Table with results --> 
    <table class="table w-full">
      <tbody>
        <tr>
          <th>Name</th>
          <th>Trockenmasse</th>
          <th>Menge</th>
          <th>TS in %</th>
          <th>MJ NEL</th>
          <th>XP</th>
          <th>Stärke</th>
          <th>best. Stärke</th>
          <th>Zucker</th>
          <th>NDF</th>
          <th>ADL</th>
          <th>RNB</th>
          <th>Lysin</th>
          <th>Meth.</th>
          <th>Kosten</th>
        </tr>
        <tr>
          <!--create first row with results-->
          <td />
          <td>{result.tm.toFixed(2)}</td>
          <td>{result.menge.toFixed(2)}</td>
          <td class={resultColors.ts}>{result.ts.toFixed(2)}</td>
          <td class={resultColors.mj}>{result.mj.toFixed(2)}</td>
          <td class={resultColors.xp}>{result.xp.toFixed(2)}</td>
          <td class={resultColors.stärke}>{result.stärke.toFixed(2)}</td>
          <td class={resultColors.bestStärke}>{result.bestStärke.toFixed(2)}</td>
          <td class={resultColors.zucker}>{result.zucker.toFixed(2)}</td>
          <td class={resultColors.ndf}>{result.ndf.toFixed(2)}</td>
          <td />
          <td />
          <td />
          <td />
          <td>{result.kosten.toFixed(2)}</td>
        </tr>
        <!--for each futtermittel create a row with all relevant data-->
        {#each futterMittelListe as fm, i}
          <tr>
            <td>{fm.futterMittel.name}</td>
            <!--create input field for futtermittel-->
            <td>
              <input
                type="number"
                class="input input-primary"
                step="0.05"
                min="0.0"
                bind:value={fm.tm}
                on:change={() => {
                  [result, futterMittelListe] = CalculateValues(futterMittelListe);
                  resultColors = UpdateColors(result, norms);
                }}
              />
            </td>
            <td>{fm.menge.toFixed(2)}</td>
            <td>{fm.futterMittel.ts.toFixed(2)}</td>
            <td>{fm.futterMittel.mj.toFixed(2)}</td>
            <td>{fm.futterMittel.xp.toFixed(2)}</td>
            <td>{fm.futterMittel.stärke.toFixed(2)}</td>
            <td>{fm.futterMittel.bestStärke.toFixed(2)}</td>
            <td>{fm.futterMittel.zucker.toFixed(2)}</td>
            <td>{fm.futterMittel.ndf.toFixed(2)}</td>
            <td>{fm.futterMittel.adl.toFixed(2)}</td>
            <td>{fm.futterMittel.rnb.toFixed(2)}</td>
            <td>{fm.futterMittel.lysin.toFixed(2)}</td>
            <td>{fm.futterMittel.meth.toFixed(2)}</td>
            <td>{fm.futterMittel.kosten.toFixed(2)}</td>
          </tr>
        {/each}
        <!--end of if-->
      </tbody>
    </table>
    <!-- End of Result-Table -->

    <div>
      <!-- table to display results with no or multiple relevant colums-->
      <div class="flex justify-center p-12">
        <table class="table-compact">
          <tr>
            <td>Pansenverfügbarer Anteil:</td>
            <td class={resultColors.pansen}>{result.pansen.toFixed(2)}</td>
            <td></td>
          </tr>
          <tr/>
          <tr>
            <td>Zucker und Stärke</td>
            <td class={resultColors.zuckerStärke}>{result.zuckerStärke.toFixed(2)}</td>
            <td>
              
            </td>
          </tr>
        </table>
        <!-- Button for creating PDF file with calculated Results.
          Opens new browser window with PDF for now. -->
          <button
          class="btn"
          on:click={() => exportPDF(futterMittelListe, result, resultColors, trockensteher)}>
          Als PDF exportieren
        </button>
      </div>
      <div class="flex justify-center p-12">
        <button
        class="btn"
        on:click={() => toggle = 1}>
          Milchbildung
        </button>
        <button
        class="btn"
        on:click={() => toggle = 2}>
          Normen
        </button>

      </div>


      {#if toggle == 1}
        <div class="flex justify-center p-12">
        <!-- Button opens alert-window, so user can do inputs for the calculation of milk-production.
          Has to be reworked for better UI experience-->
          <table class="table-compact">
            <tr>
              <td>Durchschnittsgewicht Kühe in KG:</td>
              <td>Fettgehalt der Milch in %:</td>
            </tr>
            <tr>
              <td>
                <input
                  type="number"
                  class="input input-primary"
                  step="1"
                  min="0.0"
                  bind:value={weigth}
                />
              </td>
              <td>
                <input
                  type="number"
                  class="input input-primary"
                  step="0.1"
                  min="0.0"
                  bind:value={fat}
                />
              </td>
            </tr>
          </table>
        </div>
        <div class="flex justify-center p-12">
          <button
            class="btn"
            on:click={() => {
              let out = CalculateMilkProduction(result, weigth, fat);

              if (out) {
                window.alert('Milchbildung pro Kuh: ' + out.toFixed(2));
              } else {
                window.alert('Error');
              }
            }}>Milchbildung</button
          >
        </div>
      {/if}
      
      {#if toggle == 2}
        <div class="flex justify-center p-12">
          <table class="table">
            <tr>
              <td></td>
              <td>5% Unter</td>
              <td>Min</td>
              <td>Max</td>
              <td>5% über</td>
            </tr>
            <tr>
              <td>
                TS Gehalt der TMR in %
              </td>
              <td>
                {norms.tsMin * 0.95}
              </td>
              <td>
                {norms.tsMin}
              </td>
              <td>
                {norms.tsMax}
              </td>
              <td>
                {norms.tsMax * 1.05}
              </td>
            </tr>
            <tr>
              <td>
                Energiedichte in MJ NEL/kg TM
              </td>
              <td>
                {norms.mjMin * 0.95}
              </td>
              <td>
                {norms.mjMin}
              </td>
              <td>
                {norms.mjMax}
              </td>
              <td>
                {norms.mjMax * 1.05}
              </td>
            </tr>
            <tr>
              <td>
                peNDF in % pro kg TM
              </td>
              <td>
                {norms.ndfMin * 0.95}
              </td>
              <td>
                {norms.ndfMin}
              </td>
              <td>
                {norms.ndfMax}
              </td>
              <td>
                {norms.ndfMax * 1.05}
              </td>
            </tr>
            <tr>
              <td>
                XP, Eiweiß in % pro kg TM
              </td>
              <td>
                {norms.xpMin * 0.95}
              </td>
              <td>
                {norms.xpMin}
              </td>
              <td>
                {norms.xpMax}
              </td>
              <td>
                {norms.xpMax * 1.05}
              </td>
            </tr>
            <tr>
              <td>
                Zucker in % pro kg TM
              </td>
              <td>
                {norms.zuckerMin * 0.95}
              </td>
              <td>
                {norms.zuckerMin}
              </td>
              <td>
                {norms.zuckerMax}
              </td>
              <td>
                {norms.zuckerMax * 1.05}
              </td>
            </tr>
            <tr>
              <td>
                Stärke in % pro kg TM
              </td>
              <td>
                {norms.stärkeMin * 0.95}
              </td>
              <td>
                {norms.stärkeMin}
              </td>
              <td>
                {norms.stärkeMax}
              </td>
              <td>
                {norms.stärkeMax * 1.05}
              </td>
            </tr>
            <tr>
              <td>
                best. Stärke in % pro kg TM
              </td>
              <td>
                {norms.bestStärkeMin * 0.95}
              </td>
              <td>
                {norms.bestStärkeMin}
              </td>
              <td>
                {norms.bestStärkeMax}
              </td>
              <td>
                {norms.bestStärkeMax * 1.05}
              </td>
            </tr>
            <tr>
              <td>
                Zucker und Stärke in % pro kg TM
              </td>
              <td>
                {norms.zuckerStärkeMin * 0.95}
              </td>
              <td>
                {norms.zuckerStärkeMin}
              </td>
              <td>
                {norms.zuckerStärkeMax}
              </td>
              <td>
                {norms.zuckerStärkeMax * 1.05}
              </td>
            </tr>
            <tr>
              <td>
                pansenverfügbarer Anteil der Stärke in %
              </td>
              <td>
                {norms.pansenMin * 0.95}
              </td>
              <td>
                {norms.pansenMin}
              </td>
              <td>
                {norms.pansenMax}
              </td>
              <td>
                {norms.pansenMax * 1.05}
              </td>
            </tr>
          </table>
        </div>
      {/if}
    </div>
  </div>
</div>

<style>
</style>
