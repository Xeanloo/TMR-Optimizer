<script lang="ts">
  import { onMount } from 'svelte';

  //colors
  const successColor = 'bg-success text-success-content';
  const warningColor = 'bg-warning text-warning-content';
  const errorColor = 'bg-error text-error-content';

  //norm values
  const tsMin = 35;
  const tsMax = 40;
  const mjMin = 5.9;
  const mjMax = 6.3;
  const xpMin = 13;
  const xpMax = 15;
  const stärkeMin = 15;
  const stärkeMax = 16.5;
  const bestStärkeMin = 0;
  const bestStärkeMax = 6;
  const zuckerMin = 2.5;
  const zuckerMax = 5;
  const zuckerStärkeMin = 0;
  const zuckerStärkeMax = 20;
  const pansenMin = 0;
  const pansenMax = 78;

  //vars to store results
  var menge: number[] = [];
  var tmValues: number[] = [];
  var tmSum = -99;
  var mengeSum = -99;
  var kostenSum = -99;
  var tsRes = -99;
  var mjRes = -99;
  var xpRes = -99;
  var stärkeRes = -99;
  var bestStärkeRes = -99;
  var zuckerRes = -99;
  var ndfRes = -99;
  var zuckerStärkeRes = -99;
  var pansenRes = -99;

  //vars to set colors
  var tsColor = errorColor;
  var mjColor = errorColor;
  var xpColor = errorColor;
  var stärkeColor = errorColor;
  var bestStärkeColor = errorColor;
  var zuckerColor = errorColor;
  var ndfColor = errorColor;

  var pansenColor = errorColor;
  var zuckerStärkeColor = errorColor;

  function UpdateColors() {
    //update tsColor
    if (tsRes < tsMin * 0.95 || tsRes > tsMax * 1.05) {
      tsColor = errorColor;
    } else if (tsRes < tsMin || tsRes > tsMax) {
      tsColor = warningColor;
    } else {
      tsColor = successColor;
    }
    //update mjColor
    if (mjRes < mjMin * 0.95 || mjRes > mjMax * 1.05) {
      mjColor = errorColor;
    } else if (mjRes < mjMin || mjRes > mjMax) {
      mjColor = warningColor;
    } else {
      mjColor = successColor;
    }
    //update xpColor
    if (xpRes < xpMin * 0.95 || xpRes > xpMax * 1.05) {
      xpColor = errorColor;
    } else if (xpRes < xpMin || xpRes > xpMax) {
      xpColor = warningColor;
    } else {
      xpColor = successColor;
    }
    //update stärkeColor
    if (stärkeRes < stärkeMin * 0.95 || stärkeRes > stärkeMax * 1.05) {
      stärkeColor = errorColor;
    } else if (stärkeRes < stärkeMin || stärkeRes > stärkeMax) {
      stärkeColor = warningColor;
    } else {
      stärkeColor = successColor;
    }
    //update bestStärkeRes
    if (bestStärkeRes < bestStärkeMin * 0.95 || bestStärkeRes > bestStärkeMax * 1.05) {
      bestStärkeColor = errorColor;
    } else if (bestStärkeRes < bestStärkeMin || bestStärkeRes > bestStärkeMax) {
      bestStärkeColor = warningColor;
    } else {
      bestStärkeColor = successColor;
    }
    //update zuckerColor
    if (zuckerRes < zuckerMin * 0.95 || zuckerRes > zuckerMax * 1.05) {
      zuckerColor = errorColor;
    } else if (zuckerRes < zuckerMin || zuckerRes > zuckerMax) {
      zuckerColor = warningColor;
    } else {
      zuckerColor = successColor;
    }
    //update pansenColor
    if (pansenRes < pansenMin * 0.95 || pansenRes > pansenMax * 1.05) {
      pansenColor = errorColor;
    } else if (pansenRes < zuckerStärkeMin || pansenRes > pansenMax) {
      pansenColor = warningColor;
    } else {
      pansenColor = successColor;
    }
    //update zuckerStärkeColor
    if (zuckerStärkeRes < zuckerStärkeMin * 0.95 || zuckerStärkeRes > zuckerStärkeMax * 1.05) {
      zuckerStärkeColor = errorColor;
    } else if (zuckerStärkeRes < zuckerStärkeMin || zuckerStärkeRes > zuckerStärkeMax) {
      zuckerStärkeColor = warningColor;
    } else {
      zuckerStärkeColor = successColor;
    }
  }

  function calculateValues() {
    for (let i = 0; i < futterMittelListe.length; i++) {
      tmValues[i] = parseFloat(
        (<HTMLInputElement>document.getElementById(futterMittelListe[i].name))?.value
      );
    }

    //calculate new tmSum amount
    tmSum = tmValues.reduce((accumulator: any, value: any) => {
      return accumulator + value;
    }, 0);

    //calculate Menge for each futtermittel
    for (let i = 0; i < futterMittelListe.length; i++) {
      menge[i] = (tmValues[i] * 100) / futterMittelListe[i].ts;
    }

    //calculate summ of Menge[]
    mengeSum = menge.reduce((accumulator: any, value: any) => {
      return accumulator + value;
    }, 0);

    //reset all variables
    tsRes = 0;
    kostenSum = 0;
    mjRes = 0;
    xpRes = 0;
    stärkeRes = 0;
    bestStärkeRes = 0;
    zuckerRes = 0;

    if (tmSum != 0) {
      //calcualte tsRes
      tsRes = (tmSum / mengeSum) * 100;

      for (let i = 0; i < futterMittelListe.length; i++) {
        //calculate kostenSum
        kostenSum += futterMittelListe[i].kosten * (menge[i] / 100);
        //calculate MJ MEL
        mjRes += futterMittelListe[i].mj * tmValues[i];
        //calculate XP
        xpRes += futterMittelListe[i].xp * tmValues[i];
        //calculate Stärke
        stärkeRes += futterMittelListe[i].stärke * tmValues[i];
        //calculate best. Stärke
        bestStärkeRes += futterMittelListe[i].bestStärke * tmValues[i];
        //calculate Zucker
        zuckerRes += futterMittelListe[i].zucker * tmValues[i];
      }
      //divide according to formulars
      mjRes /= tmSum;
      xpRes /= 10 * tmSum;
      stärkeRes /= 10 * tmSum;
      bestStärkeRes /= 10 * tmSum;
      zuckerRes /= 10 * tmSum;

      /*
      //calculate NDF
      ndfRes = 0;
      //sum of ndf*tm
      var sum = 0;
      //sum of ndf*tm if futterMittel is Gundfutter
      var sumGrundfutter = 0;
      for (let i = 0; i < futterMittelListe.length; i++) {
        sum += futterMittelListe[i].ndf * tmValues[i];
        //sum
        if (futterMittelListe[i].isGrundfutter) {
          sumGrundfutter += futterMittelListe[i].ndf * tmValues[i];
        }
      }
      ndfRes = 0;
      */
    }
    //calculate zuckerStärkeRes
    zuckerStärkeRes = zuckerRes + stärkeRes;

    //calculate pansenRes
    pansenRes = 0;
    if (stärkeRes != 0) {
      pansenRes = ((stärkeRes - bestStärkeRes) / stärkeRes) * 100;
    }

    UpdateColors();
  }

  //Hardcoded for now, pending database
  type Futtermittel = {
    name: string;
    isGrundfutter: boolean;
    ts: number;
    mj: number;
    xp: number;
    stärke: number;
    bestStärke: number;
    zucker: number;
    ndf: number;
    kosten: number;
  };
  const gras1: Futtermittel = {
    name: 'Grassilage 1',
    isGrundfutter: true,
    ts: 33.4,
    mj: 6.82,
    xp: 183,
    stärke: 21,
    bestStärke: 0,
    zucker: 83,
    ndf: 396,
    kosten: 4.8
  };
  const gras2: Futtermittel = {
    name: 'Grassilage 2',
    isGrundfutter: true,
    ts: 30.1,
    mj: 5.81,
    xp: 158,
    stärke: 0,
    bestStärke: 0,
    zucker: 10,
    ndf: 558,
    kosten: 4.2
  };
  const stroh: Futtermittel = {
    name: 'Stroh',
    isGrundfutter: true,
    ts: 86,
    mj: 3.7,
    xp: 39,
    stärke: 0,
    bestStärke: 0,
    zucker: 0,
    ndf: 811,
    kosten: 1.2
  };
  const eiweißSoja: Futtermittel = {
    name: 'Eiweis Soja',
    isGrundfutter: false,
    ts: 87,
    mj: 8.56,
    xp: 483,
    stärke: 66,
    bestStärke: 0,
    zucker: 108,
    ndf: 152,
    kosten: 16
  };
  const körnermais: Futtermittel = {
    name: 'Körnermais',
    isGrundfutter: false,
    ts: 88,
    mj: 8.39,
    xp: 106,
    stärke: 694,
    bestStärke: 277.6,
    zucker: 19,
    ndf: 76,
    kosten: 0
  };
  const futterfett: Futtermittel = {
    name: 'Futterfett',
    isGrundfutter: false,
    ts: 85,
    mj: 25,
    xp: 0,
    stärke: 0,
    bestStärke: 0,
    zucker: 0,
    ndf: 0,
    kosten: 0
  };
  const futterMittelListe = [gras1, gras2, stroh, eiweißSoja, körnermais, futterfett];

  onMount(async () => {
    calculateValues();
  });
