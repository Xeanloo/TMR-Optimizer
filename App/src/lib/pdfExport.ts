import type { ResultManOpt } from '$lib/types/view';
import { generate, type Template } from '@pdfme/generator';
import { pdf } from '$lib/pdf';
import { get } from 'svelte/store';

import { getBetriebByID } from './db/farmers';
import { betriebsID } from './stores';

const template: Template = {
  basePdf: pdf,
  schemas: [
    {
      Recipient: {
        type: 'text',
        position: {
          x: 20.38,
          y: 60.59
        },
        width: 78.13,
        height: 5,
        alignment: 'left',
        fontSize: 11,
        characterSpacing: 0,
        lineHeight: 1,
        backgroundColor: '#ffffff'
      },
      Street: {
        type: 'text',
        position: {
          x: 20.9,
          y: 70.11
        },
        width: 77.87,
        height: 5,
        alignment: 'left',
        fontSize: 11,
        characterSpacing: 0,
        lineHeight: 1,
        backgroundColor: '#ffffff'
      },
      DailyCost: {
        type: 'text',
        position: {
          x: 99.48,
          y: 259.6
        },
        width: 35,
        height: 5,
        alignment: 'left',
        fontSize: 13,
        characterSpacing: 0,
        lineHeight: 1,
        backgroundColor: '#ffffff'
      }
    }
  ]
};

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
