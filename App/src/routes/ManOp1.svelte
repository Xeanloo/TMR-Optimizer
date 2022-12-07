<script lang="ts">
  import { onMount } from 'svelte';

  var green = 'bg-green-600';
  var yellow = 'bg-yellow-600';
  var red = 'bg-red-600';

  var mjcolor = red;

  //vars to store results
  var tsr = -99;
  var mjr = 0;
  var xpr = 0;
  var stärkeRes = 0;
  //var bestStärkeRes = 0;
  var total = 0;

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
    tsr = tsr;

    //calculate new MJ MEL
    mjr = 0;
    if (total != 0) {
      for (let i = 0; i < futtermittel.length; i++) {
        mjr += futtermittel[i].mj * amounts[i];
      }
      mjr = mjr / total;
      mjr = Math.round(mjr * 100) / 100;
    }
    //color Mj result window
    if (mjr < mjTooLow) {
      mjcolor = red;
    } else if (mjr < mjLow) {
      mjcolor = yellow;
    } else {
      mjcolor = green;
    }

    //calculate new XP
    xpr = 0;
    if (total != 0) {
      for (let i = 0; i < futtermittel.length; i++) {
        xpr += futtermittel[i].xp * amounts[i];
      }
      xpr = xpr / (10 * total);
      xpr = Math.round(xpr * 100) / 100;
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
    stärkeRes = 0;
    if (total != 0) {
      for (let i = 0; i < futtermittel.length; i++) {
        stärkeRes += futtermittel[i].stärke * amounts[i];
      }
      stärkeRes = (stärkeRes / (1000 * total)) * 100;
      stärkeRes = Math.round(stärkeRes * 100) / 100;
    }
  }

  //Hardcoded for now, pending database
  type Futtermittel = {
    name: string;
    ts: number;
    mj: number;
    xp: number;
    stärke: number;
  };
  const mais: Futtermittel = {
    name: 'Maissilage',
    ts: 35.7,
    mj: 6.92,
    xp: 78,
    stärke: 331
  };
  const gras1: Futtermittel = {
    name: 'Grassilage 1',
    ts: 33.4,
    mj: 6.82,
    xp: 183,
    stärke: 21
  };
  const gras2: Futtermittel = {
    name: 'Grassilage 2',
    ts: 30.1,
    mj: 5.81,
    xp: 158,
    stärke: 0
  };
  const stroh: Futtermittel = {
    name: 'Stroh',
    ts: 86,
    mj: 3.7,
    xp: 39,
    stärke: 0
  };
  const eiweißSoja: Futtermittel = {
    name: 'Eiweis Soja',
    ts: 87,
    mj: 8.56,
    xp: 483,
    stärke: 66
  };
  const körnermais: Futtermittel = {
    name: 'Körnermais',
    ts: 88,
    mj: 8.39,
    xp: 106,
    stärke: 694
  };
  const futterfett: Futtermittel = {
    name: 'Futterfett',
    ts: 85,
    mj: 25,
    xp: 0,
    stärke: 0
  };
  const futtermittel = [mais, gras1, gras2, stroh, eiweißSoja, körnermais, futterfett];

  /*onMount(() => {
    var tableBody = document.getElementById('tb');

    //fill table with values of the futtermittel
    futtermittel.forEach((element) => {
      var row = document.createElement('tr');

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

      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.ts.toString()));
      row.appendChild(cell);

      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.mj.toString()));
      row.appendChild(cell);

      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.xp.toString()));
      row.appendChild(cell);

      cell = document.createElement('td');
      cell.appendChild(document.createTextNode(element.stärke.toString()));
      row.appendChild(cell);

      tableBody?.appendChild(row);
    });
  });*/
</script>

<div class="overflow-x-auto">
  <table id="t" class="table table-zebra table-compact">
    <thead>
      <tr>
        <th>Name</th>
        <th>Menge</th>
        <th>TS in %</th>
        <th>MJ NEL</th>
        <th>XP</th>
        <th>Stärke</th>
        <th>best. Stärke</th>
        <th>Zucker</th>
        <th>NDF</th>
        <th>P.f.A.</th>
        <th>Kosten Gundfutter</th>
        <th>Kosten Kraftfutter</th>
      </tr>
    </thead>
    <tbody id="tb">
      <tr>
        <td />
        <td>{total}</td>
        <td class={red} id="tsr">{tsr}</td>
        <td class={mjcolor} id="mjr">{mjr}</td>
        <td id="xpr">{xpr}</td>
        <td id="stärkeRes">{stärkeRes}</td>
      </tr>
    </tbody>
  </table>
</div>

<style>
</style>