</script>

<div class="flex justify-center mt-12">
  <div class="card overflow-x-auto bg-base-300 shadow-xl w-11/12">
    <table class="table w-full">
      <label class="swap">
        <input type="checkbox" />
        <div class="swap-on">Trockensteher</div>
        <div class="swap-off">Melkende Kühe</div>
      </label>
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
          <th>Kosten</th>
        </tr>
        <tr>
          <td />
          <td>{tmSum.toFixed(2)}</td>
          <td>{mengeSum.toFixed(2)}</td>
          <td class={tsColor}>{tsRes.toFixed(2)}</td>
          <td class={mjColor}>{mjRes.toFixed(2)}</td>
          <td class={xpColor}>{xpRes.toFixed(2)}</td>
          <td class={stärkeColor}>{stärkeRes.toFixed(2)}</td>
          <td class={bestStärkeColor}>{bestStärkeRes.toFixed(2)}</td>
          <td class={zuckerColor}>{zuckerRes.toFixed(2)}</td>
          <td class={ndfColor}>{ndfRes.toFixed(2)}</td>
          <td>{kostenSum.toFixed(2)}</td>
        </tr>
        {#each futterMittelListe as fm, i}
          <tr>
            <td>{fm.name}</td>
            <td>
              <input
                id={fm.name}
                type="number"
                class="input input-primary"
                value="0.0"
                step="0.05"
                min="0.0"
                on:change={() => {
                  calculateValues();
                }}
              />
            </td>
            <td>{Math.round(menge[i] * 100) / 100}</td>
            <td>{fm.ts.toFixed(2)}</td>
            <td>{fm.mj.toFixed(2)}</td>
            <td>{fm.xp.toFixed(2)}</td>
            <td>{fm.stärke.toFixed(2)}</td>
            <td>{fm.bestStärke.toFixed(2)}</td>
            <td>{fm.zucker.toFixed(2)}</td>
            <td>{fm.ndf.toFixed(2)}</td>
            <td>{fm.kosten.toFixed(2)}</td>
          </tr>
        {/each}
      </tbody>
    </table>

    <div>
      <div class="flex justify-center p-12">
        <table class="table-compact">
          <tr>
            <td>Pansenverfügbarer Anteil:</td>
            <td class={pansenColor}>{pansenRes.toFixed(2)}</td>
          </tr>
          <tr>
            <td>Zucker und Stärke</td>
            <td class={zuckerStärkeColor}>{zuckerStärkeRes.toFixed(2)}</td>
          </tr>
        </table>
      </div>
    </div>
  </div>
</div>

<style>
</style>
