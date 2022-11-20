<script lang="ts">
  import { backLink } from '$lib/stores';
  import type { DBProfile } from '$lib/types/db';
  import { onMount } from 'svelte';
  import { listProfilesDB, createProfileDB } from '$lib/db/profiles';
  import db from '$lib/db';
  import Paginate from '$lib/components/layout/paginate.svelte';
  import MdArrowForward from 'svelte-icons/md/MdArrowForward.svelte';

  const pageSize = 2;

  let profiles: DBProfile[] = [];
  let page = 1;
  let totalPages = 1;

  const gotoPage = async (p: number) => {
    const res = await listProfilesDB(p - 1, pageSize);
    page = p;
    profiles = res.profiles;
    totalPages = res.totalPages;
  };

  onMount(async () => {
    backLink.set(null);
    await gotoPage(1);
  });
</script>

<div class="flex justify-center mt-12">
  <div class="card shadow-xl w-5/6 bg-base-300 p-4">
    <h1 class="w-full text-center text-3xl">Profiles</h1>
    <div class="flex flex-col items-stretch gap-2">
      {#each profiles as profile}
        <div class="flex justify-between w-full">
          <div>{profile.name}</div>
          <a class="btn btn-primary btn-circle" href="/tasks?profileId={profile.id || 0}"
            ><MdArrowForward /></a
          >
        </div>
      {/each}
    </div>
    <div class="flex justify-center">
      <Paginate
        {page}
        {totalPages}
        on:gotoPage={(p) => {
          gotoPage(p.detail);
        }}
      />
    </div>
  </div>
</div>

<button
  class="btn btn-primary"
  on:click={async () => {
    if ((await db.profiles.count()) === 0) {
      await Promise.all([
        createProfileDB({ doneTasks: 0, name: 'John Doe' }),
        createProfileDB({ doneTasks: 0, name: 'Jane Doe' }),
        createProfileDB({ doneTasks: 0, name: 'John Smith' }),
        createProfileDB({ doneTasks: 0, name: 'Jane Smith' })
      ]);
      gotoPage(1);
    }
  }}>init</button
>
