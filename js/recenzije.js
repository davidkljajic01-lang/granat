/* RECENZIJE KUPACA
   Svaku recenziju upisati u novi redak (uz dopuštenje autora, bez mijenjanja teksta):
   { ime: "Ime P.", zvjezdice: 5, tekst: "Tekst recenzije." },
   Na stranici se vrte samo one s 4 i 5 zvjezdica. Dok je popis prazan, vrte se sažeci. */
const RECENZIJE = [
  { ime: "Apartman Normanci", zvjezdice: 5, tekst: "Od srca sve preporuke za firmu Granat!\n\nU današnje vrijeme kada je sve teže pronaći pouzdane i profesionalne majstore, Granat je zaista pravo osvježenje i dokaz da još uvijek postoje tvrtke koje drže do svoje riječi, kvalitete i zadovoljstva klijenata.\n\nOd prvog kontakta i dolaska na izmjeru pa sve do same ugradnje pvc vrata sve je odrađeno besprijekorno i u dogovorenim rokovima. Posebne pohvale MAJSTORU SINIŠI koji je došao uzeti mjere a svojim znanjem, iskustvom i iznimnom profesionalnošću u dogovoru s nama predložio najbolje i najoptimalnije rješenje.\n\nPrilikom dogovora oko ugradnje rečeno nam je da će vrata biti ugrađena za tri tjedna – i upravo tako je i bilo! Čak su nas dva dana prije nazvali kako bi potvrdili dogovoreni termin. Takva točnost, organiziranost i poštivanje klijenta danas su zaista rijetkost.\n\nOd početka do kraja sve je bilo na visokoj razini – profesionalnost, komunikacija, kvaliteta i poštivanje dogovora.\n\nU moru neodgovornih i nepouzdanih majstora, Granat je pravi mali dragulj u Slavoniji !" },
  { ime: "Blaženka B.", zvjezdice: 5, tekst: "Točni, dogovor poštuju u sat, nema kašnjenja, pedantni, odgovorni, susretljivi. Rade kvalitetno i sve pohvale i preporuke" },
  { ime: "Zoran G.", zvjezdice: 5, tekst: "Ugodno i stručno osoblje. Topla preporuka!" },
  { ime: "Damir K.", zvjezdice: 5, tekst: "Ugodna atmosfera, velik izbor stolarije, profesionalan odnos u poslu." },
  { ime: "Matea V.", zvjezdice: 5, tekst: "profesionalni i pedantni, čista petica" },
  { ime: "Jasna", zvjezdice: 5, tekst: "Pedantno i profesionalno. Sve pohvale!" },
  { ime: "Zlatko B.", zvjezdice: 5, tekst: "Odlična PVC stolarija" },
  { ime: "Zoran K.", zvjezdice: 5, tekst: "Ekstra kvaliteta" },
  { ime: "Igor Š.", zvjezdice: 5, tekst: "Momci za 10" },
  { ime: "Darko L.", zvjezdice: 5, tekst: "Pravi profesionalci" },
];
