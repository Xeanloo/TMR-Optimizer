import Dexie from 'dexie';
import type { Betrieb , Futtermittel } from '$lib/types/db';

//Database for the Betriebe which is filled with Betrieb objects
export class betriebeDB extends Dexie {
  betriebe!: Dexie.Table<Betrieb, number>;      //wofür steht number
  
  //Cunstructor for the Database ++ means Key
  constructor() {
    super('DB');
    this.version(1).stores({
      Betrieb: 'id++, name, adresse, inhaber, futtermittel, lastCalculation' // Primary key and indexed props
    });
  }
}

export default new betriebeDB();
