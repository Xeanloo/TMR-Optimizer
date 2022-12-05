<script lang="ts">
  import { pageId, betriebsID, betriebsIDQueryParam } from '$lib/stores';
  pageId.set('home');
</script>

<div class="flex justify-center">
  <div class="card w-96 bg-base-100 shadow-xl m-12 p-12">
    <div class="flex justify-center">
      <div class="dropdown">
        <label tabindex="0" class="btn m-1">Betriebauswahl</label>
        <ul tabindex="0" class="p-2 shadow menu dropdown-content bg-base-100 rounded-box w-52">
          <li>
            <!-- sets betriebsID in page Store on click-->
            <button
              on:click={() => {
                betriebsID.set('betrieb1');
              }}>Betrieb 1</button
            >
          </li>
          <li>
            <button
              on:click={() => {
                betriebsID.set('betrieb2');
              }}>Betrieb 2</button
            >
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>
