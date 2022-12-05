<script lang="ts">
  import InputLabel from '$lib/components/inputLabel.svelte';
  import { pageId } from '$lib/stores';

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

  let selectedValue = '';
  pageId.set('futtermittel');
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
          <InputLabel name="TS" holder="%" />
          <InputLabel name="MJ NEL" holder="change" />
          <InputLabel name="XP" />
          <InputLabel name="Lysin" />
          <InputLabel name="Stärke" />
          <InputLabel name="Zucker" />
          <InputLabel name="NDF" holder="change" />
          <InputLabel name="RNB" holder="change" />
          <InputLabel name="ADL" holder="change" />
          <InputLabel name="Price" holder="in € pro Kg" />
        </div>
      </div>
    </div>
  </div>
</div>
