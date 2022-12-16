import type { TWTableCellColor } from './style';
interface Futtermittel<T> {
  ts: T;
  mj: T;
  xp: T;
  stärke: T;
  bestStärke: T;
  zucker: T;
  ndf: T;
  adl: T;
  rnb: T;
  lysin: T;
  meth: T;
  kosten: T;
}

interface Norms<T> {
  tsMin: T;
  tsMax: T;
  mjMin: T;
  mjMax: T;
  xpMin: T;
  xpMax: T;
  stärkeMin: T;
  stärkeMax: T;
  bestStärkeMin: T;
  bestStärkeMax: T;
  zuckerMin: T;
  zuckerMax: T;
  ndfMin: T;
  ndfMax: T;
  zuckerStärkeMin: T;
  zuckerStärkeMax: T;
  pansenMin: T;
  pansenMax: T;
}

interface Result<T> {
  tm: T;
  menge: T;
  ts: T;
  mj: T;
  xp: T;
  stärke: T;
  bestStärke: T;
  zucker: T;
  ndf: T;
  kosten: T;
  pansen: T;
  zuckerStärke: T;
}

export type FuttermittelManOptWerte = Futtermittel<number>;
export interface FuttermittelManOpt extends FuttermittelManOptWerte {
  name: string;
  istGrundfutter: boolean;
}

export type NormsManOpt = Norms<number>;
export type ResultManOpt = Result<number>;
export type ResultColorsManOpt = Result<TWTableCellColor>;
export type FuttermittelManOptFarben = Futtermittel<TWTableCellColor>;
export type Page = 'home' | 'manOpt' | 'futtermittel' | 'betrieb' | 'optimieren' | 'normen';

export type FutterMittelListe = { futterMittel: FuttermittelManOpt; tm: number; menge: number }[];
