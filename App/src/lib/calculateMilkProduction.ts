/* eslint-disable no-constant-condition */
import type { ResultManOpt } from './types/view';

//promts the user for input and calculates milk production per cow based on current values in result
export function CalculateMilkProduction(res: ResultManOpt) {
  let weightStr;
  let weight;
  while (true) {
    //promt user Input
    weightStr = window.prompt('Durchschnitsgewicht der Kühe in kg.', '0.0');
    //hadle missung input
    if (weightStr == null) {
      // if cancel is pressed return from function
      return;
    } else if (weightStr) {
      //convert input to int
      weight = parseFloat(weightStr);
      //check if weigth is a number and is bigger than 0
      if (!Number.isNaN(weight) && weight > 0) {
        break;
      }
    }
    window.alert('Die Eingabe muss eine positive Zahl sein');
  }

  let fatStr;
  let fat;
  while (true) {
    //promt user Input
    fatStr = window.prompt('Fettgehalt der Milch in %.', '0.0');
    //hadle missung input
    if (fatStr == null) {
      // if cancel is pressed return from function
      return;
    } else if (fatStr) {
      //convert input to int
      fat = parseFloat(fatStr);
      //check if weigth is a number and is bigger than 0
      if (!Number.isNaN(fat) && fat > 0) {
        break;
      }
    }
    window.alert('Die Eingabe muss eine positive Zahl sein');
  }

  const upkeep = 0.293 * weight ** 0.75;
  const need = 0.41 * fat + 1.51 + 0.1;
  return res.mj * res.tm - upkeep / need;
}
