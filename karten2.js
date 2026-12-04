// ============================================================
// karten.js
// Wahrheit oder Pflicht – finale bereinigte Version
// ============================================================

const TAGS = {
  kuessen: "Küssen",
  massage: "Massage",
  kleidung: "Kleidung",
  beruehren: "Berührungen",
  intime_fragen: "Intime Fragen",
  blickkontakt: "Blickkontakt",
  stimme: "Stimme",
  naehe: "Nähe",
  petting: "Petting",
  reibung: "Reibung",
  masturbation: "Masturbation",
  stellungen: "Stellungen",
  dirty_talk: "Dirty Talk",
  praise: "Lob",
  marking: "Markieren",
  teasing: "Teasing",
  ausziehen: "Ausziehen",
  orgasmus: "Orgasmus",
  edging: "Edging",
  ruined: "Ruined Orgasm",
  toys: "Toys",
  creampie: "Creampie",
  facesitting: "Facesitting",
  deepthroat: "Deepthroat",
  rough: "Hart",
  gentle: "Sanft",
  public: "Vor anderen",
  degradation: "Erniedrigung",
  hairpulling: "Haare ziehen",
  choking: "Leichtes Würgen",
  overstim: "Überstimulation",
  rimming: "Rimming",
  squirting: "Squirting",
  nudes: "Nudes",
  porno: "Porno / Video"
};

const PAARE = {
  oral:     { label: "Oral" },
  finger:   { label: "Finger" },
  vaginal:  { label: "Vaginal", p: "vulva" },
  anal:     { label: "Anal" },
  spanking: { label: "Spanking" },
  bondage:  { label: "Bondage", a_lbl: "fessle", p_lbl: "werde gefesselt" },
  dominanz: { label: "Dominanz", a_lbl: "dominant", p_lbl: "devot" }
};

const ALIAS = {
  fingerspiele: "finger",
  domination: "dominanz_a",
  submission: "dominanz_p"
};

const KATEGORIEN = {
  vorspiel:     { tags: ["gentle", "praise", "marking", "teasing"] },
  oral:         { tags: ["facesitting", "deepthroat", "rimming"] },
  hoehepunkt:   { tags: ["overstim", "squirting"] },
  kink:         { tags: ["rough", "hairpulling"] },
  zuschauer:    { label: "Vor anderen", tags: ["public", "nudes", "porno"] },
  grenzbereich: { label: "Grenzbereich", tags: ["degradation", "choking"], premium: true },
  ausziehen:    { label: "Ausziehen", tags: ["ausziehen", "kleidung"] }
};

const VORAUSWAHL = {
  alle: [
    "kuessen", "massage", "kleidung", "beruehren", "intime_fragen",
    "blickkontakt", "stimme", "naehe", "teasing", "praise"
  ],

  vulva: [
    "petting", "reibung", "finger", "oral", "masturbation",
    "spanking", "dirty_talk", "edging", "orgasmus"
  ],
  penis: [
    "petting", "reibung", "finger", "oral", "masturbation",
    "spanking", "dirty_talk", "edging", "orgasmus"
  ],
  offen: [
    "petting", "reibung", "finger", "oral", "masturbation", "spanking", "dirty_talk"
  ],

  "vulva>mann": [
    "petting", "reibung", "finger", "oral", "vaginal_p",
    "stellungen", "spanking", "dirty_talk", "edging", "orgasmus",
    "dominanz_p", "bondage_p", "hairpulling", "marking", "rimming"
  ],
  "penis>mann": [
    "petting", "reibung", "finger", "oral", "anal",
    "stellungen", "spanking", "dirty_talk", "edging", "orgasmus",
    "dominanz_a", "dominanz_p", "bondage_a", "bondage_p", "hairpulling"
  ],
  "offen>mann": [
    "petting", "reibung", "finger", "oral", "stellungen",
    "spanking", "dirty_talk", "edging", "orgasmus"
  ],

  "vulva>frau": [
    "petting", "reibung", "finger", "oral", "stellungen",
    "spanking", "dirty_talk", "edging", "orgasmus",
    "dominanz_a", "dominanz_p", "bondage_a", "bondage_p", "hairpulling", "rimming"
  ],
  "penis>frau": [
    "petting", "reibung", "finger", "oral", "vaginal_a",
    "stellungen", "spanking", "dirty_talk", "edging", "orgasmus",
    "dominanz_a", "bondage_a", "hairpulling", "marking", "creampie"
  ],
  "offen>frau": [
    "petting", "reibung", "finger", "oral", "stellungen",
    "spanking", "dirty_talk", "edging", "orgasmus"
  ],

  "vulva>nonbinaer": [
    "petting", "reibung", "finger", "oral", "spanking",
    "dirty_talk", "edging", "orgasmus", "dominanz_p", "bondage_p"
  ],
  "penis>nonbinaer": [
    "petting", "reibung", "finger", "oral", "spanking",
    "dirty_talk", "edging", "orgasmus", "dominanz_a", "bondage_a"
  ],
  "offen>nonbinaer": [
    "petting", "reibung", "finger", "oral", "spanking", "dirty_talk"
  ],

  "*>nonbinaer": ["petting", "oral", "finger", "spanking", "dirty_talk"],
  "offen>*": ["petting", "reibung", "finger", "oral", "spanking", "dirty_talk"]
};

// ============================================================
// KARTEN
// ============================================================

