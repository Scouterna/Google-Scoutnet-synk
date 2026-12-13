/**
 * @author Emil Öhman <emil.ohman@scouterna.se>
 * @website https://github.com/Scouterna
 * @version 2022-12-30
 */


/**
 * Testfunktion för att synkronisera några rader med grupper
 */
function synkroniseraGrupperTestsynk() {
  synkroniseraGrupperTvingaUppdatering_(0, 10);
}


/**
 * Funktion för att alla rader i kalkylarket för grupper
 * ska synkroniseras och e-brev skickas ut
 */
function synkroniseraGrupperAllaRader() {
  synkroniseraGrupper_();
}


/**
 * Funktion för att alla rader i kalkylarket för grupper ska synkroniseras
 * med data hämtad direkt från Scoutnet, utan att cachad data används.
 *
 * E-postlistor från Scoutnet cachas i sex timmar. Använd denna funktion när
 * du just ändrat något i Scoutnet och vill se effekten direkt i stället för
 * att vänta ut cachen.
 */
function synkroniseraGrupperAllaRaderTvingaUppdatering() {
  synkroniseraGrupperTvingaUppdatering_();
}


/**
 * Huvudfunktion för att hantera synkronisering av googlegrupper med Scoutnet
 * Anropas antingen med (startrad, slutrad)
 * (startrad, slutrad, etikett)
 * (etikett)
 */
function synkroniseraGrupper_(...args)  {
  ScoutnetSynkLib.synkroniseraGrupper(KONFIG_OBJECT, args);
}


/**
 * Samma som synkroniseraGrupper_ men hämtar e-postlistorna från Scoutnet
 * även om det finns cachad data.
 * Anropas med samma indata som synkroniseraGrupper_
 */
function synkroniseraGrupperTvingaUppdatering_(...args)  {
  ScoutnetSynkLib.synkroniseraGrupper(KONFIG_OBJECT, args, true);
}


/**
 * Skapa kolumnrubriker i kalkylarket och dölj kolumnen med Grupp-ID
 */
function skapaRubrikerGrupper() {
  ScoutnetSynkLib.skapaRubrikerGrupper(KONFIG_OBJECT);
}


/**
 * Döljer kolumner som styr avancerade inställningar för grupper
 */
function visaEnkelLayoutGrupper() {
  ScoutnetSynkLib.visaEnkelLayoutGrupper();
}


/**
 * Visar kolumner som styr avancerade inställningar för grupper
 */
function visaAvanceradLayoutGrupper() {
  ScoutnetSynkLib.visaAvanceradLayoutGrupper(); 
}
 

/**
 * Testfunktion för att lista alla grupper
 */
function listaAllaGrupperGoogle() {
  ScoutnetSynkLib.listaAllaGrupperGoogle(KONFIG_OBJECT);
}


/**
 * Testfunktion för att läsa kalkylbladet med alla grupper
 */
function listaAllaGrupperKalkylblad() {
  ScoutnetSynkLib.listaAllaGrupperKalkylblad(KONFIG_OBJECT);  
}
