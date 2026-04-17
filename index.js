import { useState, useEffect, useMemo, useCallback } from "react";

const topicsData = {
  "1–10 (info)": [
    {
      id: 5,
      title: "Akciová spoločnosť",
      summary: `A.s. = kapitálová spoločnosť, základné imanie rozdelené na akcie. Min. imanie: 25 000 €.\n\nAkcionári neručia osobne – riskujú len stratu akcií.\n\nTypy akcií: Kmeňové (hlas + dividenda) / Prioritné (prednostná dividenda, bez hlasu).\n\nOrgány: Valné zhromaždenie (najvyšší) → Predstavenstvo (výkonný) → Dozorná rada (kontrolný).\n\nVznik: zakladateľská zmluva/listina + zápis do obchodného registra.`
    },
    {
      id: 3,
      title: "Členenie investícií v ekonomike",
      summary: `Investícia = obetovanie súčasných zdrojov pre budúci úžitok.\n\nPodľa predmetu: Hmotné (budovy, stroje) / Nehmotné (patenty, softvér) / Finančné (akcie, dlhopisy).\nPodľa zdroja: Verejné / Súkromné / Zahraničné.\nPodľa času: Krátkodobé (<1 rok) / Dlhodobé (>1 rok).\n\nVplyv na ekonomiku: rast HDP, zamestnanosť, inovácie, produktivita.`
    },
    {
      id: 4,
      title: "Členenie majetku podniku",
      summary: `Majetok = súhrn vecí, práv a hodnôt podniku.\n\nDlhodobý majetok (>1 rok):\n• Hmotný: budovy, stroje, dopravné prostriedky\n• Nehmotný: softvér, patenty, licencie\n• Finančný: cenné papiere, podiely\n\nKrátkodobý (obežný) majetok (<1 rok):\n• Zásoby, pohľadávky, peňažné prostriedky\n\nVýznam: lepšie riadenie, finančná stabilita, správne odpisovanie.`
    },
    {
      id: 8,
      title: "Fázy životného cyklu podniku",
      summary: `1. Založenie – vysoké riziko, nízky zisk, hľadanie zákazníkov.\n2. Rast (expanzia) – rastú tržby, investície, zamestnanci.\n3. Stabilizácia (zrelosť) – pevné postavenie, stabilné zisky, spomalenie rastu.\n4. Úpadok (pokles) – klesá dopyt, zisky, zastaranie produktov.\n5. Zánik alebo obnova – likvidácia/konkurz ALEBO inovácia a nový rast.\n\nKaždá fáza vyžaduje iný štýl riadenia a financovania.`
    },
    {
      id: 6,
      title: "Charakteristika s.r.o.",
      summary: `S.r.o. = najrozšírenejšia forma podnikania na SK. Min. imanie: 5 000 €, min. vklad: 750 €. Max. 50 spoločníkov.\n\nSpoločníci ručia len do výšky nesplatených vkladov.\n\nOrgány: Valné zhromaždenie (najvyšší) → Konateľ (štatutárny).\n\nVznik: spoločenská zmluva/zakladateľská listina + zápis do OR.\n\nVýhody: obmedzené ručenie, nízke imanie.\nNevýhody: podvojné účtovníctvo, vyššie náklady na vedenie.`
    },
    {
      id: 7,
      title: "Charakteristika výrobného podniku",
      summary: `Výrobný podnik transformuje vstupy (suroviny, práca, kapitál) na výstupy (výrobky).\n\nFunkcie: Vstupná (nákup) → Výrobná (výroba) → Výstupná (predaj).\n\nTypy: podľa druhu výroby (kusová, sériová, hromadná), podľa odvetvia.\n\nCiele: zisk, kvalita, efektívnosť, spokojnosť zákazníkov.\n\nVýznam: tvorba pridanej hodnoty, zamestnanosť, hospodársky rast.`
    },
    {
      id: 9,
      title: "Pojem živnosť",
      summary: `Živnosť = sústavná činnosť vykonávaná samostatne, vo vlastnom mene, na vlastnú zodpovednosť, za účelom zisku.\n\nDruhy: Voľné (bez odbornosti) / Remeselné (výučný list, prax) / Viazané (špeciálna kvalifikácia).\n\nPodmienky: 18 rokov, právna spôsobilosť, bezúhonnosť.\n\nVýhody: jednoduché založenie, celý zisk podnikateľovi.\nNevýhody: ručenie celým majetkom, vysoká záťaž.`
    },
    {
      id: 10,
      title: "Vlastnícke právo a jeho ochrana",
      summary: `Vlastnícke právo = právo vec DRŽAŤ, UŽÍVAŤ a DISPONOVAŤ s ňou v medziach zákona.\n\nObsah: právo držby / právo užívať a požívať / dispozičné právo.\n\nOmedzenia: susedské vzťahy, verejný záujem, životné prostredie.\n\nOchrana cez 2 žaloby:\n• Žaloba na vydanie veci (3 roky hnuteľná / 10 rokov nehnuteľnosť)\n• Zapieracia žaloba (narušenie iným spôsobom)`
    },
    {
      id: 1,
      title: "Základné pojmy v ekonomike",
      summary: `Ekonomika = veda o uspokojovaní potrieb prostredníctvom výroby, rozdeľovania, výmeny a spotreby.\n\nPoteby: hmotné (jedlo, bývanie) vs nehmotné (vzdelanie). Statky: voľné vs ekonomické, hmotné vs nehmotné.\n\nTrh = miesto stretnutia dopytu a ponuky → výsledkom je cena.\n\nPeniaze plnia funkcie: prostriedok výmeny, zúčtovacia jednotka, uchovávateľ hodnoty, platobný prostriedok.`
    },
    {
      id: 2,
      title: "Zmiešaná ekonomika",
      summary: `Kombinuje trhový mechanizmus + štátne zásahy.\n\nTrh: tvorí ceny, rozdeľuje zdroje, motivuje k efektívnosti.\nŠtát: zákony, dane, sociálna politika, verejné statky (školstvo, zdravotníctvo).\n\nVýhody: efektívnosť + sociálna ochrana.\nNevýhody: vyššie dane, byrokracia, riziko neefektívnych zásahov.\n\nNajrozšírenejší systém dnes.`
    }
  ],
  "11–25 (test)": [
    {
      id: 13,
      title: "Dovolenka na zotavenie",
      summary: `Dovolenka = zákonom garantované platené voľno na regeneráciu.\n\nZákladná výmera: min. 4 týždne/rok.\nPri 33+ rokoch alebo starostlivosti o dieťa: min. 5 týždňov.\nPedagogickí pracovníci: až 8 týždňov.\n\nDruhy: za kalendárny rok / pomerná časť / za odpracované dni.\n\nČerpanie určuje zamestnávateľ (min. 14 dní vopred). Aspoň 2 týždne vcelku.\n\nPočas dovolenky: náhrada mzdy z priemerného zárobku.`
    },
    {
      id: 21,
      title: "Elektronické peniaze a el. platobný styk",
      summary: `E-peniaze = peňažná hodnota uchovávaná elektronicky (záväzok vydavateľa).\nPríklady: Paysafecard, PayPal, Google Pay, Apple Pay, Revolut.\n\nFormy el. platobného styku:\n• Internet banking / Mobil banking\n• Platobné karty (debetné, kreditné)\n• Bezkontaktné platby (NFC)\n• Trvalé príkazy a inkaso\n• QR kódy, platobné brány\n\n⚠️ Kryptomena sa NEPOVAŽUJE za e-peniaze (v zmysle zákona).`
    },
    {
      id: 18,
      title: "Finančné plánovanie",
      summary: `Fin. plánovanie = proces riadenia financií (príjmy, výdavky, úspory, investície).\n\nKroky:\n1. Analýza príjmov a výdavkov\n2. Stanovenie cieľov\n3. Tvorba rozpočtu\n4. Tvorba úspor a rezervy\n5. Rozhodovanie o investíciách\n6. Kontrola a úprava plánu\n\nCiele:\n• Krátkodobé: elektronika, dovolenka\n• Strednodobé: auto, rekonštrukcia\n• Dlhodobé: bývanie, dôchodok`
    },
    {
      id: 20,
      title: "Funkcie bánk",
      summary: `Banka = sprostredkovateľ peňazí medzi prebytkovými a deficitnými subjektmi.\n\n1. Depozitná – prijímanie vkladov (bežné, sporiace, termínované účty)\n2. Úverová – poskytovanie úverov (hypotéky, spotrebné, podnikateľské)\n3. Platobná – prevody, platobné karty, internet banking\n4. Investičná/sprostredkovateľská – prístup k fondom, dlhopisom, akciám\n5. Poradenská – výber úverov, investičných produktov`
    },
    {
      id: 24,
      title: "Interné a externé zdroje financovania",
      summary: `Interné (z vnútra podniku):\n• Zisk (reinvestovaný po zdanení)\n• Odpisy (nepeňažné náklady z dlh. majetku)\n• Uvoľnenie viazaného kapitálu (predaj majetku, zníženie zásob)\nVýhody: nezávislosť, bez úrokov. Nevýhody: obmedzený objem.\n\nExterné (zvonku):\n• Vlastné: vklad spoločníkov, emisia akcií\n• Cudzie: bankové úvery, leasing, dotácie, dlhopisy\nVýhody: rýchly rast. Nevýhody: závislosť, splátky, zadlženie.`
    },
    {
      id: 22,
      title: "Krátkodobé úvery",
      summary: `1. Kontokorentný – prečerpanie bežného účtu do úverového limitu.\n2. Spotrebný – na nákup tovarov a služieb (krátkodobý aj strednodobý).\n3. Splátkový – obchodník sprostredkuje, zakúpený tovar = záruka.\n4. Revolvingový (kreditná karta) – bezúročné obdobie 40–60 dní.\n5. Lombardný – krátkodobý úver so záložným právom na hnuteľný majetok (cenné papiere, tovar, drahé kovy, autorské práva) – do 60–90% hodnoty zálohy.`
    },
    {
      id: 25,
      title: "Náklady, výnosy, hospodársky výsledok",
      summary: `Náklady = peňažné vyjadrenie spotreby výrobných faktorov podniku.\nDelenie: fixné (nemenné) vs variabilné (menia sa s výrobou).\n\nVýnosy = peňažné výsledky činnosti podniku (tržby, úroky, iné).\n\nHospodársky výsledok = Výnosy − Náklady\n• HV > 0 → ZISK\n• HV < 0 → STRATA\n• HV = 0 → Nulový výsledok\n\nZisk je hlavným cieľom podnikania a zdrojom samofinancovania.`
    },
    {
      id: 15,
      title: "Podstata a formy mzdy",
      summary: `Mzda = peňažná odmena za prácu (cena práce). Plat = v štátnych org. (školstvo...).\n\nFunkcie: motivačná / stimulačná / sociálna.\n\nFormy:\n• Časová – podľa odpracovaného času (napr. €/hod)\n• Úkolová – podľa množstva vykonanej práce\n• Podielová – podľa výsledku (napr. provízie)\n• Naturálna – výrobky/služby (so súhlasom)\n• V cudzej mene – pri vyslanie do zahraničia\n\nZložky mzdy: základná + príplatky + odmeny/prémie.`
    },
    {
      id: 19,
      title: "Pohyb peňazí v podniku",
      summary: `Pohyb peňazí = tok peňažných prostriedkov (príjmy + výdavky).\n\nPríjmy: tržby, inkaso pohľadávok, úvery, dotácie, vklady vlastníkov.\nVýdavky: faktúry, mzdy, dane, splátky úverov, nákup majetku.\n\nNástroje riadenia: pokladňa, bankový účet, cash flow, fin. plán.\n\nDôležité: aj ziskový podnik môže zlyhať bez likvidity!`
    },
    {
      id: 14,
      title: "Poisťovníctvo a poistenie",
      summary: `Poisťovníctvo = odvetvie fin. trhu, ochrana pred fin. následkami nepredvídaných udalostí.\n\nPoistenie = zmluvný vzťah: poistný platí poistné → poisťovňa vypláca pri poistnej udalosti.\n\nDelenie:\n• Povinné (PZP motorových vozidiel) vs Dobrovoľné\n• Životné (život, zdravie, sporenie) vs Neživotné (majetok, úraz, cestovné)\n\nVýznam: znižuje riziko, stabilita pre firmy aj štát.`
    },
    {
      id: 17,
      title: "Spotreba a úspory",
      summary: `Spotreba = využívanie statkov a služieb na uspokojenie potrieb.\nOvplyvňuje ju: výška príjmu, ceny, životný štýl, reklama, očakávania.\n\nÚspory = časť príjmu NEspotrébovaná = príjem – spotreba.\nDôvody: budúce istoty, nečakané výdavky, investície, dôchodok.\nFormy: hotovosť, bankové vklady, fondy/akcie.\n\nVzťah: vyššia spotreba = nižšie úspory (a naopak).\nVýznam úspor: zdroj investícií, stabilný rast.`
    },
    {
      id: 23,
      title: "Strednodobé a dlhodobé úvery",
      summary: `Strednodobé (1–5 rokov): nákup strojov, rekonštrukcia, dopravné prostriedky.\nPríklady: investičný úver, finančný leasing.\n\nDlhodobé (>5 rokov, aj 10–30 r.): výstavba/kúpa nehnuteľnosti, veľké investície.\nPríklady: hypotekárny, stavebný, dlhodobý investičný úver.\n\nZabezpečenie: záložné právo, ručiteľ, banková záruka.\n\nNevýhody: vysoké úroky, riziko zadlženosti.`
    },
    {
      id: 11,
      title: "Vznik, priebeh a skončenie pracovného pomeru",
      summary: `Pracovný pomer vzniká dňom nástupu do práce uvedeným v písomnej pracovnej zmluve.\n\nPovinné náležitosti zmluvy: druh práce, miesto výkonu, deň nástupu, mzda.\n\nSkončenie PP:\n• Dohodou\n• Výpoveďou (s výpovednou dobou)\n• Okamžitým skončením (hrubé porušenie)\n• Uplynutím doby (doba určitá)\n• V skúšobnej dobe (bez dôvodu)\n\nOchrana: zákaz výpovede v ochrannej dobe (PN, materská), nárok na odstupné.`
    },
    {
      id: 12,
      title: "Výplatná páska",
      summary: `Výplatná páska = písomný doklad o výpočte mzdy.\n\nObsahuje:\n1. Identifikačné údaje (meno, firma, obdobie, pozícia)\n2. Hrubá mzda (základ + príplatky + prémie)\n3. Odvody na soc. a zdrav. poistenie\n4. Daň z príjmu\n5. Čistá mzda (suma na účet)\n+ Ďalšie zrážky (exekúcie, stravné, 3. pilier)\n\nDôležitá pri vybavovaní hypotéky, sporoch so zamestnávateľom.`
    },
    {
      id: 16,
      title: "Zdroje osobných príjmov",
      summary: `a) Príjmy z pracovnej činnosti – mzda, odmeny, dohody o práci.\nb) Príjmy z podnikania – živnostníci, slobodné povolania.\nc) Príjmy z majetku – úroky, dividendy, nájomné, predaj.\nd) Sociálne transfery – dôchodky, podpora v nezamestnanosti, materská, prídavky.\ne) Náhodné príjmy – dedičstvo, výhra, dar.\n\nV praxi má človek často viac zdrojov naraz → osobný/rodinný rozpočet.`
    }
  ]
};

