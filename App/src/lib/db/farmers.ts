import db from '../db';
import type { IBetrieb } from '../types/db';
import { listFuttermittelByBetrieb, deleteFuttermittel ,addStandartFuttermittel} from './cowFood';



//adds an new Betrieb to the Database
export const addBetrieb = async (betrieb: IBetrieb): Promise<IBetrieb> => {
    //if (betrieb.id) {
    //  throw new Error('You cannot specify an id when creating a betrieb');
    //}
    const id = await db.betriebe.add(betrieb);
    console.log('Created profile with id', id);
    return { id, ...betrieb };
};

//returns the Betrieb for the given ID
export const getBetriebByID = async (id: number): Promise<IBetrieb> => {
    let res: IBetrieb | undefined;
    try {
      res = await db.betriebe.get(id);
    } catch (error) {
      throw new Error(`Could not find Betrieb with id ${id}`);
    }
    if (!res) {
      throw new Error(`Could not find Betrieb with id ${id}`);
    }
    return res;
};

//Patrik fragen was das hier macht
export const listAllBetriebe = async (page: number, pageSize: number, name: string | undefined = undefined): Promise<{betriebe: IBetrieb[]; totalPages: number }> => {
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
    const itemCount = await db.betriebe.count();
    return {
      betriebe: res,
      totalPages: Math.ceil(itemCount / pageSize)
    };
};

//function to get all Betriebe from the database and return them as an array
export const listBetriebeDB = async (): Promise<IBetrieb[]> => {
    const res = await db.betriebe.toArray();
    console.log('Betriebe', res);
    return res;
};

//function to delete a Betrieb from the database
export const deleteBetriebDB = async (id: number): Promise<void> => {
    await db.betriebe.delete(id);
    const allFoodForBetrieb = await listFuttermittelByBetrieb(id);
    let i:number;
    let j;
    for(i = 0; i < allFoodForBetrieb.length; i++) {
      j = allFoodForBetrieb[i].id;
      if(j){
        await deleteFuttermittel(j);
      }else{
        throw new Error('Could not delete all Food for Betrieb');
      }
          
   }
};

//function to update a Betrieb attribute in the database
export const updateBetriebDB = async (betrieb: IBetrieb): Promise<IBetrieb> => {
    if (!betrieb.id) {
        throw new Error('You cannot update a Betrieb without an id');
    }
    await db.betriebe.update(betrieb.id, betrieb);
    return betrieb;
};

//deletes all Betriebe from the database
export const deleteAllBetriebDB = async (): Promise<void> => {
  await db.betriebe.clear();
  await db.futtermittel.clear();
};

//get latest id as number from the database, return -1 if no id exists
export const getNewestBetriebID = async (): Promise<number | undefined> => {
  const res = await db.betriebe.orderBy('id').last();
  if (typeof res === 'undefined')
    return -1;
  return res['id'];
}

//add a standart Test Betrieb to the database
export const addStandartBetrieb = async (): Promise<void> => {
  if(listBetriebeDB.length == 0){
    deleteAllBetriebDB();
    const betrieb: IBetrieb = {
      name: 'Tierzucht Müller',
      adresse: 'Musterstraße 1 30167 Hannover',
      inhaber: 'Max Mustermann',
      melkendeKühe: 0,
      trockenStehendeKühe: 0
    }
    await addBetrieb(betrieb);
    await addStandartFuttermittel();
  }
}

export const isBetriebeEmpty = async (): Promise<boolean> => {
  const res = await db.betriebe.toArray();
    if(res.length == 0){
      return true;
    }else{  
      return false;
    }
}
  