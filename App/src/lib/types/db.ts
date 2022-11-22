//interface for a Betriebs object with the needed Datatypes and attributes
export interface Betrieb {
    id?: number;
    name: string;
    adresse: string;
    inhaber: string;
    //futtermittel: List<Futtermittel>;   // List of Futtermittel objects, wich are only for the given Betrieb because of alterning prices and nutritions
    //lastCalculation: Calculation;
}

// class Futtermittel for objects to fill the Array in Betrieb with 
export interface Futtermittel {
    id?: number;
    betriebID: number;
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
    euroProKG: number;
    euroProMenge: number;

    //Following not 100% sure whether the are needed
    
    //energiedichte: number;
    //eiweiß: number;
}

export interface Calculation{
    betriebID?: number;
    amountArray: List<number>;
    kindOfFuttermittelArray: List<Futtermittel>;
}
