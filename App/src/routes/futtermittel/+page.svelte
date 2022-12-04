<script lang="ts">
  import { listFuttermittelByBetrieb, createFuttermittelDB, updateFuttermittel } from '$lib/db/cowFood';
  import type { IBetrieb, IFuttermittel } from '$lib/types/db';
  import { getBetriebByID } from '$lib/db/farmers';
  import { backLink } from '$lib/stores';
  import { onMount } from 'svelte';
  import db from '$lib/db';
  import { page } from '$app/stores';
  import Paginate from '$lib/components/layout/paginate.svelte';

  import InputLabel from '$lib/components/inputLabel.svelte';
  //import { page } from '$lib/stores';

  let betriebId: number;
  const pageSize = 1;

  // Variables for displaying tasks in a paginited way
  let futtermitteln: IFuttermittel[] = [];
  let currentPage = 1;
  let totalPages = 1;

  // Variables for showing profile state
  let betrieb: IBetrieb | null = null;

  //copy paste template
  /*
  const gotoPage = async (p: number) => {
    const res = await listFuttermittelByBetrieb(p - 1, pageSize, betriebId);
    currentPage = p;
    totalPages = res.totalPages;
  };
  */

  //copy paste template
  onMount(async () => {
    backLink.set('/');
    betriebId = parseInt($page.url.searchParams.get('profileId') || '0');
    betrieb = await getBetriebByID(betriebId);
    futtermitteln = await listFuttermittelByBetrieb(betriebId);
    //await gotoPage(1);
  });

  let placeholder = 'Futtermittel';
  let options = [
    {
      label: 'Option 1',
      value: 'option1'
    },
    {
      label: 'Option 2',
      value: 'option2'
    },
    {
      label: 'Option 3',
      value: 'option3'
    }
  ];

  //vars to save input
  let FuttmitName = '';
  let ts = 0;
  let mjnel = 0;
  let xp = 0;
  let lysin = 0;
  let staerke = 0;
  let zucker = 0;
  let ndf = 0;
  let rnb = 0;
  let adl = 0;
  let preis = 0;

  let selectedValue = '';
  //page.set('futtermittel');
</script>

<div class="flex justify-center mt-12 mb-12">
  <div class="card w-5/6 bg-base-100 shadow-xl">
    <div class="flex justify-center">
      <div class="dropdown dropdown-hover">
        <label tabindex="0" class="btn m-1">Futtermittel</label>
        <ul tabindex="0" class="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
          <li><a>Option 1</a></li>
          <li><a>Option 2</a></li>
          <li><a>Option 3</a></li>
        </ul>
      </div>
    </div>

    <div class="flex justify-center lg:flex-row">
      <div class="card bg-base-400 shadow-xl p-2">
        <div
          class="grid grid-cols-2 gap-4 flex-grow m-4 p-3 bg-base-100 rounded-lg place-items-center"
        >
          <!-------------------------- label for input name -------------------------->
          <label class="label" for="FuttmitName">
            Futtermittel Name
          </label>
          <input
            type="text"
            id=FuttmitName
            placeholder="Name"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={FuttmitName}
          />
          <!-------------------------- label for input ts -------------------------->
          <label class="label" for="ts">
            TS
          </label>
          <input
            type="number"
            id=ts
            placeholder="TS in %"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={ts}
          />
          <!-------------------------- label for input mjnel -------------------------->
          <label class="label" for="mjnel">
            MJ NEL
          </label>
          <input
            type="number"
            id=mjnel
            placeholder="TS in %"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={mjnel}
          />
           <!-------------------------- label for input XP -------------------------->
           <label class="label" for="xp">
            XP
          </label>
          <input
            type="number"
            id=xp
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={xp}
          />
          <!-------------------------- label for input lysin -------------------------->
          <label class="label" for="lysin">
            Lysin
          </label>
          <input
            type="number"
            id=lysin
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={lysin}
          />
          <!-------------------------- label for input staerke -------------------------->
          <label class="label" for="staerke">
            Stärke
          </label>
          <input
            type="number"
            id=staerke
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={staerke}
          />
          <!-------------------------- label for input zucker -------------------------->
          <label class="label" for="zucker">
            Zucker
          </label>
          <input
            type="number"
            id=zucker
            placeholder="in g pro kg TS"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={zucker}
          />
          <!-------------------------- label for input NDF -------------------------->
          <label class="label" for="ndf">
            NDF
          </label>
          <input
            type="number"
            id=ndf
            placeholder="NDF"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={ndf}
          />
          <!-------------------------- label for input rnb -------------------------->
          <label class="label" for="rnb">
            RNB
          </label>
          <input
            type="number"
            id=ndf
            placeholder="rnb"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={rnb}
          />
          <!-------------------------- label for input rnb -------------------------->
          <label class="label" for="adl">
            ADL
          </label>
          <input
            type="number"
            id=adl
            placeholder="ADL"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={adl}
          />
          <!-------------------------- label for input rnb -------------------------->
          <label class="label" for="preis">
            Preis
          </label>
          <input
            type="number"
            id=preis
            placeholder="preis"
            class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
            bind:value={preis}
          />
        </div>
      </div>
    </div>
  </div>
</div>
