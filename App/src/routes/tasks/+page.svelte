<script lang="ts">
  import { listTasksDB, createTaskDB, checkTaskDB } from '$lib/db/tasks';
  import { getProfileDB } from '$lib/db/profiles';
  import type { DBTask, DBProfile } from '$lib/types/db';
  import { backLink } from '$lib/stores';
  import { onMount } from 'svelte';
  import db from '$lib/db';
  import { page } from '$app/stores';
  import Paginate from '$lib/components/layout/paginate.svelte';

  const pageSize = 2;

  let profileId: number;

  // Variables for displaying tasks in a paginited way
  let tasks: DBTask[] = [];
  let currentPage = 1;
  let totalPages = 1;

  // Variables for storing data to create new tasks
  let newTaskTitle = '';
  let newTaskDescription = '';

  // Variables for showing profile state
  let profile: DBProfile | null = null;

  const gotoPage = async (p: number) => {
    const res = await listTasksDB(p - 1, pageSize, profileId);
    currentPage = p;
    tasks = res.tasks;
    totalPages = res.totalPages;
  };

  onMount(async () => {
    backLink.set('/');
    profileId = parseInt($page.url.searchParams.get('profileId') || '0');
    profile = await getProfileDB(profileId);
    await gotoPage(1);
  });
</script>

<div class="flex flex-col items-center mt-12 gap-6">
  <div class="card shadow-xl w-5/6 bg-base-300 p-4">
    <h1 class="w-full text-center text-3xl">Profile: {profile?.name || 'Name'}</h1>
    {#if profile}
      <div class="flex justify-center">
        <span class="countdown font-mono text-6xl">
          <span style="--value:{profile.doneTasks};" />
        </span>
      </div>
    {/if}
  </div>
  <div class="card shadow-xl w-5/6 bg-base-300 p-4">
    <h1 class="w-full text-center text-3xl">Tasks</h1>
    <div class="flex flex-col items-stretch gap-2">
      {#each tasks as task}
        <div class="flex justify-between w-full">
          <div>{task.title}</div>
          <input
            type="checkbox"
            class="checkbox checkbox-primary"
            checked={task.done}
            on:click|preventDefault={async () => {
              if (!task.done) {
                await checkTaskDB(task);
                await gotoPage(currentPage);
                if (profile) {
                  profile = await getProfileDB(profileId);
                }
              }
            }}
          />
        </div>
      {/each}
    </div>
    <div class="flex justify-center">
      <Paginate
        page={currentPage}
        {totalPages}
        on:gotoPage={(p) => {
          gotoPage(p.detail);
        }}
      />
    </div>
  </div>
  <div class="card shadow-xl w-5/6 bg-base-300 p-4">
    <h1 class="w-full text-center text-3xl">New Task</h1>
    <div class="flex justify-evenly gap-4">
      <div class="form-control w-full max-w-xs">
        <label class="label" for="newTaskTitle">
          <span class="label-text">Title</span>
        </label>
        <input
          type="text"
          id="newTaskTitle"
          placeholder="Title"
          class="input input-bordered w-full max-w-xs"
          bind:value={newTaskTitle}
        />
      </div>
      <div class="form-control w-full max-w-xs">
        <label class="label" for="newTaskTitle">
          <span class="label-text">Description</span>
        </label>
        <input
          type="text"
          id="newTaskTitle"
          placeholder="Description"
          class="input input-bordered w-full max-w-xs"
          bind:value={newTaskDescription}
        />
      </div>
    </div>
    <div class="flex justify-center mt-4">
      <button
        class="btn btn-primary"
        on:click={async () => {
          await createTaskDB({
            title: newTaskTitle,
            description: newTaskDescription,
            profile: profileId,
            done: false
          });
          await gotoPage(currentPage);
        }}
      >
        Create
      </button>
    </div>
  </div>
</div>
<button
  on:click={async () => {
    if ((await db.tasks.where('profile').equals(profileId).count()) === 0) {
      await Promise.all([
        createTaskDB({
          done: false,
          title: 'Task 1',
          description: 'Task 1 Description',
          profile: profileId
        }),
        createTaskDB({
          done: false,
          title: 'Task 2',
          description: 'Task 2 Description',
          profile: profileId
        }),
        createTaskDB({
          done: false,
          title: 'Task 3',
          description: 'Task 3 Description',
          profile: profileId
        }),
        createTaskDB({
          done: false,
          title: 'Task 4',
          description: 'Task 4 Description',
          profile: profileId
        })
      ]);
      gotoPage(1);
    }
  }}>init</button
>
