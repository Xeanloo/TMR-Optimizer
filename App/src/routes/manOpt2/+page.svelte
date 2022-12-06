<script lang="ts">
  import type {
    FuttermittelManOpt,
    ResultManOpt,
    NormsManOpt,
    ResultColorsManOpt
  } from '$lib/types/view';
  import { onMount } from 'svelte';
  import { betriebsID } from '$lib/stores';

  //define additional colors
  const successColor = 'bg-success text-success-content';
  const warningColor = 'bg-warning text-warning-content';
  const errorColor = 'bg-error text-error-content';

  //Variables needed to switch button text and load correct norms
  let trockensteher = true;
  let buttonLabel = 'Trockensteher';

  //saves norms for trockensteher, loaded from db in onMount()
  let normsTrokensteher: NormsManOpt = {
    tsMin: 35,
    tsMax: 40,
    mjMin: 5.9,
    mjMax: 6.3,
    xpMin: 13,
    xpMax: 15,
    stärkeMin: 15,
    stärkeMax: 16.5,
    bestStärkeMin: 0,
    bestStärkeMax: 6,
    zuckerMin: 2.5,
    zuckerMax: 5,
    ndfMin: 28,
    ndfMax: 36,
    pansenMin: 0,
    pansenMax: 78,
    zuckerStärkeMin: 0,
    zuckerStärkeMax: 20
  };

  //saves norms for milchkühe, loaded form db in onMount()
  let normsMilchkühe: NormsManOpt = {
    tsMin: 35,
    tsMax: 40,
    mjMin: 6.9,
    mjMax: 100,
    xpMin: 15.8,
    xpMax: 17.25,
    stärkeMin: 0,
    stärkeMax: 22,
    bestStärkeMin: 0,
    bestStärkeMax: 6,
    zuckerMin: 0,
    zuckerMax: 6,
    ndfMin: 20,
    ndfMax: 100,
    pansenMin: 0,
    pansenMax: 78,
    zuckerStärkeMin: 0,
    zuckerStärkeMax: 26
  };

  //curently cosidered norm, default is trockensteher
  let norms: NormsManOpt = normsTrokensteher;

  //save the result, overwritten at runtime from CalculateValues()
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

  //saves the colors by field, overwritten at runtime from UpdateColors()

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

  const gras1: FuttermittelManOpt = {
    name: 'Grassilage 1',
    istGrundfutter: true,
    ts: 33.4,
    mj: 6.82,
    xp: 183,
    stärke: 21,
    bestStärke: 0,
    zucker: 83,
    ndf: 396,
    lysin: 0,
    meth: 0,
    kosten: 4.8
  };
  const gras2: FuttermittelManOpt = {
    name: 'Grassilage 2',
    istGrundfutter: true,
    ts: 30.1,
    mj: 5.81,
    xp: 158,
    stärke: 0,
    bestStärke: 0,
    zucker: 10,
    ndf: 558,
    lysin: 0,
    meth: 0,
    kosten: 4.2
  };
  const stroh: FuttermittelManOpt = {
    name: 'Stroh',
    istGrundfutter: true,
    ts: 86,
    mj: 3.7,
    xp: 39,
    stärke: 0,
    bestStärke: 0,
    zucker: 0,
    ndf: 811,
    lysin: 0,
    meth: 0,
    kosten: 1.2
  };
  const eiweißSoja: FuttermittelManOpt = {
    name: 'Eiweis Soja',
    istGrundfutter: false,
    ts: 87,
    mj: 8.56,
    xp: 483,
    stärke: 66,
    bestStärke: 0,
    zucker: 108,
    ndf: 0,
    lysin: 0,
    meth: 0,
    kosten: 16
  };
  const körnermais: FuttermittelManOpt = {
    name: 'Körnermais',
    istGrundfutter: false,
    ts: 88,
    mj: 8.39,
    xp: 106,
    stärke: 694,
    bestStärke: 277.6,
    zucker: 19,
    ndf: 0,
    lysin: 0,
    meth: 0,
    kosten: 0
  };
  const futterfett: FuttermittelManOpt = {
    name: 'Futterfett',
    istGrundfutter: false,
    ts: 85,
    mj: 25,
    xp: 0,
    stärke: 0,
    bestStärke: 0,
    zucker: 0,
    ndf: 0,
    lysin: 0,
    meth: 0,
    kosten: 0
  };

  //get relevant data from db and calcualtes first results
  onMount(async () => {
    //get norms from database

    //get Futtermittel from database and add to list
    futterMittelListe.push({ futterMittel: gras1, tm: 0, menge: 0 });
    futterMittelListe.push({ futterMittel: gras2, tm: 0, menge: 0 });
    futterMittelListe.push({ futterMittel: stroh, tm: 0, menge: 0 });
    futterMittelListe.push({ futterMittel: eiweißSoja, tm: 0, menge: 0 });
    futterMittelListe.push({ futterMittel: körnermais, tm: 0, menge: 0 });
    futterMittelListe.push({ futterMittel: futterfett, tm: 0, menge: 0 });

    //update displayed results and colors
    result = CalculateValues();
    resultColors = UpdateColors();
  });
</script>

<p>Aktuelle BetriebID: {$betriebsID}</p>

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
        </div>
      </div>
    </div>
  </div>
</div>

<style>
</style>