// Abecedne zoradiť témy v každej skupine
const topics = Object.fromEntries(
  Object.entries(topicsData).map(([group, tlist]) => [
    group,
    [...tlist].sort((a, b) => a.title.localeCompare(b.title, "sk"))
  ])
);

const questions = [
  {
    id: 1,
    topic: 11,
    question: "Kedy vzniká pracovný pomer?",
    options: ["Podpisom pracovnej zmluvy", "Dňom nástupu do práce", "Zaregistrovaním na ÚP", "Po skúšobnej dobe"],
    correct: 1,
    explanation: "Pracovný pomer vzniká dňom nástupu do práce, ktorý je uvedený v pracovnej zmluve."
  },
  {
    id: 2,
    topic: 11,
    question: "Ktorý spôsob skončenia pracovného pomeru nevyžaduje súhlas oboch strán?",
    options: ["Dohoda", "Výpoveď", "Uplynutie doby", "Všetky vyžadujú súhlas"],
    correct: 1,
    explanation: "Výpoveď môže dať jednostranne zamestnanec alebo zamestnávateľ – nevyžaduje súhlas druhej strany."
  },
  {
    id: 3,
    topic: 12,
    question: "Čo je hrubá mzda?",
    options: ["Suma vyplatená na účet", "Mzda pred zdanením a odvodmi", "Mzda po odpočítaní daní", "Základná mzda bez príplatkov"],
    correct: 1,
    explanation: "Hrubá mzda je mzda pred odpočítaním odvodov a dane z príjmu."
  },
  {
    id: 4,
    topic: 12,
    question: "Na čo okrem bežnej kontroly slúži výplatná páska?",
    options: ["Na prihlásenie na ÚPSVaR", "Ako doklad príjmu pri hypotéke", "Na výpočet dôchodku", "Nie je povinná"],
    correct: 1,
    explanation: "Výplatná páska slúži ako doklad príjmu napr. pri vybavovaní hypotéky alebo v sporoch so zamestnávateľom."
  },
  {
    id: 5,
    topic: 13,
    question: "Aká je základná výmera dovolenky?",
    options: ["2 týždne", "3 týždne", "4 týždne", "5 týždňov"],
    correct: 2,
    explanation: "Základná zákonná výmera dovolenky je najmenej 4 týždne za kalendárny rok."
  },
  {
    id: 6,
    topic: 13,
    question: "Kto má nárok na min. 5 týždňov dovolenky?",
    options: ["Každý zamestnanec", "Ten, kto dovŕši 33 rokov alebo sa stará o dieťa", "Len pedagogickí pracovníci", "Len štátni zamestnanci"],
    correct: 1,
    explanation: "Zamestnanec, ktorý do konca roka dovŕši 33 rokov, alebo sa trvalo stará o dieťa, má nárok na min. 5 týždňov."
  },
  {
    id: 7,
    topic: 14,
    question: "Čo je poistná udalosť?",
    options: ["Uzatvorenie poistnej zmluvy", "Udalosť, pri ktorej vzniká nárok na plnenie od poisťovne", "Platba poistného", "Zánik poistenia"],
    correct: 1,
    explanation: "Poistná udalosť je udalosť (napr. úraz, škoda), pri ktorej poisťovňa vypláca poistné plnenie."
  },
  {
    id: 8,
    topic: 14,
    question: "Ktoré poistenie je povinné?",
    options: ["Životné poistenie", "Úrazové poistenie", "PZP motorových vozidiel", "Cestovné poistenie"],
    correct: 2,
    explanation: "Povinné zmluvné poistenie (PZP) motorových vozidiel je zo zákona povinné pre každého vodič."
  },
  {
    id: 9,
    topic: 15,
    question: "Úkolová mzda závisí od:",
    options: ["Odpracovaného času", "Množstva vykonanej práce", "Podielu na zisku firmy", "Dĺžky pracovného pomeru"],
    correct: 1,
    explanation: "Úkolová mzda je závislá od počtu vyrobených kusov alebo inak merateľného výkonu."
  },
  {
    id: 10,
    topic: 15,
    question: "Aký je rozdiel medzi mzdou a platom?",
    options: ["Žiadny rozdiel", "Plat je vyšší ako mzda", "Plat sa vypláca v štátnych a rozpočtových organizáciách", "Mzda je len v hotovosti"],
    correct: 2,
    explanation: "Plat sa vypláca zamestnancom štátnych, rozpočtových a príspevkových organizácií (napr. školy, úrady)."
  },
  {
    id: 11,
    topic: 16,
    question: "Ktorý zdroj príjmu patrí medzi sociálne transfery?",
    options: ["Nájomné z bytu", "Dividendy z akcií", "Materská dávka", "Príjem z podnikania"],
    correct: 2,
    explanation: "Materská dávka je sociálny transfer – príjem od štátu v konkrétnej životnej situácii."
  },
  {
    id: 12,
    topic: 16,
    question: "Čo je osobný príjem?",
    options: ["Len mzda zo zamestnania", "Peňažné/nepeňažné plnenie z práce, podnikania alebo majetku", "Len štátne dávky", "Príjem po zdanení"],
    correct: 1,
    explanation: "Osobný príjem zahŕňa všetky zdroje: prácu, podnikanie, majetok aj sociálne dávky."
  },
  {
    id: 13,
    topic: 17,
    question: "Ako sa definujú úspory?",
    options: ["Celkový príjem domácnosti", "Časť príjmu nespotrebovaná – odložená na budúce použitie", "Investície do akcií", "Bankový úver"],
    correct: 1,
    explanation: "Úspory = príjem mínus spotreba. Sú to prostriedky odložené na budúce potreby."
  },
  {
    id: 14,
    topic: 17,
    question: "Aký je vzťah spotreby a úspor?",
    options: ["Sú nezávislé", "Vyššia spotreba = vyššie úspory", "Vyššia spotreba = nižšie úspory", "Závisí iba od inflácie"],
    correct: 2,
    explanation: "Spotreba a úspory sú nepriamo úmerné – čím viac míňame, tým menej šetríme."
  },
  {
    id: 15,
    topic: 18,
    question: "Čo je PRVÝM krokom finančného plánovania?",
    options: ["Investovanie do akcií", "Analýza príjmov a výdavkov", "Vzatie úveru", "Stanovenie investičného portfólia"],
    correct: 1,
    explanation: "Prvým krokom je vždy analýza aktuálnej finančnej situácie – koľko zarábame a koľko míňame."
  },
  {
    id: 16,
    topic: 18,
    question: "Kúpa vlastného bytu je príkladom akého finančného cieľa?",
    options: ["Krátkodobého", "Strednodobého", "Dlhodobého", "Nie je to finančný cieľ"],
    correct: 2,
    explanation: "Kúpa nehnuteľnosti je typický dlhodobý finančný cieľ (vyžaduje roky sporenia/splácania)."
  },
  {
    id: 17,
    topic: 19,
    question: "Čo je cash flow?",
    options: ["Bankový účet podniku", "Prehľad o peňažných tokoch (príjmy a výdavky)", "Tržby z predaja", "Zisk podniku"],
    correct: 1,
    explanation: "Cash flow (peňažný tok) sleduje reálny pohyb peňazí – kedy peniaze do podniku prídu a odídu."
  },
  {
    id: 18,
    topic: 19,
    question: "Môže podnik zbankrotovať aj keď dosahuje zisk?",
    options: ["Nie, zisk = finančná stabilita", "Áno, ak nemá dostatok hotovosti na úhradu záväzkov", "Nie, bankrot sa týka len stratových podnikov", "Áno, vždy keď má dlhy"],
    correct: 1,
    explanation: "Aj ziskový podnik môže zlyhať z dôvodu nedostatočnej likvidity – nemá hotovosť na splatenie záväzkov včas."
  },
  {
    id: 19,
    topic: 20,
    question: "Ktorá funkcia banky sa týka prijímania vkladov?",
    options: ["Úverová", "Platobná", "Depozitná", "Investičná"],
    correct: 2,
    explanation: "Depozitná (vkladová) funkcia – banky prijímajú vklady na bežné, sporiace a termínované účty."
  },
  {
    id: 20,
    topic: 20,
    question: "Na aký účel slúžia hypotekárne úvery?",
    options: ["Nákup spotrebného tovaru", "Kúpa/výstavba nehnuteľnosti", "Financovanie dovolenky", "Krátkodobé podnikanie"],
    correct: 1,
    explanation: "Hypotekárny úver je dlhodobý úver určený primárne na kúpu alebo výstavbu nehnuteľnosti."
  },
  {
    id: 21,
    topic: 21,
    question: "Čo je bezkontaktná platba (NFC)?",
    options: ["Platba cez internet banking", "Rýchla platba mobilom alebo kartou bez fyzického kontaktu s terminálom", "Platba šekom", "Trvalý príkaz"],
    correct: 1,
    explanation: "NFC (Near Field Communication) umožňuje platbu priložením karty alebo telefónu k terminálu."
  },
  {
    id: 22,
    topic: 21,
    question: "Považuje sa kryptomena za elektronické peniaze?",
    options: ["Áno, je to digitálna mena", "Nie, v zmysle zákona sa za e-peniaze nepovažuje", "Závisí od krajiny", "Len Bitcoin áno"],
    correct: 1,
    explanation: "Kryptomena sa v zmysle európskych smerníc a zákona NEPOVAŽUJE za elektronické peniaze."
  },
  {
    id: 23,
    topic: 22,
    question: "Čo je lombardný úver?",
    options: ["Dlhodobý hypotekárny úver", "Krátkodobý úver so záložným právom na hnuteľný majetok", "Kreditná karta", "Spotrebný úver bez zálohy"],
    correct: 1,
    explanation: "Lombardný úver je krátkodobý úver s ručením hnuteľným majetkom (cenné papiere, drahé kovy, tovar)."
  },
  {
    id: 24,
    topic: 22,
    question: "Aké je bezúročné obdobie pri revolvingovom (kreditnom) úvere?",
    options: ["10–20 dní", "40–60 dní", "90–120 dní", "6 mesiacov"],
    correct: 1,
    explanation: "Revolvingový úver (kreditná karta) poskytuje bezúročné obdobie najčastejšie 40 až 60 dní."
  },
  {
    id: 25,
    topic: 23,
    question: "Ako dlho sa splácajú dlhodobé úvery?",
    options: ["Do 1 roka", "1–5 rokov", "Viac ako 5 rokov (5–30 rokov)", "Presne 10 rokov"],
    correct: 2,
    explanation: "Dlhodobé úvery majú splatnosť nad 5 rokov, často 10, 20 alebo až 30 rokov (napr. hypotéka)."
  },
  {
    id: 26,
    topic: 23,
    question: "Čo je finančný leasing?",
    options: ["Prenájom bez možnosti kúpy", "Strednodobý úver na kúpu majetku s postupným prechodom vlastníctva", "Krátkodobý bankový úver", "Dotácia od štátu"],
    correct: 1,
    explanation: "Finančný leasing je forma strednodobého financovania, kde po splatení splátok prechádza vlastníctvo na nájomcu."
  },
  {
    id: 27,
    topic: 24,
    question: "Čo sú odpisy ako interný zdroj financovania?",
    options: ["Zisk po zdanení", "Nepeňažné náklady z dlhodobého majetku", "Predaj prebytočného majetku", "Vklad spoločníka"],
    correct: 1,
    explanation: "Odpisy sú nepeňažné náklady – podnik ich účtuje, ale skutočne peniaze neodchádzajú, čím vzniká interný zdroj."
  },
  {
    id: 28,
    topic: 24,
    question: "Čo patrí medzi cudzie externé zdroje financovania?",
    options: ["Odpisy", "Zisk podniku", "Bankové úvery a leasing", "Predaj vlastného majetku"],
    correct: 2,
    explanation: "Cudzie externé zdroje sú prostriedky od cudzích subjektov: bankové úvery, leasing, dotácie, dlhopisy."
  },
  {
    id: 29,
    topic: 25,
    question: "Čo vyjadruje hospodársky výsledok?",
    options: ["Celkové tržby podniku", "Rozdiel medzi výnosmi a nákladmi", "Objem výroby", "Stav na bankovom účte"],
    correct: 1,
    explanation: "Hospodársky výsledok = Výnosy − Náklady. Môže byť zisk (kladný) alebo strata (záporný)."
  },
  {
    id: 30,
    topic: 25,
    question: "Aký je rozdiel medzi fixnými a variabilnými nákladmi?",
    options: ["Žiadny rozdiel", "Fixné sa menia s výrobou, variabilné nie", "Fixné sú nemenné, variabilné rastú s objemom výroby", "Variabilné sú vždy nižšie"],
    correct: 2,
    explanation: "Fixné náklady sú nemenné (napr. nájom), variabilné sa menia so zmenou objemu výroby (napr. materiál)."
  }
];

