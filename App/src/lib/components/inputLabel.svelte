<script>
  export let name = '';
  export let holder = 'in g pro Kg TS';
</script>

<!-- label for input form -->

<div class="form-control">
  <div class="label">
    <dix class="flex-1"> {name} </dix>
  </div>
</div>
<div>
  <input
    type="text"
    placeholder={holder}
    class="input w-full max-w-xs border-zinc-900 hover:border-transparent "
  />
</div>

<style>
</style>
