import type { TWTableCellColor } from './style';
interface Futtermittel<T> {
  ts: T;
  mj: T;
  xp: T;
  stärke: T;
  bestStärke: T;
  zucker: T;
  ndf: T;
  kosten: T;
}
export type FuttermittelManOptWerte = Futtermittel<number>;
export interface FuttermittelManOpt extends FuttermittelManOptWerte {
  name: string;
  istGrundfutter: boolean;
}
export type FuttermittelManOptFarben = Futtermittel<TWTableCellColor>;
export type Page = 'home' | 'manOpt' | 'futtermittel' | 'betrieb' | 'optimieren';
