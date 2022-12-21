/* eslint-disable no-constant-condition */
import type { ResultManOpt } from './types/view';

//promts the user for input and calculates milk production per cow based on current values in result
export function CalculateMilkProduction(res: ResultManOpt, weight: number, fat:number) {
  const upkeep = 0.293 * weight ** 0.75;
  const need = 0.41 * fat + 1.51 + 0.1;
  return res.mj * res.tm - upkeep / need;
}
