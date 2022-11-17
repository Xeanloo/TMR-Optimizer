// db.ts
import Dexie, { Table } from 'dexie';

//interface for a Betriebs object with the needed Datatypes and attributes
export class Betrieb {
    id?: number;
    name: string;
    adresse: string;
    inhaber: string;
    futtermittel: List<Futtermittel>;   // List of Futtermittel objects, wich are only for the given Betrieb because of alterning prices and nutritions
    lastCalculation: Calculation;
}

//Database for the Betriebe which is filled with Betrieb objects
export class BetriebeDB extends Dexie {
    betriebe!: Table<Betrieb>; //Building the Table
    
    //Cunstructor for the Database ++ means Key
    constructor() {
        super('myDatabase');
        this.version(1).stores({
            friends: '++id, name, adresse, inhaber, futtermittel, lastCalculation' // Primary key and indexed props
        });
    }
}

export const betriebedb = new BetriebeDB();

// class Futtermittel for objects to fill the Array in Betrieb with 
export class Futtermittel {
    id?: number;
    name: string;
    checked: boolean;
    istKraftfutter: boolean;
    tsInProzent: number;
    mjNEL: number;
    xp: number;
    lysin: number;
    meth: number;
    staerke: number;
    bestStaerke: number;
    zucker: number;
    rnb: number;
    ndf: number;
    adl: number;
    euroProKG: number;
    euroProMenge: number;

    //Following not 100% sure wether the are needed
    
    //energiedichte: number;
    //eiweiß: number;
}

// Class to safe the Futtermittel and the needed amount of the given futtermittel on the same index of the other array.
class Calculation{
    amount: List<number>;
    kindOfFuttermittel: List<Futtermittel>;

    constructor(){

    }
}









