<script lang="ts">
  import { fly } from 'svelte/transition';
  export let url: URL | undefined = undefined;
  export let toggle: boolean | undefined = undefined;
  let href: string | undefined;
  const pageTransitionDuration = 300;
  $: href = url?.href;
</script>

{#key toggle}
  {#key href}
    <div
      in:fly={{ x: -5, duration: pageTransitionDuration, delay: pageTransitionDuration }}
      out:fly={{ x: 5, duration: pageTransitionDuration }}
    >
      <slot />
    </div>
  {/key}
{/key}