export default function App() {
  const [mode, setMode] = useState("home");
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [currentCard, setCurrentCard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 minút

  const quizQuestions = questions;
  
  // Filtrované témy podľa vyhľadávania
  const allTopics = useMemo(() => [...topics["1–10 (info)"], ...topics["11–25 (test)"]], []);
  
  const filteredTopics = useMemo(() => {
    if (!searchTerm) return null;
    return allTopics.filter(t => 
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.summary.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allTopics]);

  // Zoskupiť výsledky kvízu podľa tém
  const resultsByTopic = useMemo(() => {
    return quizQuestions.reduce((acc, q, idx) => {
      const topic = q.topic;
      if (!acc[topic]) acc[topic] = [];
      acc[topic].push({ ...q, userAnswer: quizAnswers[idx] });
      return acc;
    }, {});
  }, [quizQuestions, quizAnswers]);

  const handleAnswer = useCallback((qIdx, optIdx) => {
    if (!quizSubmitted) {
      setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
      // Automaticky uložiť do localStorage
      const newAnswers = { ...quizAnswers, [qIdx]: optIdx };
      localStorage.setItem('quizProgress', JSON.stringify(newAnswers));
    }
  }, [quizSubmitted, quizAnswers]);

  const submitQuiz = useCallback(() => {
    setQuizSubmitted(true);
    setMode("results");
    localStorage.removeItem('quizProgress'); // Vyčistiť po odovzdaní
  }, []);

  const score = Object.entries(quizAnswers).filter(
    ([i, a]) => quizQuestions[parseInt(i)].correct === a
  ).length;

  const resetQuiz = useCallback(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setCurrentQ(0);
    setMode("home");
    setTimeLeft(45 * 60);
    localStorage.removeItem('quizProgress');
  }, []);

  // Načítať uložený progress
  useEffect(() => {
    const saved = localStorage.getItem('quizProgress');
    if (saved) {
      try {
        setQuizAnswers(JSON.parse(saved));
      } catch (e) {
        console.error("Nepodarilo sa načítať progress");
      }
    }
  }, []);

  // Timer pre kvíz
  useEffect(() => {
    if (mode === "quiz" && !quizSubmitted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            submitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [mode, quizSubmitted, timeLeft, submitQuiz]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Flashcard funkcie
  const flashcardTopics = useMemo(() => {
    return allTopics.filter(t => t.id >= 11); // Iba témy 11-25 pre flashcards
  }, [allTopics]);

  const nextCard = useCallback(() => {
    setShowAnswer(false);
    setCurrentCard(prev => (prev + 1) % flashcardTopics.length);
  }, [flashcardTopics.length]);

  const prevCard = useCallback(() => {
    setShowAnswer(false);
    setCurrentCard(prev => (prev - 1 + flashcardTopics.length) % flashcardTopics.length);
  }, [flashcardTopics.length]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29 0%, #1a1a4e 50%, #302b63 100%)",
      fontFamily: "'Georgia', serif",
      color: "#e8e0f0"
    }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "20px 16px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#a78bfa", textTransform: "uppercase", marginBottom: 6 }}>Maturita · Ekonomika</div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>
            MO / TL — Tematické listy
          </h1>
          <p style={{ margin: "8px 0 0", color: "#c4b5fd", fontSize: 13 }}>
            Témy 1–10 · zhrnutia &nbsp;|&nbsp; Témy 11–25 · kvíz s 30 otázkami
          </p>
        </div>

        {/* HOME */}
        {mode === "home" && (
          <div>
            {/* Search bar */}
            <div style={{ marginBottom: 20 }}>
              <input
                type="text"
                placeholder="🔍 Vyhľadaj tému..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  borderRadius: 12,
                  border: "1px solid rgba(167,139,250,0.3)",
                  background: "rgba(255,255,255,0.05)",
                  color: "#e8e0f0",
                  fontSize: 14,
                  outline: "none"
                }}
              />
            </div>

            {searchTerm && filteredTopics ? (
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, letterSpacing: 3, color: "#a78bfa", textTransform: "uppercase", marginBottom: 12 }}>
                  Výsledky vyhľadávania ({filteredTopics.length})
                </div>
                {filteredTopics.map(t => (
                  <button key={t.id} onClick={() => { setSelectedTopic(t); setMode("summary"); setSearchTerm(""); }} style={{
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 8, padding: "10px 14px", cursor: "pointer", textAlign: "left",
                    color: "#e8e0f0", display: "flex", alignItems: "center", gap: 10, marginBottom: 6, width: "100%"
                  }}>
                    <span style={{ color: "#6b7280", fontSize: 12, minWidth: 20 }}>{t.id}.</span>
                    <span style={{ fontSize: 14 }}>{t.title}</span>
                  </button>
                ))}
              </div>
            ) : (
              <>
                {/* Main action buttons */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
                  <button onClick={() => setMode("summary")} style={{
                    background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.4)",
                    borderRadius: 12, padding: "20px 12px", cursor: "pointer", textAlign: "left", color: "#e8e0f0"
                  }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>📖</div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#c4b5fd" }}>Zhrnutia</div>
                    <div style={{ fontSize: 11, color: "#a78bfa", marginTop: 4 }}>25 tém</div>
                  </button>
                  <button onClick={() => { setMode("quiz"); setCurrentQ(0); }} style={{
                    background: "rgba(236,72,153,0.12)", border: "1px solid rgba(236,72,153,0.35)",
                    borderRadius: 12, padding: "20px 12px", cursor: "pointer", textAlign: "left", color: "#e8e0f0"
                  }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>✏️</div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#f9a8d4" }}>Kvíz</div>
                    <div style={{ fontSize: 11, color: "#f472b6", marginTop: 4 }}>30 otázok</div>
                  </button>
                  <button onClick={() => { setFlashcardMode(true); setMode("flashcard"); }} style={{
                    background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.35)",
                    borderRadius: 12, padding: "20px 12px", cursor: "pointer", textAlign: "left", color: "#e8e0f0"
                  }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>🃏</div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#86efac" }}>Flashcards</div>
                    <div style={{ fontSize: 11, color: "#4ade80", marginTop: 4 }}>Aktívne učenie</div>
                  </button>
                </div>

                {/* Topic list */}
                {Object.entries(topics).map(([group, tlist]) => (
                  <div key={group} style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 11, letterSpacing: 3, color: "#a78bfa", textTransform: "uppercase", marginBottom: 8 }}>
                      Témy {group}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {tlist.map(t => (
                        <button key={t.id} onClick={() => { setSelectedTopic(t); setMode("summary"); }} style={{
                          background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: 8, padding: "10px 14px", cursor: "pointer", textAlign: "left",
                          color: "#e8e0f0", display: "flex", alignItems: "center", gap: 10
                        }}>
                          <span style={{ color: "#6b7280", fontSize: 12, minWidth: 20 }}>{t.id}.</span>
                          <span style={{ fontSize: 14 }}>{t.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {/* FLASHCARD MODE */}
        {mode === "flashcard" && (
          <div>
            <button onClick={() => { setMode("home"); setFlashcardMode(false); }} style={{
              background: "none", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 8,
              padding: "6px 14px", color: "#a78bfa", cursor: "pointer", fontSize: 13, marginBottom: 18
            }}>← Späť</button>

            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: "#a78bfa", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>
                Flashcard {currentCard + 1} / {flashcardTopics.length}
              </div>
              <div style={{ 
                background: "rgba(255,255,255,0.08)", 
                borderRadius: 20, 
                padding: 40, 
                minHeight: 300,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                border: "2px solid rgba(167,139,250,0.3)",
                marginBottom: 20
              }} onClick={() => setShowAnswer(!showAnswer)}>
                <div style={{ fontSize: 18, color: "#fff", textAlign: "center" }}>
                  {showAnswer ? (
                    <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>
                      {flashcardTopics[currentCard].summary}
                    </div>
                  ) : (
                    <div style={{ fontWeight: 700, fontSize: 20 }}>
                      {flashcardTopics[currentCard].title}
                    </div>
                  )}
                </div>
              </div>
              <p style={{ color: "#a78bfa", fontSize: 13, marginBottom: 20 }}>
                👆 Klikni na kartu pre zobrazenie odpovede
              </p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                <button onClick={prevCard} style={{
                  padding: "12px 24px", borderRadius: 12, border: "1px solid rgba(167,139,250,0.3)",
                  background: "transparent", color: "#a78bfa", fontSize: 14, cursor: "pointer"
                }}>← Predchádzajúca</button>
                <button onClick={nextCard} style={{
                  padding: "12px 24px", borderRadius: 12, border: "none",
                  background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
                  color: "#fff", fontSize: 14, cursor: "pointer", fontWeight: 600
                }}>Ďalšia →</button>
              </div>
            </div>
          </div>
        )}

        {/* SUMMARY */}
        {mode === "summary" && (
          <div>
            <button onClick={() => { setMode("home"); setSelectedTopic(null); }} style={{
              background: "none", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 8,
              padding: "6px 14px", color: "#a78bfa", cursor: "pointer", fontSize: 13, marginBottom: 18
            }}>← Späť</button>

            {selectedTopic ? (
              <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 14, padding: 24 }}>
                <div style={{ fontSize: 11, color: "#a78bfa", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>
                  Téma {selectedTopic.id}
                </div>
                <h2 style={{ margin: "0 0 16px", fontSize: 20, color: "#fff" }}>{selectedTopic.title}</h2>
                <div style={{ lineHeight: 1.8, fontSize: 14, color: "#d1c4e9", whiteSpace: "pre-wrap" }}>
                  {selectedTopic.summary}
                </div>
              </div>
            ) : (
              <div>
                {Object.entries(topics).map(([group, tlist]) => (
                  <div key={group} style={{ marginBottom: 24 }}>
                    <div style={{ fontSize: 11, letterSpacing: 3, color: "#a78bfa", textTransform: "uppercase", marginBottom: 10 }}>
                      Témy {group}
                    </div>
                    {tlist.map(t => (
                      <div key={t.id} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 18, marginBottom: 10, border: "1px solid rgba(255,255,255,0.07)" }}>
                        <div style={{ fontWeight: 700, color: "#c4b5fd", marginBottom: 8, fontSize: 15 }}>
                          {t.id}. {t.title}
                        </div>
                        <div style={{ lineHeight: 1.8, fontSize: 13, color: "#c4b5fd", whiteSpace: "pre-wrap" }}>
                          {t.summary}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* QUIZ */}
        {mode === "quiz" && !quizSubmitted && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <button onClick={() => setMode("home")} style={{
                background: "none", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 8,
                padding: "6px 14px", color: "#a78bfa", cursor: "pointer", fontSize: 13
              }}>← Späť</button>
              <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
                <span style={{ fontSize: 13, color: timeLeft < 300 ? "#f87171" : "#a78bfa", fontWeight: timeLeft < 300 ? 700 : 400 }}>
                  ⏱️ {formatTime(timeLeft)}
                </span>
                <span style={{ fontSize: 13, color: "#a78bfa" }}>
                  {Object.keys(quizAnswers).length} / {quizQuestions.length} zodpovedaných
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 4, marginBottom: 20 }}>
              <div style={{
                height: "100%", background: "linear-gradient(90deg, #8b5cf6, #ec4899)",
                borderRadius: 4, width: `${(Object.keys(quizAnswers).length / quizQuestions.length) * 100}%`,
                transition: "width 0.3s"
              }} />
            </div>

            {/* Navigation buttons */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20, justifyContent: "center" }}>
              <button onClick={() => setCurrentQ(prev => Math.max(0, prev - 5))} disabled={currentQ < 5} style={{
                padding: "8px 16px", borderRadius: 8, border: "1px solid rgba(167,139,250,0.3)",
                background: "transparent", color: currentQ < 5 ? "#4a5568" : "#a78bfa", cursor: currentQ < 5 ? "not-allowed" : "pointer", fontSize: 13
              }}>← 5</button>
              <button onClick={() => setCurrentQ(prev => Math.max(0, prev - 1))} disabled={currentQ === 0} style={{
                padding: "8px 16px", borderRadius: 8, border: "1px solid rgba(167,139,250,0.3)",
                background: "transparent", color: currentQ === 0 ? "#4a5568" : "#a78bfa", cursor: currentQ === 0 ? "not-allowed" : "pointer", fontSize: 13
              }}>← Predch.</button>
              <span style={{ padding: "8px 16px", color: "#c4b5fd", fontSize: 13 }}>
                Otázka {currentQ + 1} / {quizQuestions.length}
              </span>
              <button onClick={() => setCurrentQ(prev => Math.min(quizQuestions.length - 1, prev + 1))} disabled={currentQ === quizQuestions.length - 1} style={{
                padding: "8px 16px", borderRadius: 8, border: "1px solid rgba(167,139,250,0.3)",
                background: "transparent", color: currentQ === quizQuestions.length - 1 ? "#4a5568" : "#a78bfa", cursor: currentQ === quizQuestions.length - 1 ? "not-allowed" : "pointer", fontSize: 13
              }}>Ďalšia →</button>
              <button onClick={() => setCurrentQ(prev => Math.min(quizQuestions.length - 1, prev + 5))} disabled={currentQ >= quizQuestions.length - 5} style={{
                padding: "8px 16px", borderRadius: 8, border: "1px solid rgba(167,139,250,0.3)",
                background: "transparent", color: currentQ >= quizQuestions.length - 5 ? "#4a5568" : "#a78bfa", cursor: currentQ >= quizQuestions.length - 5 ? "not-allowed" : "pointer", fontSize: 13
              }}>5 →</button>
            </div>

            {/* Current question */}
            <div style={{
              background: "rgba(255,255,255,0.04)", borderRadius: 14, padding: 20,
              marginBottom: 14, border: `1px solid ${quizAnswers[currentQ] !== undefined ? "rgba(139,92,246,0.3)" : "rgba(255,255,255,0.07)"}`
            }}>
              <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 6 }}>
                Otázka {currentQ + 1} · Téma {quizQuestions[currentQ].topic}
              </div>
              <div style={{ fontWeight: 600, fontSize: 15, color: "#fff", marginBottom: 14, lineHeight: 1.5 }}>
                {quizQuestions[currentQ].question}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {quizQuestions[currentQ].options.map((opt, oi) => (
                  <button key={oi} onClick={() => handleAnswer(currentQ, oi)} style={{
                    background: quizAnswers[currentQ] === oi ? "rgba(139,92,246,0.3)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${quizAnswers[currentQ] === oi ? "rgba(139,92,246,0.7)" : "rgba(255,255,255,0.1)"}`,
                    borderRadius: 8, padding: "10px 14px", cursor: "pointer",
                    textAlign: "left", color: quizAnswers[currentQ] === oi ? "#c4b5fd" : "#d1c4e9",
                    fontSize: 14, transition: "all 0.15s"
                  }}>
                    <span style={{ color: "#6b7280", marginRight: 8 }}>{["A", "B", "C", "D"][oi]}.</span>
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Question grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 4, marginTop: 20 }}>
              {quizQuestions.map((_, idx) => (
                <button key={idx} onClick={() => setCurrentQ(idx)} style={{
                  padding: "8px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.1)",
                  background: quizAnswers[idx] !== undefined ? "rgba(139,92,246,0.3)" : "rgba(255,255,255,0.05)",
                  color: currentQ === idx ? "#fff" : "#a78bfa", cursor: "pointer", fontSize: 12,
                  fontWeight: currentQ === idx ? 700 : 400
                }}>
                  {idx + 1}
                </button>
              ))}
            </div>

            <button onClick={submitQuiz} disabled={Object.keys(quizAnswers).length < quizQuestions.length} style={{
              width: "100%", padding: "16px", borderRadius: 12, border: "none",
              background: Object.keys(quizAnswers).length === quizQuestions.length
                ? "linear-gradient(135deg, #8b5cf6, #ec4899)"
                : "rgba(255,255,255,0.1)",
              color: "#fff", fontSize: 16, fontWeight: 700, cursor: Object.keys(quizAnswers).length === quizQuestions.length ? "pointer" : "not-allowed",
              marginTop: 20
            }}>
              {Object.keys(quizAnswers).length < quizQuestions.length
                ? `Zodpovedaj všetky otázky (${quizQuestions.length - Object.keys(quizAnswers).length} zostáva)`
                : "Odovzdať test →"}
            </button>
          </div>
        )}

        {/* RESULTS */}
        {mode === "results" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>
                {score >= 27 ? "🏆" : score >= 21 ? "🎉" : score >= 15 ? "📚" : "💪"}
              </div>
              <h2 style={{ margin: "0 0 6px", fontSize: 28, color: "#fff" }}>
                {score} / {quizQuestions.length}
              </h2>
              <div style={{ fontSize: 14, color: "#a78bfa" }}>
                {score >= 27 ? "Výborne! Skvelá príprava!" : score >= 21 ? "Dobre! Ešte trochu opakovať." : score >= 15 ? "Slušný základ, ale treba viac opakovať." : "Nevzdávaj sa – zhrnutia ti pomôžu!"}
              </div>
              <div style={{
                background: "rgba(255,255,255,0.06)", borderRadius: 12, padding: "16px 24px",
                marginTop: 16, display: "inline-block"
              }}>
                <span style={{ color: "#4ade80", fontWeight: 700 }}>{score} správne</span>
                <span style={{ color: "#6b7280", margin: "0 12px" }}>·</span>
                <span style={{ color: "#f87171", fontWeight: 700 }}>{quizQuestions.length - score} nesprávne</span>
              </div>
            </div>

            {/* Results filter by topic */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: "#a78bfa", marginBottom: 10 }}>Výsledky podľa tém:</div>
              {Object.entries(resultsByTopic).map(([topicId, questions]) => {
                const topic = allTopics.find(t => t.id === parseInt(topicId));
                const correctCount = questions.filter(q => q.userAnswer === q.correct).length;
                return (
                  <div key={topicId} style={{ 
                    display: "flex", justifyContent: "space-between", 
                    padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" 
                  }}>
                    <span style={{ color: "#c4b5fd", fontSize: 13 }}>Téma {topicId}: {topic?.title}</span>
                    <span style={{ 
                      color: correctCount === questions.length ? "#4ade80" : correctCount > questions.length/2 ? "#fbbf24" : "#f87171",
                      fontSize: 13, fontWeight: 600 
                    }}>
                      {correctCount}/{questions.length}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Detailed review */}
            <div style={{ marginTop: 24 }}>
              <div style={{ fontSize: 13, color: "#a78bfa", marginBottom: 10 }}>Detailný prehľad:</div>
              {quizQuestions.map((q, qi) => {
                const userAns = quizAnswers[qi];
                const isCorrect = userAns === q.correct;
                return (
                  <div key={q.id} style={{
                    background: isCorrect ? "rgba(74,222,128,0.07)" : "rgba(248,113,113,0.08)",
                    borderRadius: 12, padding: 16, marginBottom: 10,
                    border: `1px solid ${isCorrect ? "rgba(74,222,128,0.2)" : "rgba(248,113,113,0.2)"}`
                  }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ fontSize: 16 }}>{isCorrect ? "✅" : "❌"}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "#e8e0f0", marginBottom: 4 }}>
                          {qi + 1}. {q.question}
                        </div>
                        {!isCorrect && (
                          <div style={{ fontSize: 12, color: "#f87171", marginBottom: 4 }}>
                            Tvoja odpoveď: {q.options[userAns] ?? "nezodpovedaná"}
                          </div>
                        )}
                        <div style={{ fontSize: 12, color: "#4ade80" }}>
                          Správne: {q.options[q.correct]}
                        </div>
                        <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6, lineHeight: 1.5 }}>
                          💡 {q.explanation}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 24 }}>
              <button onClick={resetQuiz} style={{
                padding: "14px", borderRadius: 12, border: "1px solid rgba(139,92,246,0.4)",
                background: "transparent", color: "#a78bfa", fontSize: 14, cursor: "pointer"
              }}>← Domov</button>
              <button onClick={() => { setMode("summary"); setSelectedTopic(null); }} style={{
                padding: "14px", borderRadius: 12, border: "none",
                background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
                color: "#fff", fontSize: 14, cursor: "pointer", fontWeight: 600
              }}>📖 Opakovať zhrnutia</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
