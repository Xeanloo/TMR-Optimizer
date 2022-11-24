//interface for a Betriebs object with the needed Datatypes and attributes
export interface IBetrieb {
    id?: number;
    name: string;
    adresse: string;
    inhaber: string;
    melkendeKühe: number;
    trockenStehendeKühe: number;
}

// class Futtermittel for objects to fill the Array in Betrieb with 
export interface IFuttermittel {
    id?: number;
    betriebID?: number;

    name: string;
    checked: boolean;
    istKraftFutter: boolean;
    
    tsInProzent: number;
    mjNEL: number;
    xp: number;
    lysin: number;
    meth: number;
    staerke: number;
    bestStaerke: number;
    zucker: number;
    rnb: number;
    ndf: number;
    adl: number;
    energiedichte: number;
    eiweiß: number;

    euroProKG: number;

    mengeLetzteBerrechnung: number;
}