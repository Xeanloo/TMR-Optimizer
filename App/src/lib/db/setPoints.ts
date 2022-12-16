import db from '$lib/types/db';
import type { ISetPoint } from '$lib/types/db';
import { Setpoint } from '$lib/types/db';

//adds a new setPoints to the database
export const addSetPoint = async (sp: ISetPoint, index: number): Promise<ISetPoint> => {
  if (sp.id) {
    throw new Error('You cannot specify an id when creating a setPoints');
  }
  const id = await db.setPoints.add(sp, index);
  return { id, ...sp };
};

//returns the setPoints with id == 1 where the setpoints for minimum Trockensteher are stored Für alle 4 SetPoints
export const getSetPointsMinTrockensteher = async (): Promise<ISetPoint> => {
  const res = await db.setPoints.get(1);
  if (!res) {
    throw new Error(`setPoints setpoints not stored.`);
  }
  return res;
};

//returns the setPoints with id == 2 where the setpoints for maximum Trockensteher are stored Für alle 4 SetPoints
export const getSetPointsMaxTrockensteher = async (): Promise<ISetPoint> => {
  const res = await db.setPoints.get(2);
  if (!res) {
    throw new Error(`setPoints setpoints not stored.`);
  }
  return res;
};

//returns the setPoints with id == 3 where the setpoints for min Melkende stored Für alle 4 SetPoints
export const getSetPointsMinMelkend = async (): Promise<ISetPoint> => {
  const res = await db.setPoints.get(3);
  if (!res) {
    throw new Error(`setPoints setpoints not stored.`);
  }
  return res;
};

//returns the setPoints with id == 4 where the setpoints maximum Melkend are stored Für alle 4 SetPoints
export const getSetPointsMaxMelkend = async (): Promise<ISetPoint> => {
  const res = await db.setPoints.get(4);
  if (!res) {
    throw new Error(`setPoints setpoints not stored.`);
  }
  return res;
};

//function to update a setpoint in the database
export const updateSetPoint = async (sp: ISetPoint): Promise<ISetPoint> => {
  if (!sp.id) {
    throw new Error('You cannot update a Setpoint without its id');
  }
  if (!(sp.id < 4)) {
    throw new Error('id is not a setpoint');
  }
  await db.setPoints.update(sp.id, sp);
  return sp;
};

//adds Setpoint if not already in the database
export const initSetPoints = async (): Promise<void> => {
  if(getSetPointsMaxMelkend() == null && getSetPointsMaxTrockensteher() == null && getSetPointsMinMelkend() == null && getSetPointsMinTrockensteher() == null) {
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

    await addSetPoint(minTrockenstehend, 1);

    await addSetPoint(maxTrockenstehend, 2);

    await addSetPoint(minMelkend, 3);

    await addSetPoint(maxMelkend, 4);
  }else{
    throw("Setpoints Already in Database");
  }
}