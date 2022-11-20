<script>
  import InputLabel from '$lib/components/inputLabel.svelte';
</script>

<div class="container container mx-auto my-6 max-w-lg">
  <div class="dropdown dropdown-right">
    <label tabindex="0" class="btn m-1">Dropdown</label>
    <ul tabindex="0" class="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
      <li><a>Item 1</a></li>
      <li><a>Item 2</a></li>
    </ul>
  </div>
  <div class="flex flex-col w-full lg:flex-row">
    <div
      class="grid grid-cols-2 gap-3 flex-grow h-64 w-64 bg-primary rounded-box place-items-center"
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
