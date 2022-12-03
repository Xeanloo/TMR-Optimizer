<script lang="ts">
  import InputLabel from '$lib/components/inputLabel.svelte';
  import { page } from '$lib/stores';
  import type { IBetrieb } from '$lib/types/db';
  import {addBetrieb, listBetriebeDB, deleteBetriebDB, updateBetriebDB} from '$lib/db/farmers';
  import db from '$lib/db';


  let placeholder = 'hello world';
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
  let selectedValue = '';

  let name = ''; 
  let adresse = '';
  let inhaber = '';
  let melkendeKuehe = 0;
  let trockensteher = 0;
  let id = 0;

  page.set('betrieb');
</script>

<body>
  <div class="flex justify-center">
    <div class="card bg-base-100 shadow-xl" />
  </div>

  <div class="flex justify-center mt-12 mb-12">
    <div class="card w-5/6 bg-base-100 shadow-xl p-2">
      <div class="flex justify-center lg:flex-row">
        <div class="card bg-base-400 shadow-xl p-2">
          <div
            class="grid grid-cols-2 gap-4 p-4 flex-grow mx-auto my-auto rounded-lg place-items-center"
          >
            <!-------------------------- label for input name -------------------------->
            <label class="label" for="name">
              Betriebsname
            </label>
            <input
              type="text"
              id=name
              placeholder="Betriebsname"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={name}
            />
            <!-------------------------- label for input adresse -------------------------->
            <label class="label" for="adresse">
              Adresse
            </label>
            <input
              type="text"
              id=adresse
              placeholder="adresse"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={adresse}
            />
            <!-------------------------- label for input inhaber -------------------------->
            <label class="label" for="inhaber">
              Inhaber
            </label>
            <input
              type="text"
              id=inhaber
              placeholder="Inhaber"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={inhaber}
            />
            <!-------------------------- label for input Trockensteher -------------------------->
            <label class="label" for="trockensteher">
              Anzahl Trockensteher
            </label>
            <input
              type="text"
              id=trockensteher
              placeholder="trockensteher"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={trockensteher}
            />
            <!-------------------------- label for input melkendeKuehe -------------------------->
            <label class="label" for="inhaber">
              Anzahl melkende Kühe
            </label>
            <input
              type="text"
              id=melkendeKuehe
              placeholder="melkendeKuehe"
              class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
              bind:value={melkendeKuehe}
            />
            <!-------------------------- end of input labels -------------------------->
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="flex justify-center ml-12 mr-12">
    <div class="grid grid-cols-2 gap-4 p-4 flex-grow bg-grey rounded-lg place-items-evenly">
      <button 
        class="btn bg-green-600" 
        on:click={async () => {
        await addBetrieb({
          name: name,
          adresse: adresse,
          inhaber: inhaber,
          melkendeKühe: melkendeKuehe,
          trockenStehendeKühe: trockensteher
        });
      }}>
      Speichern</button>
      <button class="btn bg-red-600">Löschen</button>
    </div>
  </div>
</body>
