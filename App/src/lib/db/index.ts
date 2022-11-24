import Dexie from 'dexie';
import type { IBetrieb, IFuttermittel } from '$lib/types/db';

export class DexieDB extends Dexie {
    betriebe!: Dexie.Table<IBetrieb, number>;
    futtermittel!: Dexie.Table<IFuttermittel, number>;

    constructor() {
        super('DB');
        this.version(1).stores({
            betriebe: '++id, name, adresse, inhaber, melkendeKühe, trockenstehendeKühe',       
            futtermittel: '++id , betriebID , name, checked, istKraftFutter, tsInProzent, mjNEL, xp, lysin, meth, staerke, bestStaerke, zucker, rnb, ndf, adl, energiedichte, eiweiß, euroProKG, mengeLetzteBerrechnung'
        });
    }    
}
export default new DB();