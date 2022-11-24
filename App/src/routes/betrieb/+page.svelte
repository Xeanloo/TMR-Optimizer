<script lang="ts">
  import InputLabel from '$lib/components/inputLabel.svelte';
  import { page } from '$lib/stores';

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
            <InputLabel name="Betrieb Name" holder="Name" />
            <InputLabel name="Adresse" holder="Adresse" />
            <InputLabel name="Inhaber" holder="Inhaber" />
            <InputLabel name="Kontakt" holder="Kontakt" />
            <InputLabel name="Anzahl Trockensteher" holder="Anzahl Trockensteher" />
            <InputLabel name="Anzahl melkende Kühe" holder="Anzahl melkende Kühe" />
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="flex justify-center ml-12 mr-12">
    <div class="grid grid-cols-2 gap-4 p-4 flex-grow bg-grey rounded-lg place-items-evenly">
      <button class="btn bg-green-600 w">Speichern</button>
      <button class="btn bg-red-600">Löschen</button>
    </div>
  </div>
</body>
