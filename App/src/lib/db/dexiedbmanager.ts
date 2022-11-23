import Dexie from 'dexie';
//import Dexie, {type Table} from 'dexie';
//import DexiePromise from 'dexie';
import type {Betrieb, Futtermittel} from '../types/db';

export default class DexieDBManager {
    betriebe: Dexie.Table<Betrieb, number>;
    futtermittel: Dexie.Table<Futtermittel, number>;
    //calculations: Table<Calculation, number>;     the calculations table is not used in this version of database model

    constructor() { //constructor for the DexieDBManager class
        this.betriebe = db.betriebe;
        this.futtermittel = db.futtermittel;
        //this.calculations = db.calculations;
    }

    //function to create a new Betrieb in the database
    async createBetriebDB(betrieb: Betrieb): Promise<Betrieb> {
        if (betrieb.id) {
            throw new Error('You cannot specify an id when creating a Betrieb');
        }
        const id = await this.betriebe.add(betrieb);
        return { id, ...betrieb };
    }

    //function to create a new Futtermittel in the database
    async createFuttermittelDB(futtermittel: Futtermittel): Promise<Futtermittel> {
        if (futtermittel.id) {
            throw new Error('You cannot specify an id when creating a Futtermittel');
        }
        const id = await this.futtermittel.add(futtermittel);
        return { id, ...futtermittel };
    }

    //function to get a Betrieb from the database
    async getBetrieb(id: number): Promise<Betrieb> {
        const betrieb = await this.betriebe.get(id);
        if (!betrieb) {
            throw new Error(`Betrieb with id ${id} does not exist.`);
        }
        return betrieb;
    }

    //function to get a Futtermittel from the database by its id and return it
    async getFuttermittel(id: number): Promise<Futtermittel> {
        const futtermittel = await this.futtermittel.get(id);
        if (!futtermittel) {
            throw new Error(`Futtermittel with id ${id} does not exist.`);
        }
        return futtermittel;
    }

    //function to get all Betriebe from the database and return them as an array
    async listBetriebeDB(): Promise<Betrieb[]> {
        const betriebe = await this.betriebe.toArray();
        return betriebe;
    }

    //function to get all Futtermittel from the database but I dont think it is needed there is another function to get them by Betrieb
    //async listFuttermittelDB(): Promise<Futtermittel[]> {
    //    const futtermittel = await this.futtermittel.toArray();
    //    return futtermittel;
    //}

    //function to update a Betrieb in the database
    async updateBetriebDB(betrieb: Betrieb): Promise<Betrieb> {
        if (!betrieb.id) {
            throw new Error('You cannot update a Betrieb without an id');
        }
        await this.betriebe.update(betrieb.id, betrieb);
        return betrieb;
    }

    //function to update a Futtermittel in the database
    async updateFuttermittelDB(futtermittel: Futtermittel): Promise<Futtermittel> {
        if (!futtermittel.id) {
            throw new Error('You cannot update a Futtermittel without an id');
        }
        await this.futtermittel.update(futtermittel.id, futtermittel);
        return futtermittel;
    }

    //function to delete a Betrieb from the database
    async deleteBetriebDB(id: number): Promise<void> {
        await this.betriebe.delete(id);
    }

    //function to delete a Futtermittel from the database
    async deleteFuttermittelDB(id: number): Promise<void> {
        await this.futtermittel.delete(id);
    }
}

export class DexieDB extends Dexie {
    betriebe!: Dexie.Table<Betrieb, number>;
    futtermittel!: Dexie.Table<Futtermittel, number>;

    constructor() {
        super('DexieDB');
        this.version(1).stores({
            betriebe: '++id, name, strasse, plz, ort, telefon, email, bemerkung',
            futtermittel: 'id , betriebID , name, checked, istKraftFutter, tsInProzent, mjNEL, xp, lysin, meth, staerke, bestStaerke, zucker, rnb, ndf, adl, energiedichte,eiweiß, euroProKG, mengeLetzteBerrechnung'
        });
        //this.betriebe = this.table('betriebe');
        //this.futtermittel = this.table('futtermittel');
    }    
}

//export default new DexieDB();
export const db = new DexieDB();