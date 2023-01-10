import Dexie from 'dexie';
import {
  type IBetrieb,
  type IFuttermittel,
  Betrieb,
  Futtermittel,
  type ISetPoint
} from '../types/db';
import { addBetrieb, getNewestBetriebID } from './farmers';
//import { createFuttermittelDB } from './cowFood';
import db from '../db';

export class DB extends Dexie {
  betriebe!: Dexie.Table<IBetrieb, number>;
  futtermittel!: Dexie.Table<IFuttermittel, number>;
  setPoints!: Dexie.Table<ISetPoint, number>;

  constructor() {
    super('DB');
    this.version(6).stores({
      betriebe: '++id, name, adresse, inhaber, melkendeKühe, trockenStehendeKühe',
      futtermittel:
        '++id , betriebID , name, checked, istKraftFutter, tsInProzent, mjNEL, xp, lysin, meth, staerke, bestStaerke, zucker, rnb, ndf, adl, energiedichte, eiweiß, euroProKG, mengeLetzteBerrechnung',
      setPoints:
        'id, bezeichnung, tsGehalt, energiedichteMJ, peNDF, xPEiweiß, zucker, staerke, bestStaerke, zuckerUndStaerke, pansenverfügbarerAnteilDerStaerke'
    });
  }
}
export default new DB();
