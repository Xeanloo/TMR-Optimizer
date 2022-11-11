import db from '$lib/db';
import type { DBTask } from '$lib/types/db';

export const createTaskDB = async (task: DBTask): Promise<DBTask> => {
  if (task.id) {
    throw new Error('You cannot specify an id when creating a task');
  }
  const id = await db.tasks.add(task);
  return { id, ...task };
};

export const listTasksDB = async (
  page: number,
  pageSize: number,
  profileID: number
): Promise<{ tasks: DBTask[]; totalPages: number }> => {
  const res = await db.tasks
    .where('profile')
    .equals(profileID)
    .offset(page * pageSize)
    .limit(pageSize)
    .toArray();
  const itemCount = await db.tasks.where('profile').equals(profileID).count();
  console.log(itemCount, res, pageSize);
  return {
    tasks: res,
    totalPages: Math.ceil(itemCount / pageSize)
  };
};

export const checkTaskDB = async (task: number | DBTask): Promise<DBTask> => {
  const id = typeof task === 'number' ? task : task.id;
  if (!id) {
    throw new Error('Cannot check a task without id.');
  }
  const oldTask = await db.tasks.get(id);
  if (!oldTask) {
    throw new Error(`Task with id ${id} does not exist.`);
  }
  await db.tasks.update(id, { done: true });
  const newTask = await db.tasks.get(id);
  if (!newTask) {
    throw new Error(`Task with id ${id} does not exist.`);
  }
  if (!oldTask.done) {
    const profile = await db.profiles.get(oldTask.profile);
    if (!profile) {
      throw new Error(`The profile (id=${oldTask.profile}) of given task does not exist`);
    }
    await db.profiles.update(oldTask.profile, { doneTasks: profile.doneTasks + 1 });
  }
  return newTask;
};
