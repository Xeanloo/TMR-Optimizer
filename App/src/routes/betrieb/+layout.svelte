<script>
  import InputLabel from '$lib/components/inputLabel.svelte';
  import '../../app.css';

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
</script>

<body>
  <div class="container mx-auto my-auto max-w-lg rounded-lg p-4 bg-primary">
    <div
      class="grid grid-cols-2 gap-4 p-4 flex-grow mx-auto my-auto bg-secondary rounded-lg place-items-center"
    >
      <InputLabel name="Betrieb Name" holder="Name" />
      <InputLabel name="Adresse" holder="Adresse" />
      <InputLabel name="Inhaber" holder="Inhaber" />
      <InputLabel name="Kontak" holder="Kontakt" />
      <div class="form-control">
        <div class="label">
          <dix class="flex-1"> Anzahl Tiere </dix>
        </div>
      </div>
      <div>
        <input
          type="text"
          placeholder="Anzahl Trockenmeister"
          class="input w-full max-w-xs border-zinc-900 my-2"
        />
        <input
          type="text"
          placeholder="Anzahl melkende Kühe"
          class="input w-full max-w-xs border-zinc-900"
        />
      </div>
    </div>
  </div>

  <div class="grid grid-cols-2 gap-4 p-4 flex-grow bg-secondary rounded-lg place-items-evenly">
    <button class="btn bg-green-600 w">Speichern</button>
    <button class="btn bg-red-600">Löschen</button>
  </div>
</body>
