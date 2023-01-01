import { generate } from '@pdfme/generator';
import { template } from '$lib/pdfExport/pdfTemplate';
import { getBetriebByID } from '../db/farmers';
import { betriebsID } from '$lib/stores';
import { get } from 'svelte/store';
const successCol = '#38d49c';
const warningCol = '#ffbc24';
const errorCol = '#ff7474';
export async function exportPDF(fml, result, resultColors, trockensteher) {
    //get id of current betrieb
    const test = get(betriebsID);
    let id;
    if (test) {
        id = test;
    }
    else {
        id = 0;
    }
    //array to hand to generator
    const inputs = [];
    //get betrieb from db
    const betrieb = await getBetriebByID(id);
    let numCows;
    //this kills electron
    if (trockensteher) {
        if (betrieb.trockenStehendeKühe < 1) {
            console.log('Keine Trockenstehenden Kühe!');
            return;
        }
        else {
            numCows = betrieb.trockenStehendeKühe;
        }
    }
    else {
        if (betrieb.trockenStehendeKühe < 1) {
            console.log('Keine Milchkühe!');
            return;
        }
        else {
            numCows = betrieb.trockenStehendeKühe;
        }
    }
    //number of Futtermittels per page
    const pageSize = 20;
    //calculate nessescary number of pages
    let numPages = Math.ceil(fml.length / pageSize);
    //if zero pages would be created create 1 instead
    if (numPages == 0)
        numPages = 1;
    // make all nessecary preparations
    const date = new Date();
    //array holding values for futtermittel on the pdf
    const store = [];
    //perpare all futtermittels
    for (let i = 0; i < numPages; i++) {
        for (let j = 0; j < pageSize; j++) {
            store.push({
                Fm: fml[i * pageSize + j] ? fml[i * pageSize + j].futterMittel.name : ' ',
                Res: fml[i * pageSize + j] ? fml[i * pageSize + j].menge.toFixed(2) : ' ',
                ResScale: fml[i * pageSize + j] ? (fml[i * pageSize + j].menge * numCows).toFixed(2) : ' '
            });
        }
        const newInput = {
            CowType: trockensteher ? 'Trockensteher' : 'Milchkühe',
            Date: date.toLocaleDateString(),
            Page: 'Seite ' + (i + 1),
            Name: betrieb.name,
            Address: betrieb.adresse,
            NumCows: numCows + ' Tiere',
            Fm0: store[i * pageSize + 0].Fm,
            Res0: store[i * pageSize + 0].Res,
            ResScale0: store[i * pageSize + 0].ResScale,
            Fm1: store[i * pageSize + 1].Fm,
            Res1: store[i * pageSize + 1].Res,
            ResScale1: store[i * pageSize + 1].ResScale,
            Fm2: store[i * pageSize + 2].Fm,
            Res2: store[i * pageSize + 2].Res,
            ResScale2: store[i * pageSize + 2].ResScale,
            Fm3: store[i * pageSize + 3].Fm,
            Res3: store[i * pageSize + 3].Res,
            ResScale3: store[i * pageSize + 3].ResScale,
            Fm4: store[i * pageSize + 4].Fm,
            Res4: store[i * pageSize + 4].Res,
            ResScale4: store[i * pageSize + 4].ResScale,
            Fm5: store[i * pageSize + 5].Fm,
            Res5: store[i * pageSize + 5].Res,
            ResScale5: store[i * pageSize + 5].ResScale,
            Fm6: store[i * pageSize + 6].Fm,
            Res6: store[i * pageSize + 6].Res,
            ResScale6: store[i * pageSize + 6].ResScale,
            Fm7: store[i * pageSize + 7].Fm,
            Res7: store[i * pageSize + 7].Res,
            ResScale7: store[i * pageSize + 7].ResScale,
            Fm8: store[i * pageSize + 8].Fm,
            Res8: store[i * pageSize + 8].Res,
            ResScale8: store[i * pageSize + 8].ResScale,
            Fm9: store[i * pageSize + 9].Fm,
            Res9: store[i * pageSize + 9].Res,
            ResScale9: store[i * pageSize + 9].ResScale,
            Fm10: store[i * pageSize + 10].Fm,
            Res10: store[i * pageSize + 10].Res,
            ResScale10: store[i * pageSize + 10].ResScale,
            Fm11: store[i * pageSize + 11].Fm,
            Res11: store[i * pageSize + 11].Res,
            ResScale11: store[i * pageSize + 11].ResScale,
            Fm12: store[i * pageSize + 12].Fm,
            Res12: store[i * pageSize + 12].Res,
            ResScale12: store[i * pageSize + 12].ResScale,
            Fm13: store[i * pageSize + 13].Fm,
            Res13: store[i * pageSize + 13].Res,
            ResScale13: store[i * pageSize + 13].ResScale,
            Fm14: store[i * pageSize + 14].Fm,
            Res14: store[i * pageSize + 14].Res,
            ResScale14: store[i * pageSize + 14].ResScale,
            Fm15: store[i * pageSize + 15].Fm,
            Res15: store[i * pageSize + 15].Res,
            ResScale15: store[i * pageSize + 15].ResScale,
            Fm16: store[i * pageSize + 16].Fm,
            Res16: store[i * pageSize + 16].Res,
            ResScale16: store[i * pageSize + 16].ResScale,
            Fm17: store[i * pageSize + 17].Fm,
            Res17: store[i * pageSize + 17].Res,
            ResScale17: store[i * pageSize + 17].ResScale,
            Fm18: store[i * pageSize + 18].Fm,
            Res18: store[i * pageSize + 18].Res,
            ResScale18: store[i * pageSize + 18].ResScale,
            Fm19: store[i * pageSize + 19].Fm,
            Res19: store[i * pageSize + 19].Res,
            ResScale19: store[i * pageSize + 19].ResScale,
            Menge: result.menge.toFixed(2) + ' kg',
            TS: result.ts.toFixed(2),
            EnergieDichte: result.mj.toFixed(2),
            pe_NDF: result.ndf.toFixed(2),
            XP: result.xp.toFixed(2),
            Zucker: result.zucker.toFixed(2),
            Stärke: result.stärke.toFixed(2),
            BestStärke: result.bestStärke.toFixed(2),
            ZuckerStärke: result.zuckerStärke.toFixed(2),
            Pansen: result.pansen.toFixed(2),
            Cost: result.kosten.toFixed(2) + '€',
            //if menge is 0 set to 0 to prevent devision by 0
            CostTM: result.menge == 0 ? '0.00€' : (result.kosten / result.menge).toFixed(2) + '€'
        };
        //set colors in shemas to correct colors
        if (template.schemas[0].TS.type == 'text') {
            template.schemas[0].TS.backgroundColor =
                resultColors.ts == 'bg-error text-error-content'
                    ? errorCol
                    : resultColors.ts == 'bg-warning text-warning-content'
                        ? warningCol
                        : successCol;
        }
        if (template.schemas[0].EnergieDichte.type == 'text') {
            template.schemas[0].EnergieDichte.backgroundColor =
                resultColors.mj == 'bg-error text-error-content'
                    ? errorCol
                    : resultColors.mj == 'bg-warning text-warning-content'
                        ? warningCol
                        : successCol;
        }
        if (template.schemas[0].pe_NDF.type == 'text') {
            template.schemas[0].pe_NDF.backgroundColor =
                resultColors.ndf == 'bg-error text-error-content'
                    ? errorCol
                    : resultColors.ndf == 'bg-warning text-warning-content'
                        ? warningCol
                        : successCol;
        }
        if (template.schemas[0].XP.type == 'text') {
            template.schemas[0].XP.backgroundColor =
                resultColors.xp == 'bg-error text-error-content'
                    ? errorCol
                    : resultColors.xp == 'bg-warning text-warning-content'
                        ? warningCol
                        : successCol;
        }
        if (template.schemas[0].Zucker.type == 'text') {
            template.schemas[0].Zucker.backgroundColor =
                resultColors.zucker == 'bg-error text-error-content'
                    ? errorCol
                    : resultColors.zucker == 'bg-warning text-warning-content'
                        ? warningCol
                        : successCol;
        }
        if (template.schemas[0].Stärke.type == 'text') {
            template.schemas[0].Stärke.backgroundColor =
                resultColors.stärke == 'bg-error text-error-content'
                    ? errorCol
                    : resultColors.stärke == 'bg-warning text-warning-content'
                        ? warningCol
                        : successCol;
        }
        if (template.schemas[0].BestStärke.type == 'text') {
            template.schemas[0].BestStärke.backgroundColor =
                resultColors.bestStärke == 'bg-error text-error-content'
                    ? errorCol
                    : resultColors.bestStärke == 'bg-warning text-warning-content'
                        ? warningCol
                        : successCol;
        }
        if (template.schemas[0].ZuckerStärke.type == 'text') {
            template.schemas[0].ZuckerStärke.backgroundColor =
                resultColors.zuckerStärke == 'bg-error text-error-content'
                    ? errorCol
                    : resultColors.zuckerStärke == 'bg-warning text-warning-content'
                        ? warningCol
                        : successCol;
        }
        if (template.schemas[0].Pansen.type == 'text') {
            template.schemas[0].Pansen.backgroundColor =
                resultColors.pansen == 'bg-error text-error-content'
                    ? errorCol
                    : resultColors.pansen == 'bg-warning text-warning-content'
                        ? warningCol
                        : successCol;
        }
        inputs.push(newInput);
    }
    generate({ template, inputs }).then((pdf) => {
        //Open Pdf
        const blob = new Blob([pdf.buffer], { type: 'application/pdf' });
        window.open(URL.createObjectURL(blob));
    });
}
//# sourceMappingURL=pdfExport.js.map