<script lang="ts">
  import { listFuttermittelByBetrieb, listFuttermittelByBetriebArr } from '$lib/db/cowFood';
  import { betriebsID, pageId } from '$lib/stores';
  import { dataset_dev } from 'svelte/internal';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import type { IBetrieb } from '$lib/types/db';
  import { getBetriebByID, listAllBetriebe } from '$lib/db/farmers';
  import { backLink } from '$lib/stores';
  import { get } from 'svelte/store';

  //imports, vars and functions for result display
  import { UpdateColors, FuttermittelAdapter, normAdapter, CalculateValues } from '$lib/displayFunctions';
  import { successColor, warningColor, errorColor } from '$lib/displayFunctions';
  import { CalculateMilkProduction } from '$lib/calculateMilkProduction';
  import { exportPDF } from '$lib/pdfExport/pdfExport';
  import type {
    ResultManOpt,
    ResultColorsManOpt,
    NormsManOpt,
    FutterMittelListe
  } from '$lib/types/view';
  import {
    getSetPointsMaxMelkend,
    getSetPointsMaxTrockensteher,
    getSetPointsMinMelkend,
    getSetPointsMinTrockensteher
  } from '$lib/db/setPoints';

  let weigth = 1;
  let fat = 1;

  //Bool for badge that is indicating running Optimization
  //let visibilityOptimizeMsg = false;
  let visible = false;
  let disabled = false;

  //Toggle for bottom of page
  //0 -> off
  //1 -> Milchbildung
  //2 -> Normen
  let toggle = 0;

  //inculdes all futtermitel of the current betrieb, filled dynamicly in OnMount
  let futterMittelListe: FutterMittelListe = [];

  //saves relevant norms, loaded from db in onMount()
  let norms: NormsManOpt;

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

  //takes data from python algo and returns FutterMittelListe
  function DataFutterMittelListAdapter(data: string) {
    data = data.replaceAll("[", "");
    data = data.replaceAll("]", "");

    let dataArr = data.split(",")

    if(+dataArr[dataArr.length -1] == 100000){
      return [];
    }

    for (let i = 0; i < futterMittelListe.length; i++){
      //futterMittelListe[i].tm = +dataArr[2*i+1];
      futterMittelListe[i].tm = (futterMittelListe[i].futterMittel.ts * +dataArr[2*i+1]) / 100
    }

    return futterMittelListe;
  }

  //end of imports, vars and functions for result display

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
    betriebId = parseInt($page.url.searchParams.get('betriebsID') || '0');
    betrieb = await getBetriebByID(betriebId);
    //await gotoPage(1);
    name = betrieb.name;
    adresse = betrieb.adresse;
    inhaber = betrieb.inhaber;
    melkendeKuehe = betrieb.melkendeKühe;
    trockensteher = betrieb.trockenStehendeKühe;
    betriebsID.set(betriebId);

    //get futtermittel from db
    let fml = await listFuttermittelByBetrieb(betriebId);
    for (let i = 0; i < fml.length; i++) {
      if (fml[i].checked == true) {
        futterMittelListe.push({
          futterMittel: FuttermittelAdapter(fml[i]),
          tm: 0,
          menge: 0
        });
      }
    }
  });

  let buttonLabel = 'Trockensteher (click zu ändern)'; //true = trockenstehende, false = melkende
  let buttonLabel2 = 'nur Grundfutter (click zu ändern)'; //true = nur Grundfutter, false = Grundfutter mit Kraftfutter optimieren

  pageId.set('optimieren');
</script>

<div class="flex justify-center mt-12 mb-12">
  <div class="card w-5/6 bg-base-100 shadow-xl p-2">
    <div class="flex justify-center lg:flex-row">
      <div class = "card w-4/6 bg-base-400 shadow-xl p-2 gap-3">
        <!-- Deprecated 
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
        >-->

        <!--Toggle to choose optimization with Milchkühe or Trockensteher-->
        <div class="flex justify-center p-2">
          <p class="pr-2">Trockensteher</p>
          <input type="checkbox" class="toggle" bind:checked={trock} />
          <p class="pl-2">Milchkühe</p>
        </div>

        <div class="flex justify-center p-2">
          <label class="label pr-4" for="grundfuttSumme"> Menge Grundfutter in kg </label>
          <input
            type="number"
            id="grundfuttSumme"
            placeholder=""
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={grundfuttSumme}
          />
        </div>

        <div class="flex justify-center p-2">
          <label class="label pr-4" for="kraftfuttSumme"> Menge Kraftfutter in kg </label>
          <input
            type="number"
            id="kraftfuttSumme"
            placeholder=""
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={kraftfuttSumme}
          />
        </div>

        <!-- Deprecated
        <button
          class="btn btn-secondary "
          on:click={() => {
            if (!nurGrundfutter) {
              buttonLabel2 = 'nur Grundfutter optimieren (click zu ändern)';
            } else {
              buttonLabel2 = 'Grundfutter mit Kraftfutter optimieren (click zu ändern)';
            }
            nurGrundfutter = !nurGrundfutter;
          }}>{buttonLabel2}</button
        >-->

        <!--Toggle to choose optimization with Kraftfutter oder without-->
        <div class="flex justify-center p-2">
          <p class="pr-2">Grundfutter mit Kraftfutter optimieren</p>
          <input type="checkbox" class="toggle" bind:checked={nurGrundfutter} />
          <p class="pl-2">nur mit Grundfutter optimieren</p>
        </div>

        <button
          class="btn p-2"
          {disabled}
          on:click={async () => {

            //disable button during optimisation
            disabled = true;

            //load norms from DN
            if (!trock) {
              norms = normAdapter(
                await getSetPointsMinTrockensteher(),
                await getSetPointsMaxTrockensteher()
              );
            } else {
              norms = normAdapter(await getSetPointsMinMelkend(), await getSetPointsMaxMelkend());
            }
            var a = await listFuttermittelByBetriebArr(betriebId);
            a.unshift(trock, nurGrundfutter, grundfuttSumme, kraftfuttSumme);
            var c = JSON.stringify(a);

            window.channelPython(c, (data) => {
              window.datas = data;

              console.log(data);

              //prepare results
            
              let fml = DataFutterMittelListAdapter(data);

              [result, futterMittelListe] = CalculateValues(fml);
              resultColors = UpdateColors(result, norms);

              resultColors = UpdateColors(result, norms);

              //display results
              visible = true;
              //enable button after optimisation
              disabled = false;
            });

          }}>OPTIMIEREN</button
        >
          <!-- Badge to show that Optimization is running -->
          {#if disabled}
          <div class="flex justify-center p-2">
            <span class="badge badge-primary badge-lg p-4">Optimierung läuft!</span>
          </div>
          {/if}

      </div>
    </div>

    {#if visible}
      <div class="flex justify-center lg:flex-row flex-none">
        <div class="card bg-base-400 shadow-xl p-2 gap-3">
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
              {#each futterMittelListe as fm}
                <tr>
                  <td>{fm.futterMittel.name}</td>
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
            </tbody>
          </table>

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
    {/if}
  </div>
</div>

<button
  on:click={() => {
    console.log(window.datas);
  }}
>
  opt
</button>
