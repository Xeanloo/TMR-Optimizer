import Dexie from 'dexie';
import {
  type IBetrieb,
  type IFuttermittel,
  Betrieb,
  Futtermittel,
  type ISetPoint,
  Setpoint
} from '$lib/types/db';
import { addBetrieb } from './farmers';
//import { createFuttermittelDB } from './cowFood';
import { addSetPoint } from './setPoints';
import db from '$lib/db';

export class DB extends Dexie {
    betriebe!: Dexie.Table<IBetrieb, number>;
    futtermittel!: Dexie.Table<IFuttermittel, number>;
    setPoints!: Dexie.Table<ISetPoint, number>;

    constructor() {
        super('DB');
    this.version(2).stores({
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

  const minMelkend = new Setpoint('Min. Melkend', 35.0, 6.9, 20.0, 15.8, 0.0, 0.0, 0.0, 0.0, 0.0);

  const maxMelkend = new Setpoint(
    'Max. Melkend',
    40.0,
    100.0,
    100.0,
    17.25,
    6.0,
    22.0,
    6.0,
    26.0,
    78.0
  );

  const minTrockenstehend = new Setpoint(
    'Min. Trockenstehend',
    35.0,
    5.9,
    28.0,
    13.0,
    2.5,
    15.0,
    0.0,
    0.0,
    0.0
  );

  const maxTrockenstehend = new Setpoint(
    'Max. Trockenstehend',
    40.0,
    6.3,
    36.0,
    15.0,
    5.0,
    16.5,
    6.0,
    20.0,
    78.0
  );

    addBetrieb(test);

  /*await db.setPoints.add(minTrockenstehend, 1);

    await db.setPoints.add(maxTrockenstehend, 2);

    await db.setPoints.add(minMelkend, 3);

    await db.setPoints.add(maxMelkend, 4);*/

  await addSetPoint(maxMelkend, 4);

  await addSetPoint(minTrockenstehend, 1);

  await addSetPoint(maxTrockenstehend, 2);

  await addSetPoint(minMelkend, 3);

    await db.futtermittel.add(futter1);

    await db.futtermittel.add(futter2);

    await db.futtermittel.add(futter3);

    await db.futtermittel.add(futter4);

    await db.futtermittel.add(futter5);

    await db.futtermittel.add(futter6);

    return test;
};
