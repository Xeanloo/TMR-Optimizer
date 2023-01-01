export class Betrieb {
    id;
    name;
    adresse;
    inhaber;
    melkendeKühe;
    trockenStehendeKühe;
    constructor(name, adresse, inhaber, melkendeKühe, trockenStehendeKühe, id) {
        this.name = name;
        this.adresse = adresse;
        this.inhaber = inhaber;
        this.melkendeKühe = melkendeKühe;
        this.trockenStehendeKühe = trockenStehendeKühe;
        if (id)
            this.id = id;
    }
}
// class Futtermittel for objects to no need for operation since changes can be made f.e. FuttermittelX.xp = pXP;
export class Futtermittel {
    id;
    betriebID;
    name;
    checked;
    istKraftFutter;
    tsInProzent;
    mjNEL;
    xp;
    lysin;
    meth;
    staerke;
    bestStaerke;
    zucker;
    rnb;
    ndf;
    adl;
    energiedichte;
    eiweiß;
    euroProKG;
    mengeLetzteBerrechnung;
    //constructor for a Futtermittel object
    constructor(betriebID, name, checked, istKraftFutter, tsInProzent, mjNEL, ndf, xp, zucker, staerke, bestStaerke, lysin, meth, rnb, adl, energiedichte, eiweiß, euroProKG, id) {
        if (id)
            this.id = id;
        this.betriebID = betriebID;
        this.name = name;
        this.checked = checked;
        this.istKraftFutter = istKraftFutter;
        this.tsInProzent = tsInProzent;
        this.mjNEL = mjNEL;
        this.ndf = ndf; //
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
export class Setpoint {
    id;
    bezeichnung;
    tsGehalt;
    energiedichteMJ;
    peNDF;
    xPEiweiß;
    zucker;
    staerke;
    bestStaerke;
    zuckerUndStaerke;
    pansenverfügbarerAnteilDerStaerke;
    constructor(bezeichnung, tsGehalt, energiedichteMJ, peNDF, xPEiweiß, zucker, staerke, bestStaerke, zuckerUndStaerke, pansenverfügbarerAnteilDerStaerke, id) {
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
        if (id)
            this.id = id;
    }
}
//# sourceMappingURL=db.js.map