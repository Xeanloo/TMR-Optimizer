<script lang="ts">
  import type {
    FuttermittelManOpt,
    ResultManOpt,
    NormsManOpt,
    ResultColorsManOpt
  } from '$lib/types/view';
  import { exportPDF } from '$lib/pdfExport';
  import { onMount } from 'svelte';
  import { betriebsID } from '$lib/stores';
  import { listFuttermittelByBetrieb } from '$lib/db/cowFood';
  import {
    getSetPointsMaxMelkend,
    getSetPointsMaxTrockensteher,
    getSetPointsMinMelkend,
    getSetPointsMinTrockensteher
  } from '$lib/db/setPoints';
  import type { IFuttermittel, ISetPoint } from '$lib/types/db';

  //define additional colors
  const successColor = 'bg-success text-success-content';
  const warningColor = 'bg-warning text-warning-content';
  const errorColor = 'bg-error text-error-content';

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
  let futterMittelListe: { futterMittel: FuttermittelManOpt; tm: number; menge: number }[] = [];

  //promts the user for input and calculates milk production per cow based on current values in result
  function CalculateMilkProduction() {
    let weightStr;
    let weight;
    while (true) {
      //promt user Input
      weightStr = window.prompt('Durchschnitsgewicht der Kühe in kg.', '0.0');
      //hadle missung input
      if (weightStr == null) {
        // if cancel is pressed return from function
        return;
      } else if (weightStr) {
        //convert input to int
        weight = parseFloat(weightStr);
        //check if weigth is a number and is bigger than 0
        if (!Number.isNaN(weight) && weight > 0) {
          break;
        }
      }
      window.alert('Die Eingabe muss eine positive Zahl sein');
    }

    let fatStr;
    let fat;
    while (true) {
      //promt user Input
      fatStr = window.prompt('Fettgehalt der Milch in %.', '0.0');
      //hadle missung input
      if (fatStr == null) {
        // if cancel is pressed return from function
        return;
      } else if (fatStr) {
        //convert input to int
        fat = parseFloat(fatStr);
        //check if weigth is a number and is bigger than 0
        if (!Number.isNaN(fat) && fat > 0) {
          break;
        }
      }
      window.alert('Die Eingabe muss eine positive Zahl sein');
    }

    let upkeep = 0.293 * weight ** 0.75;
    let need = 0.41 * fat + 1.51 + 0.1;
    let res = result.mj * result.tm - upkeep / need;

    window.alert('Milchbildung pro Kuh: ' + res.toFixed(2));
  }

  //updates cellcolors based on current values in result and norms
  //returns ResultColorsManOpt
  function UpdateColors(): ResultColorsManOpt {
    let resCol: ResultColorsManOpt = {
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

    let key;

    let resColKey: keyof typeof resCol;
    let resultKey: keyof typeof result;
    let normsMinKey: keyof typeof norms;
    let normsMaxKey: keyof typeof norms;

    //iterate over all keys in resCol, keys without proper values in norms are ignored
    for (key in resCol) {
      //turn key from string to actual key type for each object
      resColKey = key as keyof typeof resCol;
      resultKey = key as keyof typeof result;
      normsMinKey = (key + 'Min') as keyof typeof norms;
      normsMaxKey = (key + 'Max') as keyof typeof norms;

      //check if result is outside of the 5% grace region
      if (
        result[resultKey] < norms[normsMinKey] * 0.95 ||
        result[resultKey] > norms[normsMaxKey] * 1.05
      ) {
        resCol[resColKey] = errorColor;

        //check if result is inside of the 5% grace region but outside of the norm values
      } else if (result[resultKey] < norms[normsMinKey] || result[resultKey] > norms[normsMaxKey]) {
        resCol[resColKey] = warningColor;

        //result is inside norm values
      } else {
        resCol[resColKey] = successColor;
      }
    }
    return resCol;
  }

  //updates all dynamic values based on elements in futterMittleListe and current input
  //returns ResultManOpt
  function CalculateValues(): ResultManOpt {
    //create new result to return later
    let res: ResultManOpt = {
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

    for (let i = 0; i < futterMittelListe.length; i++) {
      //calculate Menge for each futtermittel
      futterMittelListe[i].menge =
        (futterMittelListe[i].tm * 100) / futterMittelListe[i].futterMittel.ts;
      //calculate summ of tm over all futtermittel
      res.tm += futterMittelListe[i].tm;
      //calculate summ of menge over all futtermittel
      res.menge += futterMittelListe[i].menge;
    }

    // prevent devision by 0
    if (res.tm != 0) {
      //calcualte ts
      res.ts = (res.tm / res.menge) * 100;

      for (let i = 0; i < futterMittelListe.length; i++) {
        //calculate kosten per kg instead of per 100kg
        res.kosten += futterMittelListe[i].futterMittel.kosten * (futterMittelListe[i].menge / 100);
        //calculate MJ MEL
        res.mj += futterMittelListe[i].futterMittel.mj * futterMittelListe[i].tm;
        //calculate XP
        res.xp += futterMittelListe[i].futterMittel.xp * futterMittelListe[i].tm;
        //calculate Stärke
        res.stärke += futterMittelListe[i].futterMittel.stärke * futterMittelListe[i].tm;
        //calculate best. Stärke
        res.bestStärke += futterMittelListe[i].futterMittel.bestStärke * futterMittelListe[i].tm;
        //calculate Zucker
        res.zucker += futterMittelListe[i].futterMittel.zucker * futterMittelListe[i].tm;
        //calculate NDF
        res.ndf += futterMittelListe[i].futterMittel.ndf * futterMittelListe[i].tm;
      }
      //divide according to formulars
      res.mj /= res.tm;
      res.xp /= 10 * res.tm;
      res.stärke /= 10 * res.tm;
      res.bestStärke /= 10 * res.tm;
      res.zucker /= 10 * res.tm;
      res.ndf = 0.8 * (res.ndf / 10 / res.tm);
    }
    //calculate zuckerStärkeRes
    res.zuckerStärke = res.zucker + res.stärke;

    //calculate pansenRes
    res.pansen = 0;
    if (res.stärke != 0) {
      res.pansen = ((res.stärke - res.bestStärke) / res.stärke) * 100;
    }

    return res;
  }

  function normAdapter(min: ISetPoint, max: ISetPoint) {
    const norm: NormsManOpt = {
      tsMin: min.tsGehalt,
      tsMax: max.tsGehalt,
      mjMin: min.energiedichteMJ,
      mjMax: max.energiedichteMJ,
      xpMin: min.xPEiweiß,
      xpMax: max.xPEiweiß,
      stärkeMin: min.staerke,
      stärkeMax: max.staerke,
      bestStärkeMin: min.bestStaerke,
      bestStärkeMax: max.bestStaerke,
      zuckerMin: min.zucker,
      zuckerMax: max.zucker,
      ndfMin: min.peNDF,
      ndfMax: max.peNDF,
      pansenMin: min.pansenverfügbarerAnteilDerStaerke,
      pansenMax: max.pansenverfügbarerAnteilDerStaerke,
      zuckerStärkeMin: min.zuckerUndStaerke,
      zuckerStärkeMax: max.zuckerUndStaerke
    };
    return norm;
  }

  function futtermittelAdapter(futtermittel: IFuttermittel) {
    const newFutter: FuttermittelManOpt = {
      name: futtermittel.name,
      istGrundfutter: !futtermittel.istKraftFutter,
      ts: futtermittel.tsInProzent,
      mj: futtermittel.mjNEL,
      xp: futtermittel.xp,
      stärke: futtermittel.staerke,
      bestStärke: futtermittel.bestStaerke,
      zucker: futtermittel.zucker,
      ndf: futtermittel.ndf,
      adl: futtermittel.adl,
      rnb: futtermittel.rnb,
      lysin: futtermittel.lysin,
      meth: futtermittel.meth,
      kosten: futtermittel.euroProKG
    };

    return newFutter;
  }

  //get relevant data from db and calcualtes first results
  onMount(async () => {
    //get norms from database
    normsTrokensteher = normAdapter(
      await getSetPointsMinTrockensteher(),
      await getSetPointsMaxTrockensteher()
    );
    normsMilchkühe = normAdapter(await getSetPointsMinMelkend(), await getSetPointsMaxMelkend());

    //get Futtermittel from database and add to list
    let id = 1;

    if ($betriebsID) {
      id = $betriebsID;
    } else {
      id = 1;
    }

    let fml = await listFuttermittelByBetrieb(id);

    for (let i = 0; i < fml.length; i++) {
      futterMittelListe.push({
        futterMittel: futtermittelAdapter(fml[i]),
        tm: 0,
        menge: 0
      });
    }
    //curently cosidered norm, default is trockensteher
    norms = normsTrokensteher;

    //update displayed results and colors
    result = CalculateValues();
    resultColors = UpdateColors();
  });
</script>

<div class="flex justify-center mt-12">
  <div class="card overflow-x-auto bg-base-300 shadow-xl w-11/12">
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
        resultColors = UpdateColors();
      }}>{buttonLabel}</button
    >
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
        {#each futterMittelListe as fm, i}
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
                  result = CalculateValues();
                  resultColors = UpdateColors();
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
      <div class="flex justify-center p-12">
        <table class="table-compact">
          <tr>
            <td>Pansenverfügbarer Anteil:</td>
            <td class={resultColors.pansen}>{result.pansen.toFixed(2)}</td>
          </tr>
          <tr>
            <td>Zucker und Stärke</td>
            <td class={resultColors.zuckerStärke}>{result.zuckerStärke.toFixed(2)}</td>
          </tr>
        </table>
        <div>
          <button class="btn" on:click={CalculateMilkProduction}>Milchbildung</button>
          <button class="btn" on:click={() => exportPDF(result)}>Als PDF exportieren</button>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
</style>
