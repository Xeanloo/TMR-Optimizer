<script>
  import '../../app.css';
  import InputLabel from '$lib/components/inputLabel.svelte';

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
</script>

<body class="container bg-primary">
  <div class="container mx-auto my-auto max-w-lg">
    <div class="flex pt-3 justify-center">
      <select bind:value={selectedValue}>
        {#if placeholder}
          <option value="" disabled selected>{placeholder}</option>
        {/if}
        {#each options as option}
          <option value={option.value}>
            {option.label}
          </option>
        {/each}
      </select>
    </div>
    <div class="flex flex-col w-full lg:flex-row">
      <div
        class="grid grid-cols-2 gap-4 flex-grow m-4 p-3 bg-secondary rounded-lg place-items-center"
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
</body>

<style>
</style>
