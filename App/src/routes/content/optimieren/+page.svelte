<script lang="ts">
  import { pageId } from '$lib/stores';
  import { dataset_dev } from 'svelte/internal';
  //async function linker() {}
  pageId.set('optimieren');
</script>

<button
  on:click={async () => {
    let a = await getFuttermittel();
    //var s = ['id', 'wdc', 'sss'];
    //var a = s.toString();

    window.channelPython(a, (data) => {
      window.datas = data;
      console.log(data);
    });
  }}>pythonButton</button
>
<h1
  on:click={() => {
    console.log(window.datas);
  }}
>
  opt
</h1>
