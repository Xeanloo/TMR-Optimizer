import Dexie, {type Table} from 'dexie';
import DexiePromise from 'dexie';

export default class DexieDBManager {
    betriebe: Table<Betrieb, number>;
    futtermittel: Table<Futtermittel, number>;
    calculations: Table<Calculation, number>;

    constructor() { //constructor for the DexieDBManager class
        this.betriebe = db.betriebe;
        this.futtermittel = db.futtermittel;
        this.calculations = db.calculations;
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

    //function to create a new Calculation in the database
    async createCalculationDB(calculation: Calculation): Promise<Calculation> {
        if (calculation.betriebID) {
            throw new Error('You cannot specify an id when creating a Calculation');
        }
        const id = await this.calculations.add(calculation);
        return { betriebID, ...calculation };
    }

    //function to get a Betrieb from the database
    async getBetriebDB(id: number): Promise<Betrieb> {
        const betrieb = await this.betriebe.get(id);
        if (!betrieb) {
            throw new Error(`Betrieb with id ${id} does not exist.`);
        }
        return betrieb;
    }

    //function to get a Futtermittel from the database
    async getFuttermittelDB(id: number): Promise<Futtermittel> {
        const futtermittel = await this.futtermittel.get(id);
        if (!futtermittel) {
            throw new Error(`Futtermittel with id ${id} does not exist.`);
        }
        return futtermittel;
    }

    //function to get a Calculation from the database
    async getCalculationDB(id: number): Promise<Calculation> {
        const calculation = await this.calculations.get(id);
        if (!calculation) {
            throw new Error(`Calculation with id ${id} does not exist.`);
        }
        return calculation;
    }

    //function to get all Betriebe from the database
    async listBetriebeDB(): Promise<Betrieb[]> {
        const betriebe = await this.betriebe.toArray();
        return betriebe;
    }

    //function to get all Futtermittel from the database
    async listFuttermittelDB(): Promise<Futtermittel[]> {
        const futtermittel = await this.futtermittel.toArray();
        return futtermittel;
    }

    //function to get all Calculations from the database
    async listCalculationsDB(): Promise<Calculation[]> {
        const calculations = await this.calculations.toArray();
        return calculations;
    }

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

    //function to update a Calculation in the database
    async updateCalculationDB(calculation: Calculation): Promise<Calculation> {
        if (!calculation.betriebID) {
            throw new Error('You cannot update a Calculation without an id');
        }
        await this.calculations.update(calculation.betriebID, calculation);
        return calculation;
    }

    //function to delete a Betrieb from the database
    async deleteBetriebDB(id: number): Promise<void> {
        await this.betriebe.delete(id);
    }

    //function to delete a Futtermittel from the database
    async deleteFuttermittelDB(id: number): Promise<void> {
        await this.futtermittel.delete(id);
    }

    //function to delete a Calculation from the database
    async deleteCalculationDB(id: number): Promise<void> {
        await this.calculations.delete(id);
    }
}

export class DexieDB extends Dexie {
    betriebe: Table<Betrieb, number>;
    futtermittel: Table<Futtermittel, number>;
    calculations: Table<Calculation, number>;

    constructor() {
        super('DexieDB');
        this.version(1).stores({
            betriebe: '++id, name, strasse, plz, ort, telefon, email, bemerkung',
            futtermittel: '++id, betriebID, name, preis, bemerkung',
            calculations: '++id, betriebID, futtermittelID, menge, preis, bemerkung'
        });
        this.betriebe = this.table('betriebe');
        this.futtermittel = this.table('futtermittel');
        this.calculations = this.table('calculations');
    }
}

//export default new DexieDB();

// Path: App\src\lib\db\tasks.ts
import type { Betrieb, Futtermittel, Calculation } from '../types/db';

export const createBetriebDB = async (betrieb: Betrieb): Promise<Betrieb> => {
    if (betrieb.id) {
        throw new Error('You cannot specify an id when creating a betrieb');
    }
    const id = await DexieDB.betriebe.add(betrieb);
    return { id, ...betrieb };
};

export const listBetriebeDB = async (): Promise<Betrieb[]> => {
    const res = await DexieDB.betriebe.toArray();
    return res;
};

export const createFuttermittelDB = async (futtermittel: Futtermittel): Promise<Futtermittel> => {
    if (futtermittel.id) {
        throw new Error('You cannot specify an id when creating a futtermittel');
    }
    const id = await DexieDB.futtermittel.add(futtermittel);
    return { id, ...futtermittel };
};

export const listFuttermittelDB = async (betriebID: number): Promise<Futtermittel[]> => {
    const res = await DexieDB.futtermittel.where('betriebID').equals(betriebID).toArray();
    return res;
};

export const createCalculationDB = async (calculation: Calculation): Promise<Calculation> => {
    if (calculation.betriebID) {
        throw new Error('You cannot specify an id when creating a calculation');
    }
    const id = await DexieDB.calculations.add(calculation);
    return { id, ...calculation };
};

export const listCalculationsDB = async (betriebID: number): Promise<Calculation[]> => {
    const res = await DexieDB.calculations.where('betriebID').equals(betriebID).toArray();
    return res;
};

export const createBetrieb = async (betrieb: Betrieb): Promise<Betrieb> => {
    return await createBetriebDB(betrieb);
};

export const listBetriebe = async (): Promise<Betrieb[]> => {
    return await listBetriebeDB();
};

export const createFuttermittel = async (futtermittel: Futtermittel): Promise<Futtermittel> => {
    return await createFuttermittelDB(futtermittel);
};

export const listFuttermittel = async (betriebID: number): Promise<Futtermittel[]> => {
    return await listFuttermittelDB(betriebID);
};

export const createCalculation = async (calculation: Calculation): Promise<Calculation> => {
    return await createCalculationDB(calculation);
};

export const listCalculations = async (betriebID: number): Promise<Calculation[]> => {
    return await listCalculationsDB(betriebID);
};

export const db = new Database();