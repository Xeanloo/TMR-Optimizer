import Dexie from 'dexie';
import type { IBetrieb, IFuttermittel } from '$lib/types/db';

export class DB extends Dexie {
    betriebe!: Dexie.Table<IBetrieb, number>;
    futtermittel!: Dexie.Table<IFuttermittel, number>;

    constructor() {
        super('DB');
        this.version(2).stores({
            betriebe: '++id, name, adresse, inhaber, melkendeKühe, trockenStehendeKühe',       
            futtermittel: '++id , betriebID , name, checked, istKraftFutter, tsInProzent, mjNEL, xp, lysin, meth, staerke, bestStaerke, zucker, rnb, ndf, adl, energiedichte, eiweiß, euroProKG, mengeLetzteBerrechnung'
        });
        this.version(3).stores({
            betriebe: null,       
            futtermittel: null
        });
        this.version(4).stores({
            betriebe: '++id, name, adresse, inhaber, melkendeKühe, trockenStehendeKühe',       
            futtermittel: '++id , betriebID , name, checked, istKraftFutter, tsInProzent, mjNEL, xp, lysin, meth, staerke, bestStaerke, zucker, rnb, ndf, adl, energiedichte, eiweiß, euroProKG, mengeLetzteBerrechnung'
        });
        
    }    
}
export default new DB();