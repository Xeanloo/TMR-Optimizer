//import db from './db/dexiedbmanager';

//interface for a Betriebs object with the needed Datatypes and attributes
export interface IBetrieb {
    id?: number;
    name: string;
    adresse: string;
    inhaber: string;
    //futtermittel: List<Futtermittel>;   // List of Futtermittel objects, wich are only for the given Betrieb because of alterning prices and nutritions evntuell reihnflge in genutzten wenn es geht
}

//class for a Betrieb object
export class Betrieb{
    id?: number;
    name: string;
    adresse: string;
    inhaber: string;

    constructor(name: string, adresse: string, inhaber: string, id?: number){
        this.name = name;
        this.adresse = adresse;
        this.inhaber = inhaber;
        if (id) this.id = id;
    }

    //function to get all Futtermittel for the given Betrieb from the database and return them as an array
    async loadFuttermittel(): Promise<Futtermittel[]>{
        return Promise.all(
            db.betriebe.where('betriebID').equals(this.id).toArray() //dbmuss noch verbunden werden
        );
    }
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

// class Futtermittel for objects to no need for operation since changes can be made f.e. FuttermittelX.xp = pXP;
export class Futtermittel{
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
    constructor( id: number, betriebID: number, name: string, checked: boolean, istKraftFutter: boolean, tsInProzent: number, mjNEL: number,
        xp: number, lysin: number, meth: number, staerke: number, bestStaerke: number, zucker: number, rnb: number, ndf: number, adl: number, energiedichte: number,
        eiweiß: number, euroProKG: number){
        if (id) this.id = id;
        this.betriebID = betriebID;
        this.name = name;
        this.checked = checked;
        this.istKraftFutter = istKraftFutter;
        this.tsInProzent = tsInProzent;
        this.mjNEL = mjNEL;
        this.xp = xp;
        this.lysin = lysin;
        this.meth = meth;
        this.staerke = staerke;
        this.bestStaerke = bestStaerke;
        this.zucker = zucker;
        this.rnb = rnb;
        this.ndf = ndf;
        this.adl = adl;
        this.energiedichte = energiedichte;
        this.eiweiß = eiweiß;
        this. euroProKG = euroProKG;
        this.mengeLetzteBerrechnung = 0; //New futtermittel con not be used in a calculation yet
    }
}

//I would prefer to use Futtermittel with ID 0 to represent the Grenzwerte.
//export interface IGrenzwerte{
//    tsInProzent: number;
//    mjNEL: number;
//    xp: number;
//    lysin: number;
//    meth: number;
//    staerke: number;
//    bestStaerke: number;
//    zucker: number;
//    rnb: number;
//    ndf: number;
//    adl: number;
//    energiedichte: number;
//    eiweiß: number;
//}
