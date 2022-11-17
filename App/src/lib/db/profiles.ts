import db, { betriebeDB } from '$lib/db';
import type { Betrieb} from '$lib/types/db';

export const createBetriebDB = async (betrieb: betriebeDB): Promise<Betrieb> => {
  const returnObject = await db.betriebe.add(betrieb);
  return { returnObject };
};

export const getBetriebDB = async (id: number): Promise<Betrieb> => {
  let res: Betrieb | undefined;
  try {
    res = await db.betriebeDB.get(id);
  } catch (error) {
    throw new Error(`Could not find Betrieb with id ${id}`);
  }
  if (!res) {
    throw new Error(`Could not find Betrieb with id ${id}`);
  }
  return res;
};

export const listBetriebeDB = async (
  page: number,
  pageSize: number,
  name: string | undefined = undefined
): Promise<{ betriebe: Betrieb[]; totalPages: number }> => {
  const res = name
    ? await db.betriebe
        .where('name')
        .startsWithIgnoreCase(name)
        .offset(page * pageSize)
        .limit(pageSize)
        .toArray()
    : await db.betriebe
        .offset(page * pageSize)
        .limit(pageSize)
        .toArray();
  const itemCount = await db.betriebeDB.count();
  return {
    betrieb: res,
    totalPages: Math.ceil(itemCount / pageSize)
  };
};
