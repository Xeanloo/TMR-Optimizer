<script lang="ts">
  import { onMount } from 'svelte';

  //colors
  var colorNotSet = 'bg-pink-600';
  var colorToHigh = 'bg-green-600';
  var colorHigh = 'bg-yellow-600';
  var colorGood = 'bg-green-600';
  var colorLow = 'bg-yellow-600';
  var colorToLow = 'bg-red-600';

  //vars to set colors
  var tsColor = colorNotSet;
  var mjColor = colorNotSet;
  var xpColor = colorNotSet;
  var stärkeColor = colorNotSet;
  var bestStärkeColor = colorNotSet;
  var zuckerColor = colorNotSet;
  var ndfColor = colorNotSet;
  var pfaColor = colorNotSet;

  var pansenColor = colorNotSet;
  var zuckerStärkeColor = colorNotSet;

  //vars to store results
  var total = -99;
  var tsRes = -99;
  var mjRes = -99;
  var xpRes = -99;
  var stärkeRes = -99;
  var bestStärkeRes = -99;
  var zuckerRes = -99;
  var ndfRes = -99;
  var kosten = -99;

  //Hardcoded limits for milk cows
  //TODO make dynamic
  var mjLow = 6.9;
  var mjTooLow = 6.693;

  function UpdateResult() {
    var amounts = [];

    for (let i = 0; i < futtermittel.length; i++) {
      amounts[i] = Number((<HTMLInputElement>document.getElementById(futtermittel[i].name))?.value);
    }

    //calculate new total amount
    total = amounts.reduce((accumulator: any, value: any) => {
      return accumulator + value;
    }, 0);
    total = Math.round(total * 100) / 100;

    //TODO
    //calcualte new TS

    //calculate new MJ MEL
    mjRes = 0;
    if (total != 0) {
      for (let i = 0; i < futtermittel.length; i++) {
        mjRes += futtermittel[i].mj * amounts[i];
      }
      mjRes = mjRes / total;
      mjRes = Math.round(mjRes * 100) / 100;
    }
    //color MJ result window
    if (mjRes < mjTooLow) {
      mjColor = colorToLow;
    } else if (mjRes < mjLow) {
      mjColor = colorLow;
    } else {
      mjColor = colorGood;
    }

    //calculate new XP
    xpRes = 0;
    if (total != 0) {
      for (let i = 0; i < futtermittel.length; i++) {
        xpRes += futtermittel[i].xp * amounts[i];
      }
      xpRes = xpRes / (10 * total);
      xpRes = Math.round(xpRes * 100) / 100;
    }

    //calculate new Stärke
    stärkeRes = 0;
    if (total != 0) {
      for (let i = 0; i < futtermittel.length; i++) {
        stärkeRes += futtermittel[i].stärke * amounts[i];
      }
      stärkeRes = (stärkeRes / (1000 * total)) * 100;
      stärkeRes = Math.round(stärkeRes * 100) / 100;
    }

    //calculate new best. Stärke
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
    bestStärke: 40,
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
  const futtermittel = [gras1, gras2, stroh, eiweißSoja, körnermais, futterfett];

  onMount(() => {
    var tableBody = document.getElementById('tb');

    //fill table with values of the futtermittel
    futtermittel.forEach((element) => {
      //create a new row for each futtermittel
      var row = document.createElement('tr');

      //create field for the mame of the futtermittel
      var cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.name));
      row.appendChild(cell);

      //creat input field for the amount of the futtermittel
      var input = document.createElement('input');
      input.id = element.name;
      input.type = 'number';
      input.className = 'input input-bordered input-sm w-full max-w-xs';
      input.value = '0.0';
      input.step = '0.1';
      input.min = '0.0';
      input.addEventListener('change', UpdateResult, true);
      cell = document.createElement('td');
      cell.appendChild(input);
      row.appendChild(cell);

      //create field for menge
      cell = document.createElement('td');
      cell.appendChild(document.createTextNode('HK'));
      row.appendChild(cell);

      //create field for TS
      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.ts.toString()));
      row.appendChild(cell);

      //ceate field for MJ
      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.mj.toString()));
      row.appendChild(cell);

      //create field for XP
      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.xp.toString()));
      row.appendChild(cell);

      //create field for stärke
      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.stärke.toString()));
      row.appendChild(cell);

      //create field for best. Stärke
      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.bestStärke.toString()));
      row.appendChild(cell);

      //create field for Zucker
      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.zucker.toString()));
      row.appendChild(cell);

      //create field for NDF
      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.ndf.toString()));
      row.appendChild(cell);

      //create field for kosten
      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.kosten.toString()));
      row.appendChild(cell);

      //append child to list
      tableBody?.appendChild(row);
    });
    UpdateResult();
  });
</script>

<div class="flex justify-center">
  <div class="card bg-base-100 shadow-xl mt-12 p-4">
    <div class="overflow-x-auto">
      <table id="t" class="table table-zebra table-compact">
        <thead>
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
        </thead>
        <tbody id="tb">
          <tr>
            <td />
            <td>{total}</td>
            <td>HK</td>
            <td class={tsColor}>{tsRes}</td>
            <td class={mjColor}>{mjRes}</td>
            <td class={xpColor}>{xpRes}</td>
            <td class={stärkeColor}>{stärkeRes}</td>
            <td class={bestStärkeColor}>{bestStärkeRes}</td>
            <td class={zuckerColor}>{zuckerRes}</td>
            <td class={ndfColor}>{ndfRes}</td>
            <td>{kosten}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div>
      <div class="flex justify-center p-12">
        <table class="table-compact">
          <tr>
            <td>TS in %</td>
            <td class={tsColor}>HK</td>
          </tr>
          <tr>
            <td>Pansenverfügbarer Anteil:</td>
            <td class={pansenColor}>HK</td>
          </tr>
          <tr>
            <td>Zucker und Stärke</td>
            <td class={zuckerStärkeColor}>HK</td>
          </tr>
        </table>
      </div>
    </div>
  </div>
</div>

<style>
</style>
