import type { ResultManOpt } from '$lib/types/view';
import { generate } from '@pdfme/generator';
import { template } from '$lib/pdfExport/pdfTemplate';
import { get } from 'svelte/store';

import { getBetriebByID } from '../db/farmers';
import { betriebsID } from '../stores';

export async function exportPDF(result: ResultManOpt) {
  const id = get(betriebsID);
  let betrieb;

  if (id) {
    betrieb = await getBetriebByID(id);
  } else {
    return;
  }

  const inputs = [
    {
      Recipient: betrieb.name,
      Street: betrieb.adresse,
      DailyCost: result.kosten.toFixed(2) + '€'
    }
  ];

  generate({ template, inputs }).then((pdf) => {
    console.log('generating');
    console.log(pdf);

    // Browser
    const blob = new Blob([pdf.buffer], { type: 'application/pdf' });
    window.open(URL.createObjectURL(blob));

    // Node.js
    //fs.writeFileSync(path.join(__dirname, `test.pdf`), pdf);
  });
}
