<script lang="ts">
  import { listTasksDB, createTaskDB } from '$lib/db/tasks';
  import type { DBTask } from '$lib/types/db';
  import { backLink } from '$lib/stores';
  import { onMount } from 'svelte';
  import db from '$lib/db';
  export let data: { profileId: string };

  const pageSize = 2;

  let tasks: DBTask[] = [];
  let page = 1;
  let totalPages = 1;

  const gotoPage = async (p: number) => {
    const res = await listTasksDB(p - 1, pageSize, parseInt(data.profileId));
    page = p;
    tasks = res.tasks;
    totalPages = res.totalPages;
  };

  onMount(async () => {
    backLink.set('/');
    await gotoPage(1);
  });
</script>

<div class="flex justify-center mt-12">
  <div class="card shadow-xl w-5/6 bg-base-300 p-4">
    <h1 class="w-full text-center text-3xl">Tasks</h1>
    <div class="flex flex-col items-stretch gap-2">
      {#each tasks as task}
        <div class="flex justify-between w-full">
          <div>{task.title}</div>
          <div />
        </div>
      {/each}
    </div>
    <div class="flex justify-center">
      <div class="btn-group">
        {#each Array(totalPages) as _, i}
          <button class="btn" on:click={() => gotoPage(i + 1)} class:btn-active={i + 1 === page}>
            {i + 1}
          </button>
        {/each}
      </div>
    </div>
  </div>
</div>

<button
  on:click={async () => {
    if ((await db.tasks.where('profile').equals(parseInt(data.profileId)).count()) === 0) {
      await Promise.all([
        createTaskDB({
          done: false,
          title: 'Task 1',
          description: 'Task 1 Description',
          profile: parseInt(data.profileId)
        }),
        createTaskDB({
          done: false,
          title: 'Task 2',
          description: 'Task 2 Description',
          profile: parseInt(data.profileId)
        }),
        createTaskDB({
          done: false,
          title: 'Task 3',
          description: 'Task 3 Description',
          profile: parseInt(data.profileId)
        }),
        createTaskDB({
          done: false,
          title: 'Task 4',
          description: 'Task 4 Description',
          profile: parseInt(data.profileId)
        })
      ]);
      gotoPage(1);
    }
  }}>init</button
>
