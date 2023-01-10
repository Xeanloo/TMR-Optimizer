import db from '$lib/db';
import { type IFuttermittel, Futtermittel } from '$lib/types/db';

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
export const listFuttermittelByBetriebArr = async (givenBetriebID: number) => {
  //): Promise<IFuttermittel[]> => {
  const res = await db.futtermittel.where('betriebID').equals(givenBetriebID).toArray();
  //const itemCount = await db.futtermittel.count();
  const arr = [];
  for (let i = 0; i < res.length; i++) {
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
};
//Returns an Array of all the Futtermittel in the database for any Betrieb
export const listFuttermittel = async (): Promise<IFuttermittel[]> => {
  const res = await db.futtermittel.toArray();
  return res;
};

export const addStandartFuttermittel = async (): Promise<void> => {
  const futter1 = new Futtermittel(
    1,
    'Grassilage 1',
    true,
    false,
    33.4,
    6.82,
    386,
    183,
    83,
    21,
    0,
    53,
    17,
    8.1,
    33,
    0,
    0,
    4.8
  );

  const futter2 = new Futtermittel(
    1,
    'Grassilage 2',
    true,
    false,
    30.1,
    5.81,
    558,
    183,
    10,
    0,
    0,
    0,
    0,
    4.2,
    0,
    0,
    0,
    4.2
  );

  const futter3 = new Futtermittel(
    1,
    'Stroh',
    true,
    false,
    86,
    3.7,
    811,
    39,
    0,
    0,
    0,
    0,
    0,
    -6.9,
    0,
    0,
    0,
    1.2
  );

  const futter4 = new Futtermittel(
    1,
    'Eiweiß Soja',
    true,
    false,
    87,
    8.56,
    152,
    483,
    108,
    66,
    0,
    0,
    0,
    31.7,
    0,
    0,
    0,
    16
  );

  const futter5 = new Futtermittel(
    1,
    'Körnermais',
    true,
    false,
    88,
    8.39,
    76,
    106,
    19,
    694,
    277.6,
    0,
    0,
    -9,
    0,
    0,
    0,
    0
  );

  const futter6 = new Futtermittel(
    1,
    'Futterfett',
    true,
    false,
    85,
    25,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  );

  const futter7 = new Futtermittel(
    1,
    'Maissilage',
    true,
    false,
    35.7,
    6.92,
    78,
    31,
    19,
    331,
    69.5,
    56,
    -10.5,
    368,
    16,
    0,
    0,
    3.8,
    0
  );

  const futter8 = new Futtermittel(
    1,
    'variable 1',
    true,
    false,
    32.3,
    6.3,
    150,
    0,
    0,
    0,
    0,
    15,
    2.1,
    454,
    0,
    0,
    0,
    0,
    0
  );

  const futter9 = new Futtermittel(
    1,
    'variable 2',
    true,
    false,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  );

  const futter10 = new Futtermittel(
    1,
    'variable 3',
    true,
    false,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  );

  const futter11 = new Futtermittel(
    1,
    'Biertreber',
    true,
    false,
    22,
    7.1,
    260,
    0,
    0,
    0,
    0,
    10,
    5,
    166,
    0,
    0,
    0,
    5.7,
    0
  );

  const futter12 = new Futtermittel(
    1,
    'Luzerne',
    true,
    false,
    86,
    3.7,
    39,
    0,
    0,
    0,
    0,
    0,
    -6.9,
    811,
    0,
    0,
    0,
    1.2,
    0
  );

  const futter13 = new Futtermittel(
    1,
    'MelasseSchnitzel',
    true,
    true,
    90,
    7.48,
    90,
    0,
    0,
    0,
    0,
    245,
    -6,
    0,
    0,
    0,
    0,
    10,
    0
  );

  const futter14 = new Futtermittel(
    1,
    'Eiweiß Raps',
    true,
    true,
    89,
    7.31,
    392,
    0,
    0,
    0,
    0,
    80,
    21.8,
    303,
    0,
    0,
    0,
    16,
    0
  );

  const futter15 = new Futtermittel(
    1,
    'MLF 4/20 Power Mais',
    true,
    true,
    89,
    7,
    200,
    0,
    0,
    320,
    80,
    85,
    4.5,
    260,
    0,
    0,
    0,
    21,
    0
  );

  const futter16 = new Futtermittel(
    1,
    'Triticale',
    true,
    true,
    88,
    8.32,
    145,
    0,
    0,
    640,
    96,
    40,
    -4,
    198,
    0,
    0,
    0,
    12,
    0
  );

  const futter17 = new Futtermittel(
    1,
    'Raps',
    true,
    true,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    16,
    0
  );

  await db.futtermittel.add(futter1);
  await db.futtermittel.add(futter2);
  await db.futtermittel.add(futter3);
  await db.futtermittel.add(futter4);
  await db.futtermittel.add(futter5);
  await db.futtermittel.add(futter6);
  await db.futtermittel.add(futter7);
  await db.futtermittel.add(futter8);
  await db.futtermittel.add(futter9);
  await db.futtermittel.add(futter10);
  await db.futtermittel.add(futter11);
  await db.futtermittel.add(futter12);
  await db.futtermittel.add(futter13);
  await db.futtermittel.add(futter14);
  await db.futtermittel.add(futter15);
  await db.futtermittel.add(futter16);
  await db.futtermittel.add(futter17);
};
