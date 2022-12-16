import db from '$lib/db';
import type { IFuttermittel } from '$lib/types/db';

//adds a new Futtermittel to the database
export const createFuttermittelDB = async (food: IFuttermittel): Promise<IFuttermittel> => {
  //if (food.id) {
  //  throw new Error('You cannot specify an id when creating a Futtermittel');
  //}
  const id = await db.futtermittel.add(food);
  return { id, ...food };
};

//Pagination zum durchgehen
export const listFuttermittelDB = async (
  page: number,
  pageSize: number,
  givenID: number
): Promise<{ futtermittel: IFuttermittel[]; totalPages: number }> => {
  const res = await db.futtermittel
    .where('id')
    .equals(givenID)
    .offset(page * pageSize)
    .limit(pageSize)
    .toArray();
  const itemCount = await db.futtermittel.count();
  return {
    futtermittel: res,
    totalPages: Math.ceil(itemCount / pageSize)
  };
};

//returns an array of Futtermittel for the given Betrieb by its IDS P stands for Pagination
export const listFuttermittelByBetriebP = async (
  page: number,
  pageSize: number,
  givenBetriebID: number
): Promise<{ futtermittel: IFuttermittel[]; totalPages: number }> => {
  const res = await db.futtermittel
    .where('betriebID')
    .equals(givenBetriebID)
    .offset(page * pageSize)
    .limit(pageSize)
    .toArray();
  const itemCount = await db.futtermittel.count();
  return {
    futtermittel: res,
    totalPages: Math.ceil(itemCount / pageSize)
  };
};

//returns an array of Futtermittel for the given Betrieb by its IDS
export const listFuttermittelByBetrieb = async (
  givenBetriebID: number
): Promise<IFuttermittel[]> => {
  const res = await db.futtermittel.where('betriebID').equals(givenBetriebID).toArray();
  //const itemCount = await db.futtermittel.count();
  return res;
};

//returns an array of Futtermittel(Object->Array) for the given Betrieb by its IDS
export const listFuttermittelByBetriebArr = async (
  givenBetriebID: number
): Promise<IFuttermittel[]> => {
  const res = await db.futtermittel.where('betriebID').equals(givenBetriebID).toArray();
  //const itemCount = await db.futtermittel.count();
  var arr = [];
  for (let i in res) {
    arr.push(Object.entries(res[i]));
  }
  return arr;
};

//returns the Futtermittel for the given ID
export const getFuttermittel = async (id: number): Promise<IFuttermittel> => {
  const res = await db.futtermittel.get(id);
  if (!res) {
    throw new Error(`Futtermittel with id ${id} does not exist.`);
  }
  return res;
};

//function to update a Futtermittel in the database
export const updateFuttermittel = async (food: IFuttermittel): Promise<IFuttermittel> => {
  if (!food.id) {
    throw new Error('You cannot update a Futtermittel without an id');
  }
  await db.futtermittel.update(food.id, food);
  return food;
};

//function to delete a Futtermittel from the database
export const deleteFuttermittel = async (id: number): Promise<void> => {
  await db.futtermittel.delete(id);
};

//function to update the last calculation of a Futtermittel usefull to use for optimization per hand or with Algorithm
export const updateLastCalculation = async (id: number, newAmount: number): Promise<void> => {
  await db.futtermittel.update(id, { lastCalculation: newAmount });
}
//Returns an Array of all the Futtermittel in the database for any Betrieb
export const listFuttermittel = async (): Promise<IFuttermittel[]> => {
  const res = await db.futtermittel.toArray();
  return res;
};