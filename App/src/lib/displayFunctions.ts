
import type { IFuttermittel, ISetPoint } from "./types/db";
import type { FuttermittelManOpt, NormsManOpt, ResultColorsManOpt, ResultManOpt } from "./types/view";

//define additional colors
export const successColor = 'bg-success text-success-content';
export const warningColor = 'bg-warning text-warning-content';
export const errorColor = 'bg-error text-error-content';

export function normAdapter(min: ISetPoint, max: ISetPoint) {
    const norm: NormsManOpt = {
        tsMin: min.tsGehalt,
        tsMax: max.tsGehalt,
        mjMin: min.energiedichteMJ,
        mjMax: max.energiedichteMJ,
        xpMin: min.xPEiweiß,
        xpMax: max.xPEiweiß,
        stärkeMin: min.staerke,
        stärkeMax: max.staerke,
        bestStärkeMin: min.bestStaerke,
        bestStärkeMax: max.bestStaerke,
        zuckerMin: min.zucker,
        zuckerMax: max.zucker,
        ndfMin: min.peNDF,
        ndfMax: max.peNDF,
        pansenMin: min.pansenverfügbarerAnteilDerStaerke,
        pansenMax: max.pansenverfügbarerAnteilDerStaerke,
        zuckerStärkeMin: min.zuckerUndStaerke,
        zuckerStärkeMax: max.zuckerUndStaerke
    };
    return norm;
}
  
//
export function FuttermittelAdapter(fm: IFuttermittel) {
    const newFutter: FuttermittelManOpt = {
        name: fm.name,
        istGrundfutter: !fm.istKraftFutter,
        ts: fm.tsInProzent,
        mj: fm.mjNEL,
        xp: fm.xp,
        stärke: fm.staerke,
        bestStärke: fm.bestStaerke,
        zucker: fm.zucker,
        ndf: fm.ndf,
        adl: fm.adl,
        rnb: fm.rnb,
        lysin: fm.lysin,
        meth: fm.meth,
        kosten: fm.euroProKG
    };
    return newFutter;
  }



  //updates cellcolors based on current values in result and norms
//returns ResultColorsManOpt
export function UpdateColors(result: ResultManOpt, norms: NormsManOpt) {
    const resCol: ResultColorsManOpt = {
        tm: errorColor,
        menge: errorColor,
        ts: errorColor,
        mj: errorColor,
        xp: errorColor,
        stärke: errorColor,
        bestStärke: errorColor,
        zucker: errorColor,
        ndf: errorColor,
        kosten: errorColor,
        pansen: errorColor,
        zuckerStärke: errorColor
    };

    let key;

    let resColKey: keyof typeof resCol;
    let resultKey: keyof typeof result;
    let normsMinKey: keyof typeof norms;
    let normsMaxKey: keyof typeof norms;

    //iterate over all keys in resCol, keys without proper values in norms are ignored
    for (key in resCol) {
        //turn key from string to actual key type for each object
        resColKey = key as keyof typeof resCol;
        resultKey = key as keyof typeof result;
        normsMinKey = (key + 'Min') as keyof typeof norms;
        normsMaxKey = (key + 'Max') as keyof typeof norms;

        //check if result is outside of the 5% grace region
        if (
            result[resultKey] < norms[normsMinKey] * 0.95 ||
            result[resultKey] > norms[normsMaxKey] * 1.05
        ) {
            resCol[resColKey] = errorColor;
            //check if result is inside of the 5% grace region but outside of the norm values
        }else if (result[resultKey] < norms[normsMinKey] || result[resultKey] > norms[normsMaxKey]) {
            resCol[resColKey] = warningColor;

        //result is inside norm values
        } else {
            resCol[resColKey] = successColor;
        }
    }
    return resCol;
  }