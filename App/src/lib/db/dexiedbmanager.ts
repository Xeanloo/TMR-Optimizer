import Dexie, { IndexableType, Table, type PromiseExtendedConstructor } from 'dexie';
import { Betrieb, Futtermittel, Calculation } from '../types/db.ts';

const betreibDB = [];

private static VERSION_1_O = 1;

class DexieDBManager{
    constructor() {
        this.init();
    }
    private betriebeDB!: Dexie;
    
    init() {
        this.betriebeDB = new Dexie('betriebeDB', { autoOpen: true });
    
        // Create a collections
        this.betriebeDB.version(DexieDBManager.VERSION_1_O).stores({
            betrieb: '++id, name, adresse, inhaber, futtermittel, lastCalculation'
            futtermittel: '++id, betriebID, name, checked, istKraftFutter, tsInProzent, mjNEL, xp, lysin, meth, staerke, bestStaerke, zucker, rnb, ndf, adl, euroProKG, euroProMenge',
            calculation: '&betriebID, amountArray, kindOfFuttermittelArray'
        });
        console.log("database initialized");

    }
    createBetrieb(betrieb: Betrieb): Promise<number> {
        const table: Table<Betrieb, number> = this.getTable("betrieb");
          return table.add(betrieb).then(id => {
            return id;
        })
        .catch(err => {
            console.log(`error while creating the order ${err}`);
            throw new Error("failed to create the order");
        });
    }

    getBetrieb(pID: number): Promise<Betrieb> {
        const table: Table<Betrieb, string> = this.getTable("betrieb");
        return table.where({id: pID}).toArray().then((betriebe: Betrieb[]) => {
            return betriebe[0];
        }).catch(err => {
            console.log(`error while fetching betrieb by id ${err} for ${pID}`);
            throw new Error("Failed to get the Betrieb ")
        });
    }

}   