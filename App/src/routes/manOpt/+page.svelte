<script lang="ts">
  import type { TWTableCellColor } from '$lib/types/style';
  import type {
    FuttermittelManOptFarben,
    FuttermittelManOpt,
    FuttermittelManOptWerte
  } from '$lib/types/view';
  import { pageId } from '$lib/stores';

  //Function that calculates the total values
  const calculateValues = (
    inputFuttermittel: { futterMittel: FuttermittelManOpt; menge: number }[]
  ): FuttermittelManOptWerte => {
    //Calculation not done, needs to be properly implemented
    // Mapping the array to calculate values weighted by the actual amount used
    // Then Reducing the array summing everything up
    const res1 = inputFuttermittel
      .map((fm) => ({
        menge: fm.menge,
        tsWeighted: fm.futterMittel.ts * fm.menge, //weighted ts to create weighted average later
        mj: fm.futterMittel.mj * fm.menge,
        xp: fm.futterMittel.xp * fm.menge,
        stärke: fm.futterMittel.stärke * fm.menge,
        bestStärke: fm.futterMittel.bestStärke * fm.menge,
        zucker: fm.futterMittel.zucker * fm.menge,
        ndf: fm.futterMittel.ndf * fm.menge,
        kosten: fm.futterMittel.kosten * fm.menge
      }))
      .reduce(
        (acc, fm) => ({
          menge: acc.menge + fm.menge,
          tsWeighted: acc.tsWeighted + fm.tsWeighted,
          mj: acc.mj + fm.mj,
          xp: acc.xp + fm.xp,
          stärke: acc.xp + fm.xp,
          bestStärke: acc.bestStärke + fm.bestStärke,
          zucker: acc.zucker + fm.zucker,
          ndf: acc.ndf + fm.ndf,
          kosten: acc.kosten + fm.kosten
        }),
        {
          menge: 0,
          tsWeighted: 0,
          mj: 0,
          xp: 0,
          stärke: 0,
          bestStärke: 0,
          zucker: 0,
          ndf: 0,
          kosten: 0
        }
      );
    // Creating result, dividing tsWeighted by menge to create weighted average
    const res: FuttermittelManOptWerte = {
      ts: res1.tsWeighted / res1.menge,
      ...res1
    };
    // Removing keys inserted in the "...res1" that are not needed
    delete (res as { tsWeighted?: number }).tsWeighted;
    delete (res as { menge?: number }).menge;
    return res;
  };

  const calculateValueColors = (values: FuttermittelManOptWerte): FuttermittelManOptFarben => {
    const successColor: TWTableCellColor = 'bg-success text-success-content';
    const warningColor: TWTableCellColor = 'bg-warning text-warning-content';
    const errorColor: TWTableCellColor = 'bg-error text-error-content';
    const secondaryColor: TWTableCellColor = 'bg-secondary text-secondary-content';
    const res: FuttermittelManOptFarben = {
      ts: secondaryColor,
      mj: secondaryColor,
      xp: secondaryColor,
      stärke: secondaryColor,
      bestStärke: secondaryColor,
      zucker: secondaryColor,
      ndf: secondaryColor,
      kosten: values.kosten > 50 ? errorColor : values.kosten > 30 ? warningColor : successColor
    };
    return res;
  };

  let result: FuttermittelManOptWerte = {
    ts: 0,
    mj: 0,
    xp: 0,
    stärke: 0,
    bestStärke: 0,
    zucker: 0,
    ndf: 0,
    kosten: 0
  };
  let resultColors: FuttermittelManOptFarben = calculateValueColors(result);

  let totalMenge: number = 0;

  //Hardcoded for now
  let futterMittelListe: { futterMittel: FuttermittelManOpt; menge: number }[] = [
    {
      futterMittel: {
        name: 'Stroh',
        istGrundfutter: true,
        ts: 86,
        mj: 3.7,
        xp: 39,
        stärke: 0,
        bestStärke: 0,
        zucker: 0,
        ndf: 811,
        kosten: 1.2
      },
      menge: 0
    },
    {
      futterMittel: {
        name: 'Eiweis Soja',
        istGrundfutter: false,
        ts: 87,
        mj: 8.56,
        xp: 483,
        stärke: 66,
        bestStärke: 0,
        zucker: 108,
        ndf: 152,
        kosten: 16
      },
      menge: 0
    }
  ];

  pageId.set('manOpt');
</script>

<div class="flex justify-center mt-12">
  <div class="card overflow-x-auto bg-base-300 shadow-xl w-11/12">
    <table>
      <thead>
        <tr>
          <th class="p-2">Name</th>
          <th class="p-2">Trockenmasse</th>
          <th class="p-2">Menge</th>
          <th class="p-2">TS in %</th>
          <th class="p-2">MJ NEL</th>
          <th class="p-2">XP</th>
          <th class="p-2">Stärke</th>
          <th class="p-2">best. Stärke</th>
          <th class="p-2">Zucker</th>
          <th class="p-2">NDF</th>
          <th class="p-2">Kosten</th>
        </tr>
      </thead>
      <tbody>
        <tr class="bg-base-200">
          <td />
          <td>{totalMenge}</td>
          <td>HK</td>
          <td class="{resultColors.ts} overflow-x-hidden">{result.ts.toFixed(2)}</td>
          <td class="{resultColors.mj} overflow-x-hidden">{result.mj}</td>
          <td class="{resultColors.xp} overflow-x-hidden">{result.xp.toFixed(2)}</td>
          <td class="{resultColors.stärke} overflow-x-hidden">{result.stärke.toFixed(2)}</td>
          <td class="{resultColors.bestStärke} overflow-x-hidden">{result.bestStärke.toFixed(2)}</td
          >
          <td class="{resultColors.zucker} overflow-x-hidden">{result.zucker.toFixed(2)}</td>
          <td class="{resultColors.ndf} overflow-x-hidden">{result.ndf.toFixed(2)}</td>
          <td class="{resultColors.kosten} overflow-x-hidden">{result.kosten.toFixed(2)}</td>
        </tr>
        {#each futterMittelListe as fm, i}
          <tr class={i % 2 == 1 ? 'bg-base-200' : ''}>
            <td>{fm.futterMittel.name}</td>
            <td
              ><input
                type="number"
                class="input input-primary"
                bind:value={fm.menge}
                on:change={() => {
                  totalMenge = futterMittelListe.reduce((acc, fm) => acc + fm.menge, 0);
                  result = calculateValues(futterMittelListe);
                  resultColors = calculateValueColors(result);
                }}
              />
            </td>
            <td>HK</td>
            <td>{fm.futterMittel.ts}</td>
            <td>{fm.futterMittel.mj}</td>
            <td>{fm.futterMittel.xp}</td>
            <td>{fm.futterMittel.stärke}</td>
            <td>{fm.futterMittel.bestStärke}</td>
            <td>{fm.futterMittel.zucker}</td>
            <td>{fm.futterMittel.ndf}</td>
            <td>{fm.futterMittel.kosten}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
  td {
    padding: 0.5rem;
  }
</style>
