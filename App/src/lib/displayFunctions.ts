
import type { IFuttermittel, ISetPoint } from "./types/db";
import type { FutterMittelListe, FuttermittelManOpt, NormsManOpt, ResultColorsManOpt, ResultManOpt } from "./types/view";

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

//updates all dynamic values based on elements in futterMittleListe and current input
//returns ResultManOpt
export function CalculateValues(futterMittelListe:  FutterMittelListe){
    //create new result to return later
    const res: ResultManOpt = {
      tm: 0,
      menge: 0,
      ts: 0,
      mj: 0,
      xp: 0,
      stärke: 0,
      bestStärke: 0,
      zucker: 0,
      ndf: 0,
      kosten: 0,
      pansen: 0,
      zuckerStärke: 0
    };

    for (let i = 0; i < futterMittelListe.length; i++) {
      //calculate Menge for each futtermittel
      //prevent division by 0
      if (futterMittelListe[i].futterMittel.ts != 0) {
        futterMittelListe[i].menge =
          (futterMittelListe[i].tm * 100) / futterMittelListe[i].futterMittel.ts;
      } else {
        futterMittelListe[i].menge = 0;
      }

      //calculate summ of tm over all futtermittel
      res.tm += futterMittelListe[i].tm;
      //calculate summ of menge over all futtermittel
      res.menge += futterMittelListe[i].menge;
    }

    // prevent devision by 0
    if (res.tm != 0) {
      //calcualte ts
      res.ts = (res.tm / res.menge) * 100;

      for (let i = 0; i < futterMittelListe.length; i++) {
        //calculate kosten per kg instead of per 100kg
        res.kosten += futterMittelListe[i].futterMittel.kosten * (futterMittelListe[i].menge / 100);
        //calculate MJ MEL
        res.mj += futterMittelListe[i].futterMittel.mj * futterMittelListe[i].tm;
        //calculate XP
        res.xp += futterMittelListe[i].futterMittel.xp * futterMittelListe[i].tm;
        //calculate Stärke
        res.stärke += futterMittelListe[i].futterMittel.stärke * futterMittelListe[i].tm;
        //calculate best. Stärke
        res.bestStärke += futterMittelListe[i].futterMittel.bestStärke * futterMittelListe[i].tm;
        //calculate Zucker
        res.zucker += futterMittelListe[i].futterMittel.zucker * futterMittelListe[i].tm;
        //calculate NDF
        res.ndf += futterMittelListe[i].futterMittel.ndf * futterMittelListe[i].tm;
      }
      //divide according to formulars
      res.mj /= res.tm;
      res.xp /= 10 * res.tm;
      res.stärke /= 10 * res.tm;
      res.bestStärke /= 10 * res.tm;
      res.zucker /= 10 * res.tm;
      res.ndf = 0.8 * (res.ndf / 10 / res.tm);
    }
    //calculate zuckerStärkeRes
    res.zuckerStärke = res.zucker + res.stärke;

    //calculate pansenRes
    res.pansen = 0;
    if (res.stärke != 0) {
      res.pansen = ((res.stärke - res.bestStärke) / res.stärke) * 100;
    }

    return [res, futterMittelListe] as const;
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