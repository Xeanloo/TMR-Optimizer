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

export class Betrieb implements IBetrieb {
    id?: number;
    name: string;
    adresse: string;
    inhaber: string;
    melkendeKühe: number;
    trockenStehendeKühe: number;

    constructor(name: string, adresse: string, inhaber: string, melkendeKühe: number, trockenStehendeKühe: number, id?: number){
        this.name = name;
        this.adresse = adresse;
        this.inhaber = inhaber;
        this.melkendeKühe = melkendeKühe;
        this.trockenStehendeKühe = trockenStehendeKühe;
        if (id) this.id = id;
    }
}


// class Futtermittel for objects to no need for operation since changes can be made f.e. FuttermittelX.xp = pXP;
export class Futtermittel implements IFuttermittel{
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

    //constructor for a Futtermittel object
    constructor(betriebID: number, name: string, checked: boolean, istKraftFutter: boolean, tsInProzent: number, 
        mjNEL: number, ndf: number, xp: number, zucker: number, staerke: number, bestStaerke: number, 
        lysin: number, meth: number, rnb: number, adl: number, energiedichte: number,
        eiweiß: number, euroProKG: number, id?: number){
        if (id) this.id = id;
        this.betriebID = betriebID;
        this.name = name;
        this.checked = checked;
        this.istKraftFutter = istKraftFutter;
        
        this.tsInProzent = tsInProzent;
        this.mjNEL = mjNEL;
        this.ndf = ndf;  //
        this.xp = xp;
        this.zucker = zucker; //
        this.staerke = staerke;
        this.bestStaerke = bestStaerke;
        
        this.lysin = lysin;
        this.meth = meth;
        this.rnb = rnb;
        this.adl = adl;
        this.energiedichte = energiedichte;
        this.eiweiß = eiweiß;
        this.euroProKG = euroProKG;
        this.mengeLetzteBerrechnung = 0; //New futtermittel con not be used in a calculation yet
    }
}

export interface ISetPoint{
    id?: number;
    bezeichnung: string;
    tsGehalt: number;
    energiedichteMJ: number;
    peNDF: number;
    xPEiweiß: number;
    zucker: number;
    staerke: number;
    bestStaerke: number;
    zuckerUndStaerke: number;
    pansenverfügbarerAnteilDerStaerke: number;
}

export class Setpoint implements ISetPoint{
    id?: number;
    bezeichnung: string;
    tsGehalt: number;
    energiedichteMJ: number;
    peNDF: number;
    xPEiweiß: number;
    zucker: number;
    staerke: number;
    bestStaerke: number;
    zuckerUndStaerke: number;
    pansenverfügbarerAnteilDerStaerke: number;

    constructor(bezeichnung: string, tsGehalt: number, energiedichteMJ: number, peNDF: number, xPEiweiß: number, zucker: number, staerke: number, bestStaerke: number, zuckerUndStaerke: number, pansenverfügbarerAnteilDerStaerke: number, id?: number){
        this.bezeichnung = bezeichnung;
        this.tsGehalt = tsGehalt;
        this.energiedichteMJ = energiedichteMJ;
        this.peNDF = peNDF;
        this.xPEiweiß = xPEiweiß;
        this.zucker = zucker;
        this.staerke = staerke;
        this.bestStaerke = bestStaerke;
        this.zuckerUndStaerke = zuckerUndStaerke;
        this.pansenverfügbarerAnteilDerStaerke = pansenverfügbarerAnteilDerStaerke;
        if (id) this.id = id;
    }
}