const KARTEN = [

  // ==================== A ====================
  K("TA1","truth","A","Was war dein peinlichstes Date?"),
  K("TA2","truth","A","Wen aus dieser Runde würdest du mit auf eine einsame Insel nehmen – und warum?"),
  K("TA3","truth","A","Was findest du an {partner} auf den ersten Blick anziehend?",true),
  K("TA4","truth","A","Alle, die schon mal jemanden aus dieser Runde attraktiv fanden, heben die Hand.",false,[],"untereinander","alle"),
  K("TA5","truth","A","Was ist dir an {partner} als Erstes positiv aufgefallen?",true),
  K("TA6","truth","A","Hast du heute schon heimlich jemanden aus der Runde angeschaut?"),
  K("TA7","truth","A","Welche Eigenschaft von {partner} findest du gerade am anziehendsten?",true),
  K("TA8","truth","A","Wann hast du das letzte Mal richtig Gänsehaut vor Aufregung bekommen?"),
  K("TA9","truth","A","Würdest du mit {partner} eher einen ruhigen oder einen aufregenden Abend verbringen?",true),
  K("TA10","truth","A","Welches Outfit hat dich heute am meisten beeindruckt?"),
  K("TA11","truth","A","Was war dein peinlichster Flirtversuch?"),
  K("TA12","truth","A","Glaubst du, {partner} ist eher der sanfte oder der freche Typ?",true),
  K("TA13","truth","A","Alle, die schon mal von jemandem hier geträumt haben, heben die Hand.",false,[],"untereinander","alle"),
  K("TA14","truth","A","Welchen Spitznamen würdest du {partner} geben?",true),

  K("DA1","dare","A","Mach {partner} ein ehrliches Kompliment, ohne zu lachen."),
  K("DA2","dare","A","Flirte 30 Sekunden mit {partner} – nur mit Blicken.",true),
  K("DA3","dare","A","Halte eine Minute lang die Hand von {partner}.",true,["beruehren"]),
  K("DA4","dare","A","Stellt zu dritt mit {partner} und {partner2} eine Filmszene nach."),
  K("DA5","dare","A","Schau {partner} 20 Sekunden lang direkt in die Augen.",true,["blickkontakt"]),
  K("DA6","dare","A","Flüstere {partner} ein ehrliches Kompliment ins Ohr.",true,["stimme"]),
  K("DA7","dare","A","Streichel {partner} einmal langsam über den Unterarm.",true,["beruehren"]),
  K("DA8","dare","A","Setz dich so nah wie möglich an {partner} und bleib 30 Sekunden so sitzen.",true,["naehe"]),
  K("DA9","dare","A","Sag {partner} drei Dinge, die du an {partner:sein+em} Lächeln magst.",true),
  K("DA10","dare","A","Nimm {partner}s Hand und zeichne langsam eine Form darauf.",true,["beruehren"]),
  K("DA11","dare","A","Mach {partner} ein Kompliment zu etwas Ungewöhnlichem (Stimme, Hände, Gang).",true),
  K("DA12","dare","A","Lass {partner} entscheiden, ob du die Hand hältst oder die Schulter berührst – 40 Sekunden.",true,["beruehren"]),
  K("DA13","dare","A","Stellt zu dritt eine Szene nach, in der sich zwei Personen fast küssen.",true,[],"untereinander"),
  K("DA14","dare","A","Jeder gibt dem Nachbarn links ein kleines, ehrliches Kompliment.",false,[],"untereinander","alle"),

  // ==================== B ====================
  K("TB1","truth","B","Wo war der ungewöhnlichste Ort, an dem du jemanden geküsst hast?",false,["intime_fragen"]),
  K("TB2","truth","B","Was müsste {partner} tun, damit du heute Abend schwach wirst?",true,["intime_fragen"]),
  K("TB3","truth","B","Was ist die heißeste Nachricht, die du je bekommen hast?",false,["intime_fragen"]),
  K("TB4","truth","B","Wo würdest du {partner} am liebsten zum ersten Mal küssen?",true,["kuessen","intime_fragen"]),
  K("TB5","truth","B","Welche Stelle an deinem Körper findest du selbst am erotischsten?",false,["intime_fragen"]),
  K("TB6","truth","B","Hast du schon mal jemanden nur wegen des Geruchs besonders anziehend gefunden?"),
  K("TB7","truth","B","Was müsste {partner} jetzt tun, damit du {partner:ihn} küsst?",true,["kuessen","intime_fragen"]),
  K("TB8","truth","B","Welches Kleidungsstück an {partner} würdest du am liebsten ausziehen?",true,["kleidung","ausziehen","intime_fragen"]),
  K("TB9","truth","B","Wie wirst du am liebsten geküsst?",false,["kuessen","intime_fragen"]),
  K("TB10","truth","B","Alle, die schon mal jemanden hier küssen wollten, heben die Hand.",false,["kuessen"],"untereinander","alle"),
  K("TB11","truth","B","Was war der heißeste Traum, an den du dich erinnerst?",false,["intime_fragen"]),

  K("DB1","dare","B","Gib {partner} einen Kuss auf die Wange oder den Hals – {partner} entscheidet.",true,["kuessen"]),
  K("DB2","dare","B","Massiere {partner} eine Minute lang die Schultern.",true,["massage"]),
  K("DB3","dare","B","Zieh ein Kleidungsstück aus (Schuhe und Socken zählen nicht).",false,["kleidung","ausziehen"]),
  K("DB4","dare","B","Gib {partner} und {partner2} je einen Kuss auf die Wange.",true,["kuessen"]),
  K("DB5","dare","B","Massagekette: Du massierst {partner}, {partner} massiert {partner2} – eine Minute.",true,["massage"],"untereinander"),
  K("DB6","dare","B","Küss {partner} sanft auf den Handrücken.",true,["kuessen"]),
  K("DB7","dare","B","Massiere {partner} 45 Sekunden den Nacken.",true,["massage"]),
  K("DB8","dare","B","Zieh ein Kleidungsstück aus.",false,["kleidung","ausziehen"]),
  K("DB9","dare","B","Flüstere {partner} etwas Flirty ins Ohr.",true,["stimme"]),
  K("DB10","dare","B","Lass {partner} entscheiden: Kuss auf die Wange oder auf den Hals.",true,["kuessen"]),
  K("DB11","dare","B","Streichel {partner} langsam über den Oberschenkel – über der Kleidung.",true,["beruehren"]),
  K("DB12","dare","B","Setz dich auf {partner}s Schoß und bleib 20 Sekunden so sitzen.",true,["naehe"]),
  K("DB13","dare","B","Gib {partner} und {partner2} je einen Kuss auf die Stirn.",true,["kuessen"],"untereinander"),
  K("DB14","dare","B","Massagekette: Du massierst {partner} die Schultern, {partner} massiert {partner2}.",true,["massage"],"untereinander"),
  K("DB15","dare","B","Lass {partner} ein Kleidungsstück von dir aussuchen, das du ausziehst.",true,["kleidung","ausziehen"]),
  K("DB16","dare","B","Küss {partner} 5 Sekunden lang den Hals.",true,["kuessen"]),

  // ==================== C ====================
  K("TC1","truth","C","Welche Fantasie hast du noch nie laut ausgesprochen?",false,["intime_fragen"]),
  K("TC2","truth","C","Sag {partner}, welche Berührung du dir gerade am meisten wünschst.",true,["intime_fragen","beruehren"]),
  K("TC3","truth","C","Welche Berührung von {partner} würdest du dir gerade am meisten wünschen?",true,["beruehren","intime_fragen"]),
  K("TC4","truth","C","Hast du schon mal jemanden nur mit den Händen zum Stöhnen gebracht?",false,["intime_fragen","petting"]),
  K("TC5","truth","C","Welche Stelle an deinem Körper ist gerade besonders empfindlich?",false,["intime_fragen"]),
  K("TC6","truth","C","Magst du eher sanftes oder eher forderndes Petting?",false,["petting","intime_fragen"]),
  K("TC7","truth","C","Sag {partner}, was {partner:er} tun müsste, damit du richtig heiß wirst.",true,["intime_fragen"]),
  K("TC8","truth","C","Wie wirst du am liebsten berührt, solange es noch über der Kleidung bleibt?",false,["beruehren","intime_fragen"]),
  K("TC9","truth","C","Welche Fantasie mit {partner} hattest du in den letzten Minuten?",true,["intime_fragen"]),
  K("TC10","truth","C","Alle, die gerade spürbar erregt sind, heben die Hand.",false,[],"untereinander","alle"),
  K("TC11","truth","C","Wann hast du das letzte Mal jemanden so lange geleckt, bis die Beine gezittert haben?",false,["oral","intime_fragen"]),
  K("TC12","truth","C","Magst du es, wenn man dir auf den Po haut?",false,["spanking","intime_fragen"]),
  K("TC13","truth","C","Hast du schon mal vor jemandem masturbiert?",false,["masturbation","intime_fragen"]),
  K("TC14","truth","C","Wie magst du Oralverkehr am liebsten – langsam oder fordernd?",false,["oral","intime_fragen"]),
  K("TC15","truth","C","Sag {partner} genau, wie du mit dem Mund berührt werden willst.",true,["oral","intime_fragen"]),
  K("TC16","truth","C","Was ist intensiver für dich: guter Oralverkehr oder gutes Fingern?",false,["oral","finger","intime_fragen"]),
  K("TC17","truth","C","Hast du schon mal jemanden oral zum Orgasmus gebracht, ohne selbst etwas zu verlangen?",false,["oral","intime_fragen"]),
  K("TC18","truth","C","Alle, die gerade Lust auf Oralverkehr haben, heben die Hand.",false,["oral"],"untereinander","alle"),
  K("TC19","truth","C","Magst du es, wenn man dich beim Oralverkehr leicht am Hals festhält?",false,["oral","dominanz","intime_fragen"]),
  K("TC20","truth","C","Hast du schon mal jemanden so lange geleckt, bis {partner:er} richtig gezittert hat?",false,["oral","intime_fragen"]),
  K("TC21","truth","C","Wie stehst du zu Spanking – eher spielerisch oder richtig fest?",false,["spanking","intime_fragen"]),
  K("TC22","truth","C","Würdest du dich von {partner} vor den anderen masturbieren lassen?",true,["masturbation","public","intime_fragen"]),
  K("TC23","truth","C","Was ist intensiver: ein richtig guter Blowjob oder richtig festes Fingern?",false,["oral","finger","intime_fragen"]),
  K("TC24","truth","C","Sag {partner}, wie du willst, dass dein Po behandelt wird.",true,["spanking","intime_fragen"]),
  K("TC25","truth","C","Hast du schon mal jemanden absichtlich so lange edgen lassen, bis gebettelt wurde?",false,["edging","intime_fragen"]),
  K("TC26","truth","C","Wie lange kannst du es aushalten, nur angeschaut zu werden, ohne berührt zu werden?",false,["teasing","intime_fragen"]),
  K("TC27","truth","C","Hast du schon mal Nudes von dir verschickt?",false,["nudes","intime_fragen"]),
  K("TC28","truth","C","Was findest du am heißesten daran, jemanden langsam auszuziehen?",false,["ausziehen","intime_fragen"]),
  K("TC29","truth","C","Magst du Rimming?",false,["rimming","intime_fragen"]),
  K("TC30","truth","C","Würdest du vor den anderen ein heißes Foto von dir machen lassen?",true,["nudes","public","intime_fragen"]),
  K("TC31","truth","C","Was ist intensiver für dich: langsam geleckt zu werden oder fest gefingert?",false,["oral","finger","intime_fragen"]),
  K("TC32","truth","C","Magst du es, wenn man dich beim Oralverkehr leicht an den Haaren festhält?",false,["oral","hairpulling","intime_fragen"]),
  K("TC33","truth","C","Hast du schon mal jemanden so lange geleckt, bis er dich weggestoßen hat?",false,["oral","intime_fragen"]),
  K("TC34","truth","C","Würdest du dich von {partner} vor den anderen ausziehen lassen?",true,["ausziehen","public","intime_fragen"]),
  K("TC35","truth","C","Was findest du heißer: jemanden langsam auszuziehen oder selbst ausgezogen zu werden?",false,["ausziehen","intime_fragen"]),

  // C Dares
  K("DC1","dare","C","Küss {partner} zehn Sekunden lang – die Stelle sprecht ihr kurz ab.",true,["kuessen"]),
  K("DC2","dare","C","Lass dir die Augen verbinden. {partner} darf dich eine Minute berühren – Hände bleiben über der Kleidung.",true,["beruehren"]),
  K("DC3","dare","C","{partner} entscheidet, welches Kleidungsstück du als Nächstes ablegst.",true,["kleidung","ausziehen"]),
  K("DC4","dare","C","Küss {partner} 10 Sekunden lang – die Stelle bestimmt {partner}.",true,["kuessen"]),
  K("DC5","dare","C","Lass dir die Augen verbinden. {partner} darf dich eine Minute lang über der Kleidung berühren.",true,["beruehren","petting"]),
  K("DC6","dare","C","Streichel {partner} langsam den Innenschenkel – über der Kleidung.",true,["beruehren","petting"]),
  K("DC7","dare","C","{partner} entscheidet, welches Kleidungsstück du als Nächstes ausziehst.",true,["kleidung","ausziehen"]),
  K("DC8","dare","C","Massiere {partner} 60 Sekunden lang den unteren Rücken.",true,["massage"]),
  K("DC9","dare","C","Leg dich auf den Rücken. {partner} darf 45 Sekunden lang deinen Oberkörper berühren (über der Kleidung).",true,["beruehren","petting"]),
  K("DC10","dare","C","Küss {partner} den Hals und lass dabei deine Hand langsam über den Bauch wandern.",true,["kuessen","beruehren"]),
  K("DC11","dare","C","Lass {partner} und {partner2} abwechselnd entscheiden, wo du geküsst wirst.",true,["kuessen"],"untereinander"),
  K("DC12","dare","C","Setzt euch zu dritt eng zusammen. Jeder berührt 20 Sekunden lang den Nachbarn rechts.",true,["beruehren"],"untereinander"),
  K("DC13","dare","C","Zieh ein weiteres Kleidungsstück aus und lass {partner} entscheiden, welches.",true,["kleidung","ausziehen"]),
  K("DC14","dare","C","Streichel {partner} 40 Sekunden lang den Po – über der Kleidung.",true,["beruehren","petting"]),
  K("DC15","dare","C","Gib {partner} einen tiefen Kuss, während du deine Hand in {partner:sein+em} Nacken hältst.",true,["kuessen"]),
  K("DC16","dare","C","Zieh {partner} die Hose so weit runter, dass du oral rangehst, und lecke 40 Sekunden.",true,["oral","kleidung"]),
  K("DC17","dare","C","Gib {partner} 5 ordentliche Schläge auf den Po.",true,["spanking"]),
  K("DC18","dare","C","Masturbiere 60 Sekunden lang vor {partner}.",true,["masturbation"]),
  K("DC19","dare","C","Nimm {partner}s Hand und führe sie unter deine Kleidung – 50 Sekunden.",true,["finger","petting"]),
  K("DC20","dare","C","Lecke {partner} 45 Sekunden lang den Hals und arbeite dich langsam tiefer.",true,["oral"]),
  K("DC21","dare","C","Lass dir die Augen verbinden. {partner} gibt dir 6 Schläge auf den Po und streichelt danach.",true,["spanking","beruehren"]),
  K("DC22","dare","C","Zieh dich bis auf die Unterwäsche aus und masturbiere 40 Sekunden, während {partner} zuschaut.",true,["masturbation","kleidung","ausziehen"]),
  K("DC23","dare","C","{partner} und {partner2} dürfen abwechselnd entscheiden: Schlag auf den Po oder 15 Sekunden Oral.",true,["spanking","oral"],"untereinander"),
  K("DC24","dare","C","Setzt euch zu dritt hin. Jeder masturbiert 30 Sekunden den Nachbarn rechts.",true,["masturbation"],"untereinander"),
  K("DC25","dare","C","Nimm {partner} fest am Po und lecke 50 Sekunden lang.",true,["oral"]),
  K("DC26","dare","C","Gib {partner} 8 Schläge auf den Po und streichel danach darüber.",true,["spanking"]),
  K("DC27","dare","C","Masturbiere {partner} 70 Sekunden lang mit der Hand – so, wie {partner:er} es will.",true,["masturbation","finger"]),
  K("DC28","dare","C","Zieh {partner} die Hose runter und lecke 60 Sekunden – ohne die Hände zu benutzen.",true,["oral"]),
  K("DC29","dare","C","Gib {partner} 10 feste Schläge auf den Po. Danach streichelst du darüber.",true,["spanking"]),
  K("DC30","dare","C","Masturbiere {partner} 90 Sekunden mit der Hand und flüstere dabei dirty talk.",true,["masturbation","dirty_talk","finger"]),
  K("DC31","dare","C","Lass dir die Augen verbinden. {partner} bearbeitet dich 70 Sekunden oral.",true,["oral","bondage"]),
  K("DC32","dare","C","Setz dich auf {partner}s Gesicht und reibe dich 40 Sekunden daran.",true,["oral","reibung","facesitting"]),
  K("DC33","dare","C","Zwing {partner} dazu, dich 50 Sekunden zu lecken, während du {partner:sein+e} Haare festhältst.",true,["oral","dominanz","hairpulling"]),
  K("DC34","dare","C","Gib {partner} 8 Schläge auf den Po und lecke danach die gleiche Stelle.",true,["spanking","oral"]),
  K("DC35","dare","C","Masturbiere dich 60 Sekunden vor {partner}, während {partner:er} dirty talk macht.",true,["masturbation","dirty_talk"]),
  K("DC36","dare","C","Nimm {partner}s Hand und führe sie unter deine Kleidung. Lass {partner:ihn} 70 Sekunden machen, was {partner:er} will.",true,["finger","petting"]),
  K("DC37","dare","C","Lecke {partner} 45 Sekunden, dann hör abrupt auf und sag „Nicht doch.“",true,["oral","edging"]),
  K("DC38","dare","C","{partner} und {partner2} dürfen abwechselnd 20 Sekunden an dir oral arbeiten.",true,["oral"],"untereinander"),
  K("DC39","dare","C","Lass {partner} dich fest am Po packen und 50 Sekunden lecken.",true,["oral"]),
  K("DC40","dare","C","Gib {partner} 12 Schläge auf den Po – zähl sie laut mit.",true,["spanking"]),
  K("DC41","dare","C","Masturbiere {partner} so langsam, dass es fast quälend ist – 80 Sekunden.",true,["masturbation","edging","finger"]),
  K("DC42","dare","C","Zieh dich bis auf die Unterwäsche aus und lass {partner} dich 60 Sekunden über der Kleidung fingeren.",true,["finger","kleidung","ausziehen"]),
  K("DC43","dare","C","Setz dich rittlings auf {partner} und reibe dich 50 Sekunden an {partner:sein+em} Gesicht.",true,["reibung","oral","facesitting"]),
  K("DC44","dare","C","Lass {partner} entscheiden: 10 Schläge oder 60 Sekunden Oral.",true,["spanking","oral"]),
  K("DC45","dare","C","Lecke {partner} 70 Sekunden, während du gleichzeitig mit einer Hand masturbierst.",true,["oral","masturbation"]),
  K("DC46","dare","C","Nimm {partner} fest in den Nacken und zwing {partner:ihn}, dich 40 Sekunden zu lecken.",true,["oral","dominanz","choking"]),
  K("DC47","dare","C","Gib {partner} 6 richtig harte Schläge und entschuldige dich danach mit dem Mund.",true,["spanking","oral"]),
  K("DC48","dare","C","Masturbiere dich und {partner} gleichzeitig 60 Sekunden.",true,["masturbation"]),
  K("DC49","dare","C","Lass dir die Hände auf den Rücken binden. {partner} bearbeitet dich 70 Sekunden oral.",true,["oral","bondage"]),
  K("DC50","dare","C","Zu dritt: Jeder bekommt 30 Sekunden Oral von einer anderen Person.",true,["oral"],"untereinander"),
  K("DC51","dare","C","Zieh {partner} langsam ein Kleidungsstück aus – so langsam, dass es fast quälend ist.",true,["ausziehen","teasing","kleidung"]),
  K("DC52","dare","C","Lass {partner} dich 60 Sekunden nur anschauen und beschreiben, was {partner:er} mit dir machen würde.",true,["teasing","dirty_talk"]),
  K("DC53","dare","C","Mach ein verführerisches Foto von dir und zeig es {partner}.",true,["nudes"]),
  K("DC54","dare","C","Zieh dich bis auf die Unterwäsche aus und posiere 30 Sekunden für {partner}.",true,["ausziehen","nudes","kleidung"]),
  K("DC55","dare","C","Lecke {partner} 40 Sekunden den Po.",true,["rimming","oral"]),
  K("DC56","dare","C","Tease {partner} 70 Sekunden mit Fingern und Mund, aber lass {partner:ihn} nicht kommen.",true,["teasing","edging","oral","finger"]),
  K("DC57","dare","C","Lass {partner} und {partner2} entscheiden, in welcher Reihenfolge du ausgezogen wirst.",true,["ausziehen","kleidung"],"untereinander"),
  K("DC58","dare","C","Setz dich auf {partner}s Schoß und reibe dich 40 Sekunden an {partner:ihm}, ohne die Hände zu benutzen.",true,["reibung","teasing"]),
  K("DC59","dare","C","Zieh {partner} die Unterwäsche so weit runter, dass du rangehst, und lecke 50 Sekunden.",true,["oral","kleidung"]),
  K("DC60","dare","C","Gib {partner} 8 Schläge auf den Po und streichel danach 20 Sekunden darüber.",true,["spanking"]),
  K("DC61","dare","C","Masturbiere {partner} 60 Sekunden lang so langsam, dass es fast quälend ist.",true,["masturbation","edging","finger"]),
  K("DC62","dare","C","Lass dir die Augen verbinden. {partner} leckt dich 60 Sekunden lang.",true,["oral","bondage"]),
  K("DC63","dare","C","Setz dich auf {partner}s Gesicht und reibe dich 45 Sekunden daran.",true,["facesitting","reibung","oral"]),
  K("DC64","dare","C","Zwing {partner} dazu, dich 40 Sekunden zu lecken, während du {partner:sein+e} Haare festhältst.",true,["oral","dominanz","hairpulling"]),
  K("DC65","dare","C","Lecke {partner} 50 Sekunden den Po.",true,["rimming","oral"]),
  K("DC66","dare","C","Zieh dich bis auf die Unterwäsche aus und lass {partner} dich 50 Sekunden nur anschauen.",true,["ausziehen","teasing","kleidung"]),
  K("DC67","dare","C","Tease {partner} 70 Sekunden mit Mund und Fingern, ohne {partner:ihn} kommen zu lassen.",true,["teasing","edging","oral","finger"]),
  K("DC68","dare","C","{partner} und {partner2} dürfen abwechselnd 25 Sekunden an dir oral arbeiten.",true,["oral"],"untereinander"),

  // ==================== D ====================
  K("TD1","truth","D","Welche Art von Penetration magst du am liebsten?",false,["intime_fragen"]),
  K("TD2","truth","D","Hast du schon mal jemanden mit den Fingern zum Höhepunkt gebracht?",false,["intime_fragen","finger"]),
  K("TD3","truth","D","Was ist dir wichtiger: tiefer Kuss oder intensive Berührung weiter unten?",false,["intime_fragen"]),
  K("TD4","truth","D","Sag {partner}, welche Stellung du gerade am liebsten mit {partner:ihm} ausprobieren würdest.",true,["intime_fragen","stellungen"]),
  K("TD5","truth","D","Wie wichtig ist dir Vorspiel?",false,["intime_fragen"]),
  K("TD6","truth","D","Welche Stelle an {partner} würdest du am liebsten mit dem Mund erkunden?",true,["oral","intime_fragen"]),
  K("TD7","truth","D","Was war dein intensivstes Erlebnis mit Fingern oder Mund bisher?",false,["intime_fragen","oral","finger"]),
  K("TD8","truth","D","Alle, die gerade merken, dass sie nass oder hart sind, heben die Hand.",false,[],"untereinander","alle"),
  K("TD9","truth","D","In welcher Stellung kommst du am zuverlässigsten?",false,["intime_fragen","stellungen"]),
  K("TD10","truth","D","Hast du schon mal in Spooning so lange gefickt, bis beide gekommen sind?",false,["intime_fragen"]),
  K("TD11","truth","D","Welche Stellung findest du am demütigendsten und gleichzeitig am heißesten?",false,["intime_fragen","stellungen"]),
  K("TD12","truth","D","Sag {partner} genau, in welcher Stellung du {partner:ihn} jetzt am liebsten nehmen / genommen werden willst.",true,["intime_fragen","stellungen"]),
  K("TD13","truth","D","Magst du es eher, wenn der andere die Kontrolle hat, oder willst du selbst bestimmen?",false,["intime_fragen","dominanz"]),
  K("TD14","truth","D","Was ist intensiver für dich: hart und tief oder langsam und nah?",false,["intime_fragen"]),
  K("TD15","truth","D","In welcher Stellung fühlst du dich am verwundbarsten?",false,["intime_fragen","stellungen"]),
  K("TD16","truth","D","Alle, die gerade Lust auf eine bestimmte Stellung haben, sagen laut welche.",false,["stellungen"],"untereinander","alle"),
  K("TD17","truth","D","In welcher Stellung fühlst du dich am meisten benutzt?",false,["stellungen","dominanz","intime_fragen"]),
  K("TD18","truth","D","Magst du es, wenn man dich während des Fickens am Hals festhält?",false,["dominanz","intime_fragen"]),
  K("TD19","truth","D","Hast du schon mal jemanden so lange gefickt, bis {partner:er} nicht mehr klar sprechen konnte?",false,["intime_fragen"]),
  K("TD20","truth","D","Welche Stellung lässt dich am schnellsten kommen?",false,["stellungen","intime_fragen"]),
  K("TD21","truth","D","Sag {partner}, wie hart du gerade gefickt / gefickt werden willst.",true,["dirty_talk","intime_fragen"]),
  K("TD22","truth","D","Würdest du dich von {partner} in Doggystyle nehmen lassen, während die anderen zuschauen?",true,["stellungen","intime_fragen","public"]),
  K("TD23","truth","D","Was ist intensiver: langsam und tief oder hart und schnell?",false,["intime_fragen"]),
  K("TD24","truth","D","Hast du schon mal gesquirting?",false,["squirting","intime_fragen"]),
  K("TD25","truth","D","Wie stehst du zu Rimming – aktiv, passiv oder beides?",false,["rimming","intime_fragen"]),
  K("TD26","truth","D","Würdest du in einem Porno mitspielen (rein hypothetisch)?",false,["porno","intime_fragen"]),
  K("TD27","truth","D","Was ist das Heißeste an Gruppensex für dich?",false,["intime_fragen"]),
  K("TD28","truth","D","In welcher Stellung fühlst du dich am meisten ausgeliefert?",false,["stellungen","intime_fragen"]),
  K("TD29","truth","D","Magst du es, wenn man dich während des Fickens am Hals festhält?",false,["dominanz","intime_fragen"]),
  K("TD30","truth","D","Was ist dir wichtiger: tief oder hart?",false,["intime_fragen"]),
  K("TD31","truth","D","Hast du schon mal jemanden so lange gefickt, bis {partner:er} gezittert hat?",false,["intime_fragen"]),
  K("TD32","truth","D","Sag {partner}, in welcher Stellung du {partner:ihn} jetzt am liebsten nehmen würdest.",true,["stellungen","intime_fragen"]),

  // D Dares
  K("DD1","dare","D","Berühre {partner} 60 Sekunden intim – unter der Kleidung, aber ohne Penetration.",true,["petting","finger"]),
  K("DD2","dare","D","Lass {partner} entscheiden, ob du oral oder mit den Fingern anfängst – 90 Sekunden.",true,["oral","finger"]),
  K("DD3","dare","D","Zieh ein weiteres Kleidungsstück aus, bis du nur noch Unterwäsche trägst.",false,["kleidung","ausziehen"]),
  K("DD4","dare","D","Reibe dich 45 Sekunden an {partner}.",true,["reibung"]),
  K("DD5","dare","D","Küss {partner} intensiv, während du deine Hand zwischen {partner:sein+en} Beinen bewegst.",true,["kuessen","petting"]),
  K("DD6","dare","D","Lass dir die Augen verbinden. {partner} darf dich 90 Sekunden intim berühren.",true,["finger","petting"]),
  K("DD7","dare","D","Massiere {partner}s Innenschenkel und arbeite dich langsam höher – 60 Sekunden.",true,["massage","petting"]),
  K("DD8","dare","D","{partner} und {partner2} dürfen abwechselnd entscheiden, wo und wie du 20 Sekunden berührt wirst.",true,["beruehren","petting"],"untereinander"),
  K("DD9","dare","D","Setzt euch zu dritt eng zusammen und berührt euch gleichzeitig.",true,["petting"],"untereinander"),
  K("DD10","dare","D","Nimm {partner}s Hand und führe sie genau dorthin, wo du berührt werden willst – 40 Sekunden.",true,["beruehren","petting"]),
  K("DD11","dare","D","Gib {partner} 60 Sekunden Oralverkehr.",true,["oral"]),
  K("DD12","dare","D","Reibe dich so an {partner}, dass es für beide spürbar wird – 50 Sekunden.",true,["reibung"]),
  K("DD13","dare","D","Bring {partner} in Doggystyle und reibe dich 60 Sekunden fest an {partner:ihm}.",true,["reibung","stellungen"]),
  K("DD14","dare","D","Setz dich auf {partner} (Cowgirl) und bewege dich 70 Sekunden.",true,["reibung","stellungen"]),
  K("DD15","dare","D","Leg {partner} auf den Rücken, spreize die Beine und ficke 80 Sekunden.",true,["stellungen"]),
  K("DD16","dare","D","Nimm {partner} von hinten im Stehen und stoße 50 Sekunden fest zu.",true,["stellungen"]),
  K("DD17","dare","D","Bring {partner} in Spooning und ficke 90 Sekunden langsam und tief.",true,["stellungen"]),
  K("DD18","dare","D","Lass {partner} dich in die Stellung bringen, die {partner:er} am heißesten findet.",true,["stellungen"]),
  K("DD19","dare","D","Ficke {partner} in Missionary und schau {partner:ihm} die ganze Zeit in die Augen.",true,["stellungen","blickkontakt"]),
  K("DD20","dare","D","{partner} und {partner2} dürfen nacheinander entscheiden, in welcher Stellung du 40 Sekunden genommen wirst.",true,["stellungen"],"untereinander"),
  K("DD21","dare","D","Zu dritt: Eine Person liegt, die anderen beiden wechseln sich 30 Sekunden ab.",true,["stellungen"],"untereinander"),
  K("DD22","dare","D","Bring {partner} auf den Bauch und nimm {partner:ihn} von hinten 70 Sekunden.",true,["stellungen"]),
  K("DD23","dare","D","Setz dich mit dem Rücken zu {partner} (Reverse Cowgirl) und bewege dich 60 Sekunden.",true,["stellungen"]),
  K("DD24","dare","D","Nimm {partner} fest an den Hüften und stoße 80 Sekunden so tief und hart, wie es geht.",true,["stellungen"]),
  K("DD25","dare","D","Bring {partner} in Doggystyle und ficke 90 Sekunden hart und tief.",true,["stellungen"]),
  K("DD26","dare","D","Setz dich auf {partner} (Cowgirl) und reite 80 Sekunden so, wie du willst.",true,["stellungen"]),
  K("DD27","dare","D","Leg {partner} auf den Rücken, halte die Beine fest und ficke 70 Sekunden in Missionary.",true,["stellungen","dominanz"]),
  K("DD28","dare","D","Nimm {partner} von hinten im Stehen und stoße 60 Sekunden so fest, wie {partner:er} es aushält.",true,["stellungen"]),
  K("DD29","dare","D","Bring {partner} in Spooning und ficke 90 Sekunden langsam, aber sehr tief.",true,["stellungen"]),
  K("DD30","dare","D","Lass {partner} dich in Reverse Cowgirl setzen und dich 70 Sekunden benutzen.",true,["stellungen","dominanz"]),
  K("DD31","dare","D","Ficke {partner} in Doggystyle, während du {partner:sein+e} Haare festhältst – 80 Sekunden.",true,["stellungen","dominanz","hairpulling"]),
  K("DD32","dare","D","Setz dich auf {partner} und lass dich 60 Sekunden von unten ficken, ohne dich selbst zu bewegen.",true,["stellungen"]),
  K("DD33","dare","D","Bring {partner} auf den Bauch und nimm {partner:ihn} flach von hinten 70 Sekunden.",true,["stellungen"]),
  K("DD34","dare","D","Ficke {partner} in Missionary und flüstere die ganze Zeit dirty talk.",true,["stellungen","dirty_talk"]),
  K("DD35","dare","D","Lass {partner} entscheiden, in welcher Stellung du 90 Sekunden genommen wirst.",true,["stellungen"]),
  K("DD36","dare","D","Nimm {partner} fest an den Hüften und stoße 80 Sekunden so hart, dass es knallt.",true,["stellungen","rough"]),
  K("DD37","dare","D","Bring {partner} in Doggystyle und edge {partner:ihn} 60 Sekunden – kurz vor dem Höhepunkt aufhören.",true,["stellungen","edging"]),
  K("DD38","dare","D","Setz dich rittlings auf {partner} und reite so langsam, dass es quälend wird – 70 Sekunden.",true,["stellungen","edging"]),
  K("DD39","dare","D","{partner} und {partner2} dürfen nacheinander 40 Sekunden entscheiden, wie und in welcher Stellung du genommen wirst.",true,["stellungen"],"untereinander"),
  K("DD40","dare","D","Zu dritt: Eine Person wird von den anderen beiden abwechselnd 30 Sekunden gefickt.",true,["stellungen"],"untereinander"),
  K("DD41","dare","D","Ficke {partner} in Doggystyle und gib ab und zu einen Schlag auf den Po.",true,["stellungen","spanking"]),
  K("DD42","dare","D","Lass dich von {partner} in Cowgirl benutzen, während du die Hände auf dem Rücken hältst.",true,["stellungen","bondage"]),
  K("DD43","dare","D","Nimm {partner} von hinten und greif gleichzeitig nach vorne – 70 Sekunden.",true,["stellungen"]),
  K("DD44","dare","D","Bring {partner} in eine Stellung deiner Wahl und ficke 90 Sekunden, ohne zu sprechen.",true,["stellungen"]),
  K("DD45","dare","D","Setz dich auf {partner} und lass dich so tief nehmen, wie es geht – 60 Sekunden nicht bewegen.",true,["stellungen"]),
  K("DD46","dare","D","Ficke {partner} hart in Doggystyle und zieh dich kurz vor dem Höhepunkt raus.",true,["stellungen","edging"]),
  K("DD47","dare","D","Lass {partner} dich in Missionary nehmen, während du {partner:ihm} fest in die Augen schaust.",true,["stellungen","blickkontakt"]),
  K("DD48","dare","D","Nimm {partner} fest und ficke 80 Sekunden so, als gehörte {partner:er} dir.",true,["stellungen","dominanz","rough"]),
  K("DD49","dare","D","Lecke {partner} 70 Sekunden intensiv den Po.",true,["rimming","oral"]),
  K("DD50","dare","D","Versuch {partner} zum Squirten zu bringen.",true,["squirting","finger","oral"]),
  K("DD51","dare","D","Lass {partner} und {partner2} dich gleichzeitig berühren und küssen – 60 Sekunden.",true,["petting","kuessen"],"untereinander"),
  K("DD52","dare","D","Zieh {partner} komplett aus und betrachte {partner:ihn} 30 Sekunden, ohne zu berühren.",true,["ausziehen","teasing","kleidung"]),
  K("DD53","dare","D","Macht ein kurzes Video von euch beiden (nur für euch) – 20 Sekunden.",true,["porno","nudes"]),
  K("DD54","dare","D","Tease {partner} so lange, bis {partner:er} dich anbettelt, weiterzumachen.",true,["teasing","edging"]),
  K("DD55","dare","D","Bring {partner} in Doggystyle und ficke 80 Sekunden hart und tief.",true,["stellungen"]),
  K("DD56","dare","D","Setz dich auf {partner} (Cowgirl) und reite 70 Sekunden so, wie du willst.",true,["stellungen"]),
  K("DD57","dare","D","Leg {partner} auf den Rücken, halte die Beine fest und ficke 60 Sekunden.",true,["stellungen","dominanz"]),
  K("DD58","dare","D","Nimm {partner} von hinten im Stehen und stoße 50 Sekunden fest zu.",true,["stellungen"]),
  K("DD59","dare","D","Bring {partner} in Spooning und ficke 90 Sekunden langsam und tief.",true,["stellungen"]),
  K("DD60","dare","D","Lass {partner} dich in Reverse Cowgirl setzen und dich 60 Sekunden benutzen.",true,["stellungen","dominanz"]),
  K("DD61","dare","D","Ficke {partner} in Doggystyle, während du {partner:sein+e} Haare festhältst.",true,["stellungen","dominanz","hairpulling"]),
  K("DD62","dare","D","Lecke {partner} 60 Sekunden den Po und geh danach direkt zu Oral über.",true,["rimming","oral"]),
  K("DD63","dare","D","Versuch {partner} zum Squirten zu bringen – 90 Sekunden Zeit.",true,["squirting","finger","oral"]),
  K("DD64","dare","D","Zieh {partner} komplett aus und betrachte {partner:ihn} 40 Sekunden, bevor du weitermachst.",true,["ausziehen","teasing"]),
  K("DD65","dare","D","{partner} und {partner2} dürfen nacheinander 30 Sekunden entscheiden, in welcher Stellung du genommen wirst.",true,["stellungen"],"untereinander"),

  // ==================== E ====================
  K("TE1","truth","E","Was bringt dich am zuverlässigsten zum Orgasmus?",false,["intime_fragen","orgasmus"]),
  K("TE2","truth","E","Hast du schon mal jemanden nur mit Hand oder Mund zum Kommen gebracht?",false,["intime_fragen","orgasmus"]),
  K("TE3","truth","E","Welche Art von Orgasmus magst du am liebsten?",false,["intime_fragen","orgasmus"]),
  K("TE4","truth","E","Sag {partner}, was {partner:er} tun müsste, damit du jetzt kommst.",true,["intime_fragen","orgasmus"]),
  K("TE5","truth","E","Wie viele Orgasmen schaffst du ungefähr an einem guten Abend?",false,["intime_fragen","orgasmus"]),
  K("TE6","truth","E","Was war dein intensivster Orgasmus bisher?",false,["intime_fragen","orgasmus"]),
  K("TE7","truth","E","Könntest du dir vorstellen, vor den anderen zu kommen?",false,["intime_fragen","orgasmus","public"]),
  K("TE8","truth","E","Alle, die gerade kurz davor sind oder schon gekommen sind, heben die Hand.",false,["orgasmus"],"untereinander","alle"),
  K("TE9","truth","E","Wie viele Minuten brauchst du ungefähr, bis du kommst, wenn jemand richtig gut ist?",false,["intime_fragen","orgasmus"]),
  K("TE10","truth","E","Hast du schon mal jemanden so lange gefickt oder geleckt, bis mehrmals hintereinander gekommen wurde?",false,["intime_fragen","orgasmus"]),
  K("TE11","truth","E","Was ist der schnellste Weg, dich zum Orgasmus zu bringen?",false,["intime_fragen","orgasmus"]),
  K("TE12","truth","E","Sag {partner} jetzt genau, was {partner:er} tun muss, damit du in den nächsten 3 Minuten kommst.",true,["intime_fragen","orgasmus"]),
  K("TE13","truth","E","Kannst du kommen, während jemand zuschaut?",false,["intime_fragen","orgasmus","public"]),
  K("TE14","truth","E","Was war der heftigste Orgasmus, den du je hattest?",false,["intime_fragen","orgasmus"]),
  K("TE15","truth","E","Wie viele Orgasmen schaffst du maximal hintereinander?",false,["intime_fragen","orgasmus"]),
  K("TE16","truth","E","Alle, die in den letzten 10 Minuten gekommen sind oder kurz davor waren, heben die Hand.",false,["orgasmus"],"untereinander","alle"),
  K("TE17","truth","E","Kannst du auf Kommando kommen?",false,["orgasmus","intime_fragen"]),
  K("TE18","truth","E","Hast du schon mal einen ruined orgasm gehabt?",false,["ruined","intime_fragen"]),
  K("TE19","truth","E","Was ist der dreckigste Weg, auf den du je gekommen bist?",false,["intime_fragen","orgasmus"]),
  K("TE20","truth","E","Würdest du vor den anderen kommen, wenn {partner} dich dazu bringt?",true,["orgasmus","intime_fragen","public"]),
  K("TE21","truth","E","Wie viele Orgasmen schaffst du hintereinander, bevor es zu viel wird?",false,["intime_fragen","orgasmus"]),
  K("TE22","truth","E","Sag {partner} den exakten Weg, wie {partner:er} dich in unter 2 Minuten zum Kommen bringt.",true,["intime_fragen","orgasmus"]),
  K("TE23","truth","E","Hast du schon mal beim Rimming einen Orgasmus gehabt?",false,["rimming","orgasmus","intime_fragen"]),
  K("TE24","truth","E","Könntest du dir vorstellen, vor der Gruppe zu squirten?",true,["squirting","public","intime_fragen"]),

  // E Dares
  K("DE1","dare","E","Bring {partner} mit Hand oder Mund so weit, dass {partner:er} kurz vor dem Orgasmus ist – dann stoppe.",true,["finger","oral","orgasmus","edging"]),
  K("DE2","dare","E","Lass {partner} dich so stimulieren, dass du dem Orgasmus so nah wie möglich kommst – 2 Minuten.",true,["orgasmus"]),
  K("DE3","dare","E","Stimuliere {partner} so lange, bis {partner:er} kommt.",true,["orgasmus","oral","finger"]),
  K("DE4","dare","E","Reibe dich so an {partner}, dass einer von euch dem Höhepunkt nahe kommt.",true,["reibung","orgasmus"]),
  K("DE5","dare","E","Gib {partner} intensiven Oralverkehr und konzentriere dich darauf, {partner:ihn} zum Kommen zu bringen.",true,["oral","orgasmus"]),
  K("DE6","dare","E","Lass dir die Augen verbinden. {partner} bringt dich so nah wie möglich an den Orgasmus.",true,["orgasmus"]),
  K("DE7","dare","E","Benutze Hand und Mund gleichzeitig bei {partner} – 90 Sekunden.",true,["oral","finger"]),
  K("DE8","dare","E","{partner} und {partner2} dürfen abwechselnd 30 Sekunden versuchen, dich dem Orgasmus näherzubringen.",true,["orgasmus"],"untereinander"),
  K("DE9","dare","E","Setzt euch zu dritt zusammen und stimuliert euch so, dass mindestens einer dem Höhepunkt nahe kommt.",true,["orgasmus"],"untereinander"),
  K("DE10","dare","E","Bring dich selbst 60 Sekunden dem Orgasmus so nah wie möglich, während {partner} zuschaut.",true,["orgasmus","masturbation"]),
  K("DE11","dare","E","Konzentriere dich 2 Minuten nur darauf, {partner} zum Orgasmus zu bringen.",true,["orgasmus"]),
  K("DE12","dare","E","Lass {partner} entscheiden, wie du zum Orgasmus gebracht wirst – und setze es 90 Sekunden um.",true,["orgasmus"]),
  K("DE13","dare","E","Bring {partner} mit Mund und Hand so weit, dass {partner:er} in den nächsten 90 Sekunden kommt. Kein Aufhören vorher.",true,["oral","finger","orgasmus"]),
  K("DE14","dare","E","Lass {partner} dich so ficken, dass du kommst. Du darfst nichts sagen außer „weiter“ oder „härter“.",true,["orgasmus"]),
  K("DE15","dare","E","Ficke {partner} in der Stellung {partner:sein+er} Wahl, bis {partner:er} kommt. Danach sofort weiter, bis du auch kommst.",true,["stellungen","orgasmus"]),
  K("DE16","dare","E","Masturbiere {partner} mit Hand und Mund gleichzeitig, bis {partner:er} kommt – und leck alles weg.",true,["oral","masturbation","orgasmus"]),
  K("DE17","dare","E","Bring dich selbst zum Orgasmus, während {partner} dich festhält und dir ins Ohr sagt, wie du aussehen sollst.",true,["masturbation","orgasmus"]),
  K("DE18","dare","E","Lass dir die Augen verbinden. {partner} bringt dich zum Orgasmus, ohne dass du weißt, womit.",true,["orgasmus","bondage"]),
  K("DE19","dare","E","Ficke {partner} so hart und tief, wie {partner:er} es aushält, bis {partner:er} kommt. Zähl laut mit.",true,["orgasmus"]),
  K("DE20","dare","E","{partner} und {partner2} wechseln sich ab: Jeder hat 60 Sekunden Zeit. Der, bei dem du kommst, gewinnt.",true,["orgasmus"],"untereinander"),
  K("DE21","dare","E","Zu dritt: Eine Person wird von den anderen beiden so lange stimuliert, bis sie kommt.",true,["orgasmus"],"untereinander"),
  K("DE22","dare","E","Bring {partner} zum Orgasmus – nur mit dem Mund. Keine Hände.",true,["oral","orgasmus"]),
  K("DE23","dare","E","Lass {partner} dich von hinten nehmen und gleichzeitig deinen Kitzler bzw. Schwanz stimulieren, bis du kommst.",true,["stellungen","orgasmus"]),
  K("DE24","dare","E","Du hast 2 Minuten. Bring {partner} zum Orgasmus. Schaffst du es nicht, musst du selbst vor allen kommen.",true,["orgasmus","masturbation","public"]),
  K("DE25","dare","E","Bring {partner} zum Orgasmus – nur mit dem Mund.",true,["oral","orgasmus"]),
  K("DE26","dare","E","Lass {partner} dich so ficken, dass du kommst. Du darfst nur stöhnen.",true,["orgasmus"]),
  K("DE27","dare","E","Ficke {partner} so lange und hart, bis {partner:er} kommt. Danach sofort weiter, bis du auch kommst.",true,["orgasmus"]),
  K("DE28","dare","E","Bring {partner} kurz vor den Orgasmus und hör dann auf – ruined orgasm.",true,["ruined","edging"]),
  K("DE29","dare","E","Masturbiere {partner} mit Mund und Hand gleichzeitig, bis {partner:er} kommt – und leck alles weg.",true,["oral","masturbation","orgasmus"]),
  K("DE30","dare","E","Lass dir die Augen verbinden. {partner} bringt dich zum Orgasmus, wie {partner:er} will.",true,["orgasmus","bondage"]),
  K("DE31","dare","E","Ficke {partner} in Doggystyle, bis {partner:er} kommt. Zähl laut mit, wie oft {partner:er} zuckt.",true,["stellungen","orgasmus"]),
  K("DE32","dare","E","Bring dich selbst zum Orgasmus, während {partner} dich festhält und dir sagt, wann du kommen darfst.",true,["masturbation","dominanz","orgasmus"]),
  K("DE33","dare","E","{partner} und {partner2} haben je 60 Sekunden Zeit, dich zum Orgasmus zu bringen. Wer es schafft, gewinnt.",true,["orgasmus"],"untereinander"),
  K("DE34","dare","E","Zu dritt: Eine Person wird von den anderen beiden so lange bearbeitet, bis sie kommt.",true,["orgasmus"],"untereinander"),
  K("DE35","dare","E","Bring {partner} zum Orgasmus, indem du nur deinen Mund und deine Stimme benutzt.",true,["oral","dirty_talk","orgasmus"]),
  K("DE36","dare","E","Lass {partner} dich von hinten nehmen und gleichzeitig deinen Kitzler bzw. Schwanz bearbeiten, bis du kommst.",true,["stellungen","orgasmus"]),
  K("DE37","dare","E","Du hast 90 Sekunden. Bring {partner} zum Orgasmus. Schaffst du es nicht, musst du selbst vor allen kommen.",true,["orgasmus","masturbation","public"]),
  K("DE38","dare","E","Ficke {partner} hart, bis {partner:er} kommt – dann bleib einfach stecken und bewege dich nicht mehr.",true,["orgasmus"]),
  K("DE39","dare","E","Bring {partner} so nah an den Orgasmus, dass {partner:er} bettelt. Dann entscheidest du, ob {partner:er} kommen darf.",true,["edging","dominanz"]),
  K("DE40","dare","E","Lass dich von {partner} zum Orgasmus bringen, während du die Hände auf dem Rücken hältst.",true,["bondage","orgasmus"]),
  K("DE41","dare","E","Masturbiere {partner} so lange, bis {partner:er} kommt – und zwing {partner:ihn}, dir dabei in die Augen zu schauen.",true,["masturbation","orgasmus","blickkontakt"]),
  K("DE42","dare","E","Ficke {partner} in der Stellung {partner:sein+er} Wahl, bis beide gekommen sind.",true,["stellungen","orgasmus"]),
  K("DE43","dare","E","Bring {partner} zum Orgasmus und mach direkt danach weiter, bis ein zweiter kommt.",true,["orgasmus"]),
  K("DE44","dare","E","Lass {partner} dich edgen, bis du nicht mehr klar denken kannst – dann darfst du kommen.",true,["edging","orgasmus"]),
  K("DE45","dare","E","Zu dritt: Jeder muss mindestens einmal kommen, bevor die Runde vorbei ist.",true,["orgasmus"],"untereinander"),
  K("DE46","dare","E","Bring {partner} zum Orgasmus, während du {partner:ihm} die ganze Zeit sagst, was für eine Schlampe / was für ein Fickstück {partner:er} ist.",true,["dirty_talk","degradation","orgasmus"]),
  K("DE47","dare","E","Ficke {partner} so, dass {partner:er} kommt – und bleib danach einfach tief drin.",true,["orgasmus"]),
  K("DE48","dare","E","Du entscheidest: Entweder bringst du {partner} in unter 2 Minuten zum Orgasmus, oder du musst selbst vor allen masturbieren, bis du kommst.",true,["orgasmus","masturbation","public"]),
  K("DE49","dare","E","Bring {partner} durch Rimming so nah wie möglich an den Orgasmus.",true,["rimming","oral","orgasmus"]),
  K("DE50","dare","E","Versuch {partner} zum Squirten zu bringen – mit allem, was erlaubt ist.",true,["squirting","orgasmus"]),
  K("DE51","dare","E","Lass dich von {partner} und {partner2} gleichzeitig so lange bearbeiten, bis du kommst.",true,["orgasmus"],"untereinander"),
  K("DE52","dare","E","Mach ein Video davon, wie du kommst (nur für die Runde), oder beschreibe es extrem detailliert.",true,["porno","orgasmus","public"]),
];

