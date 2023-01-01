import Dexie from 'dexie';
import {
  type IBetrieb,
  type IFuttermittel,
  Betrieb,
  Futtermittel,
  type ISetPoint
} from '../types/db';
import { addBetrieb } from './farmers';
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
        '++id, bezeichnung, tsGehalt, energiedichteMJ, peNDF, xPEiweiß, zucker, staerke, bestStaerke, zuckerUndStaerke, pansenverfügbarerAnteilDerStaerke'
    });
  }
}
export default new DB();

//returns the Futtermittel with id == 3 where the setpoints maximum Melkend are stored Für alle 4 SetPoints
export const initDatabase = async (): Promise<IBetrieb> => {
  const test = new Betrieb(
    'Bauer Müller-Grünfuß',
    'Welfenschloß 1 30159 Hannover',
    'Müller-Meier GmbH',
    31,
    19
  );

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

  addBetrieb(test);

  /*await db.setPoints.add(minTrockenstehend, 1);

    await db.setPoints.add(maxTrockenstehend, 2);

    await db.setPoints.add(minMelkend, 3);

    await db.setPoints.add(maxMelkend, 4);*/

  await db.futtermittel.add(futter1);

  await db.futtermittel.add(futter2);

  await db.futtermittel.add(futter3);

  await db.futtermittel.add(futter4);

  await db.futtermittel.add(futter5);

  await db.futtermittel.add(futter6);

  return test;
};
