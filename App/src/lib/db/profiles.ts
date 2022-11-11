import db from '$lib/db';
import type { DBProfile } from '$lib/types/db';

export const createProfileDB = async (profile: DBProfile): Promise<DBProfile> => {
  if (profile.id) {
    throw new Error('You cannot specify an id when creating a profile');
  }
  const id = await db.profiles.add(profile);
  return { id, ...profile };
};

export const getProfileDB = async (id: number): Promise<DBProfile> => {
  let res: DBProfile | undefined;
  try {
    res = await db.profiles.get(id);
  } catch (error) {
    throw new Error(`Could not find profile with id ${id}`);
  }
  if (!res) {
    throw new Error(`Could not find profile with id ${id}`);
  }
  return res;
};

export const listProfilesDB = async (
  page: number,
  pageSize: number,
  name: string | undefined = undefined
): Promise<{ profiles: DBProfile[]; totalPages: number }> => {
  const res = name
    ? await db.profiles
        .where('name')
        .startsWithIgnoreCase(name)
        .offset(page * pageSize)
        .limit(pageSize)
        .toArray()
    : await db.profiles
        .offset(page * pageSize)
        .limit(pageSize)
        .toArray();
  const itemCount = await db.profiles.count();
  return {
    profiles: res,
    totalPages: Math.ceil(itemCount / pageSize)
  };
};
