import type { Template } from '@pdfme/generator';
import { pdf } from '$lib/pdfExport/pdf';

export const template: Template = {
  basePdf: pdf,
  //defines additional fields to be created on basePdf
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