// ============================================================
// ROLLEN
// ============================================================

const ROLLEN = {
  // C
  "DC16": { spieler: { tags: ["oral_a"] }, partner: { tags: ["oral_p"] } },
  "DC17": { spieler: { tags: ["spanking_a"] }, partner: { tags: ["spanking_p"] } },
  "DC20": { spieler: { tags: ["oral_a"] }, partner: { tags: ["oral_p"] } },
  "DC21": { spieler: { tags: ["spanking_p"] }, partner: { tags: ["spanking_a"] } },
  "DC25": { spieler: { tags: ["oral_a"] }, partner: { tags: ["oral_p"] } },
  "DC26": { spieler: { tags: ["spanking_a"] }, partner: { tags: ["spanking_p"] } },
  "DC27": { spieler: { tags: ["masturbation", "finger_a"] }, partner: { tags: ["finger_p"] } },
  "DC28": { spieler: { tags: ["oral_a"] }, partner: { tags: ["oral_p"] } },
  "DC29": { spieler: { tags: ["spanking_a"] }, partner: { tags: ["spanking_p"] } },
  "DC30": { spieler: { tags: ["masturbation", "finger_a", "dirty_talk"] }, partner: { tags: ["finger_p"] } },
  "DC31": { spieler: { tags: ["oral_p", "bondage_p"] }, partner: { tags: ["oral_a", "bondage_a"] } },
  "DC32": { spieler: { tags: ["oral_p"] }, partner: { tags: ["oral_a"] } },
  "DC33": { spieler: { tags: ["oral_p", "dominanz_a"] }, partner: { tags: ["oral_a", "dominanz_p"] } },
  "DC34": { spieler: { tags: ["spanking_a", "oral_a"] }, partner: { tags: ["spanking_p", "oral_p"] } },
  "DC37": { spieler: { tags: ["oral_a", "edging"] }, partner: { tags: ["oral_p"] } },
  "DC39": { spieler: { tags: ["oral_p"] }, partner: { tags: ["oral_a"] } },
  "DC40": { spieler: { tags: ["spanking_a"] }, partner: { tags: ["spanking_p"] } },
  "DC41": { spieler: { tags: ["masturbation", "finger_a", "edging"] }, partner: { tags: ["finger_p"] } },
  "DC43": { spieler: { tags: ["oral_p"] }, partner: { tags: ["oral_a"] } },
  "DC44": { spieler: { tags: ["spanking_a", "oral_a"] }, partner: { tags: ["spanking_p", "oral_p"] } },
  "DC45": { spieler: { tags: ["oral_a", "masturbation"] }, partner: { tags: ["oral_p"] } },
  "DC46": { spieler: { tags: ["oral_p", "dominanz_a"] }, partner: { tags: ["oral_a", "dominanz_p"] } },
  "DC47": { spieler: { tags: ["spanking_a", "oral_a"] }, partner: { tags: ["spanking_p", "oral_p"] } },
  "DC49": { spieler: { tags: ["oral_p", "bondage_p"] }, partner: { tags: ["oral_a", "bondage_a"] } },
  "DC55": { spieler: { tags: ["rimming", "oral_a"] }, partner: { tags: ["oral_p"] } },
  "DC56": { spieler: { tags: ["teasing", "edging", "oral_a", "finger_a"] }, partner: { tags: ["oral_p", "finger_p"] } },
  "DC59": { spieler: { tags: ["oral_a"] }, partner: { tags: ["oral_p"] } },
  "DC60": { spieler: { tags: ["spanking_a"] }, partner: { tags: ["spanking_p"] } },
  "DC61": { spieler: { tags: ["masturbation", "finger_a", "edging"] }, partner: { tags: ["finger_p"] } },
  "DC62": { spieler: { tags: ["oral_p", "bondage_p"] }, partner: { tags: ["oral_a", "bondage_a"] } },
  "DC63": { spieler: { tags: ["oral_p"] }, partner: { tags: ["oral_a"] } },
  "DC64": { spieler: { tags: ["oral_p", "dominanz_a"] }, partner: { tags: ["oral_a", "dominanz_p"] } },
  "DC65": { spieler: { tags: ["rimming", "oral_a"] }, partner: { tags: ["oral_p"] } },
  "DC67": { spieler: { tags: ["teasing", "edging", "oral_a", "finger_a"] }, partner: { tags: ["oral_p", "finger_p"] } },

  // D
  "DD19": { spieler: { tags: ["stellungen"] }, partner: { tags: ["stellungen"] } },
  "DD20": { spieler: { tags: ["stellungen"] }, partner: { tags: ["stellungen"] }, partner2: { tags: ["stellungen"] } },
  "DD21": { spieler: { tags: ["stellungen"] }, partner: { tags: ["stellungen"] }, partner2: { tags: ["stellungen"] } },
  "DD25": { spieler: { tags: ["dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DD26": { spieler: { tags: ["dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DD27": { spieler: { tags: ["dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DD28": { spieler: { tags: ["dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DD30": { spieler: { tags: ["dominanz_p"] }, partner: { tags: ["dominanz_a"] } },
  "DD31": { spieler: { tags: ["dominanz_a", "hairpulling"] }, partner: { tags: ["dominanz_p"] } },
  "DD32": { spieler: { tags: ["dominanz_p"] }, partner: { tags: ["dominanz_a"] } },
  "DD33": { spieler: { tags: ["dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DD35": { spieler: { tags: ["stellungen"] }, partner: { tags: ["stellungen"] } },
  "DD36": { spieler: { tags: ["dominanz_a", "rough"] }, partner: { tags: ["dominanz_p"] } },
  "DD39": { spieler: { tags: ["stellungen"] }, partner: { tags: ["stellungen"] }, partner2: { tags: ["stellungen"] } },
  "DD40": { spieler: { tags: ["stellungen"] }, partner: { tags: ["stellungen"] }, partner2: { tags: ["stellungen"] } },
  "DD41": { spieler: { tags: ["dominanz_a", "spanking_a"] }, partner: { tags: ["dominanz_p", "spanking_p"] } },
  "DD42": { spieler: { tags: ["bondage_p", "dominanz_p"] }, partner: { tags: ["dominanz_a"] } },
  "DD48": { spieler: { tags: ["dominanz_a", "rough"] }, partner: { tags: ["dominanz_p"] } },
  "DD49": { spieler: { tags: ["rimming", "oral_a"] }, partner: { tags: ["oral_p"] } },
  "DD50": { spieler: { tags: ["squirting", "finger_a", "oral_a"] }, partner: { tags: ["squirting"] } },
  "DD55": { spieler: { tags: ["dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DD56": { spieler: { tags: ["dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DD57": { spieler: { tags: ["dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DD61": { spieler: { tags: ["dominanz_a", "hairpulling"] }, partner: { tags: ["dominanz_p"] } },

  // E
  "DE25": { spieler: { tags: ["oral_a"] }, partner: { tags: ["oral_p", "orgasmus"] } },
  "DE28": { spieler: { tags: ["edging", "ruined", "dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DE29": { spieler: { tags: ["oral_a", "finger_a"] }, partner: { tags: ["oral_p", "finger_p", "orgasmus"] } },
  "DE30": { spieler: { tags: ["bondage_p", "dominanz_p"] }, partner: { tags: ["bondage_a", "dominanz_a"] } },
  "DE32": { spieler: { tags: ["masturbation", "dominanz_p"] }, partner: { tags: ["dominanz_a"] } },
  "DE35": { spieler: { tags: ["oral_a", "dirty_talk"] }, partner: { tags: ["oral_p", "orgasmus"] } },
  "DE39": { spieler: { tags: ["edging", "dominanz_a"] }, partner: { tags: ["dominanz_p"] } },
  "DE40": { spieler: { tags: ["bondage_p", "dominanz_p"] }, partner: { tags: ["dominanz_a"] } },
  "DE41": { spieler: { tags: ["finger_a", "masturbation", "dominanz_a"] }, partner: { tags: ["finger_p", "orgasmus"] } },
  "DE46": { spieler: { tags: ["dirty_talk", "degradation", "dominanz_a"] }, partner: { tags: ["dominanz_p", "orgasmus"] } },
  "DE49": { spieler: { tags: ["rimming", "oral_a"] }, partner: { tags: ["oral_p", "orgasmus"] } },
  "DE50": { spieler: { tags: ["squirting"] }, partner: { tags: ["squirting"] } },
};

// ============================================================
// NACHTRÄGE
// ============================================================

const rollenPlus = (ids, rollen) => ids.forEach(id => {
  const r = ROLLEN[id] = ROLLEN[id] || {};
  for (const [wer, tags] of Object.entries(rollen))
    r[wer] = { ...r[wer], tags: [...new Set([...(r[wer]?.tags || []), ...tags])] };
});

const kartePlus = (ids, felder) => ids.forEach(id => {
  const k = KARTEN.find(k => k.id === id); if (!k) return;
  if (felder.tags) k.tags = [...new Set([...k.tags, ...felder.tags])];
  if (felder.beteiligte) k.beteiligte = felder.beteiligte;
});

// Penetration
rollenPlus(["DD15","DD16","DD17","DD22","DD24","DD25","DD27","DD28","DD29","DD31","DD33","DD34",
  "DD36","DD37","DD41","DD43","DD44","DD46","DD48","DD55","DD56","DD57","DD58","DD59","DD61",
  "DE15","DE19","DE27","DE31","DE38","DE42","DE47"],
  { spieler: ["vaginal_a"], partner: ["vaginal_p"] });

rollenPlus(["DD23","DD26","DD30","DD32","DD38","DD42","DD45","DD47","DD60","DE23","DE26","DE36"],
  { spieler: ["vaginal_p"], partner: ["vaginal_a"] });

kartePlus(["TD1","DD19","DD20","DD21","DD35","DD39","DD40","DD65"], { tags: ["vaginal"] });

// Weitere Rollen
rollenPlus(["TD6","DD11","DE5","DE16","DE22"], { spieler: ["oral_a"], partner: ["oral_p"] });
rollenPlus(["TC15"], { spieler: ["oral_p"], partner: ["oral_a"] });
rollenPlus(["DD1"], { spieler: ["finger_a"], partner: ["finger_p"] });
rollenPlus(["DC19","DC36","DC42","DD6"], { spieler: ["finger_p"], partner: ["finger_a"] });
rollenPlus(["DD2","DE1","DE3","DE7","DE13"], { spieler: ["oral_a","finger_a"], partner: ["oral_p","finger_p"] });
rollenPlus(["TC24"], { spieler: ["spanking_p"], partner: ["spanking_a"] });
rollenPlus(["DE18"], { spieler: ["bondage_p"], partner: ["bondage_a"] });
rollenPlus(["DC38","DC68"], { spieler: ["oral_p"], partner: ["oral_a"], partner2: ["oral_a"] });
rollenPlus(["DC23"], { spieler: ["spanking_p","oral_p"], partner: ["spanking_a","oral_a"], partner2: ["spanking_a","oral_a"] });
rollenPlus(["DC50"], { alle: ["oral_a","oral_p"] });

// Gruppenkarten
kartePlus(["DC12","DC24","DC50","DD9","DD21","DD40","DE9","DE21","DE34","DE45","DD51","DE51","DC68","DD65"], { beteiligte: 3 });