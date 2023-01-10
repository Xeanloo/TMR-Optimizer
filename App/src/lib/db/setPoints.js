import db from './index';
import { Setpoint } from '../types/db';
//adds a new setPoints to the database
export const addSetPoint = async (sp) => {
    //if (sp.id) {
    //  throw new Error('You cannot specify an id when creating a setPoints');
    //}
    const id = await db.setPoints.add(sp, sp.id);
    return { id, ...sp };
};
//returns the setPoints with id == 1 where the setpoints for minimum Trockensteher are stored Für alle 4 SetPoints
export const getSetPointsMinTrockensteher = async () => {
    const res = await db.setPoints.get(1);
    if (!res) {
        throw new Error(`setPoints setpoints not stored.`);
    }
    return res;
};
export const getSetPointById = async (id) => {
    const res = await db.setPoints.get(id);
    if (!res) {
        throw new Error(`setPoints setpoints not stored.`);
    }
    return res;
};
//returns the setPoints with id == 2 where the setpoints for maximum Trockensteher are stored Für alle 4 SetPoints
export const getSetPointsMaxTrockensteher = async () => {
    const res = await db.setPoints.get(2);
    if (!res) {
        throw new Error(`setPoints setpoints not stored.`);
    }
    return res;
};
//returns the setPoints with id == 3 where the setpoints for min Melkende stored Für alle 4 SetPoints
export const getSetPointsMinMelkend = async () => {
    const res = await db.setPoints.get(3);
    if (!res) {
        throw new Error(`setPoints setpoints not stored.`);
    }
    return res;
};
//returns the setPoints with id == 4 where the setpoints maximum Melkend are stored Für alle 4 SetPoints
export const getSetPointsMaxMelkend = async () => {
    const res = await db.setPoints.get(4);
    if (!res) {
        throw new Error(`setPoints setpoints not stored.`);
    }
    return res;
};
//function to update a setpoint in the database
export const updateSetPoint = async (sp) => {
    if (!sp.id) {
        throw new Error('You cannot update a Setpoint without its id');
    }
    if (!(sp.id <= 4)) {
        throw new Error('id is not a setpoint');
    }
    await db.setPoints.put(sp);
    return sp;
};
//Lists all setpoints in the database
export const listSetPoints = async () => {
    const res = await db.setPoints.toArray();
    //const itemCount = await db.futtermittel.count();
    return res;
};
//adds Setpoint if not already in the database
export const initSetPoints = async () => {
    await db.setPoints.clear();
    if (getSetPointsMaxMelkend() == null && getSetPointsMaxTrockensteher() == null && getSetPointsMinMelkend() == null && getSetPointsMinTrockensteher() == null) {
        const minMelkend = new Setpoint('Min. Melkend', 35.0, 6.9, 20.0, 15.8, 0.0, 0.0, 0.0, 0.0, 0.0, 3.0);
        const maxMelkend = new Setpoint('Max. Melkend', 40.0, 100.0, 100.0, 17.25, 6.0, 22.0, 6.0, 26.0, 78.0, 4.0);
        const minTrockenstehend = new Setpoint('Min. Trockenstehend', 35.0, 5.9, 28.0, 13.0, 2.5, 15.0, 0.0, 0.0, 0.0, 1.0);
        const maxTrockenstehend = new Setpoint('Max. Trockenstehend', 40.0, 6.3, 36.0, 15.0, 5.0, 16.5, 6.0, 20.0, 78.0, 2.0);
        await addSetPoint(minTrockenstehend);
        await addSetPoint(maxTrockenstehend);
        await addSetPoint(minMelkend);
        await addSetPoint(maxMelkend);
    }
    else {
        if (getSetPointsMinTrockensteher() == null) {
            const minTrockenstehend = new Setpoint('Min. Trockenstehend', 35.0, 5.9, 28.0, 13.0, 2.5, 15.0, 0.0, 0.0, 0.0, 1.0);
            await addSetPoint(minTrockenstehend);
        }
        else {
            updateSetPoint(new Setpoint('Min. Trockenstehend', 35.0, 5.9, 28.0, 13.0, 2.5, 15.0, 0.0, 0.0, 0.0, 1.0));
        }
        if (getSetPointsMaxTrockensteher() == null) {
            const maxTrockenstehend = new Setpoint('Max. Trockenstehend', 40.0, 6.3, 36.0, 15.0, 5.0, 16.5, 6.0, 20.0, 78.0, 2.0);
            await addSetPoint(maxTrockenstehend);
        }
        else {
            updateSetPoint(new Setpoint('Max. Trockenstehend', 40.0, 6.3, 36.0, 15.0, 5.0, 16.5, 6.0, 20.0, 78.0, 2.0));
        }
        if (getSetPointsMinMelkend() == null) {
            const minMelkend = new Setpoint('Min. Melkend', 35.0, 6.9, 20.0, 15.8, 0.0, 0.0, 0.0, 0.0, 0.0, 3.0);
            await addSetPoint(minMelkend);
        }
        else {
            updateSetPoint(new Setpoint('Min. Melkend', 35.0, 6.9, 20.0, 15.8, 0.0, 0.0, 0.0, 0.0, 0.0, 3.0));
        }
        if (getSetPointsMaxMelkend() == null) {
            const maxMelkend = new Setpoint('Max. Melkend', 40.0, 100.0, 100.0, 17.25, 6.0, 22.0, 6.0, 26.0, 78.0, 4.0);
            await addSetPoint(maxMelkend);
        }
        else {
            updateSetPoint(new Setpoint('Max. Melkend', 40.0, 100.0, 100.0, 17.25, 6.0, 22.0, 6.0, 26.0, 78.0, 4.0));
        }
    }
};
//# sourceMappingURL=setPoints.js.map