# Motorpult – design

Irány (2026-12, a felhasználó választása): **Apple-szerű, letisztult**, natív iPhone-érzés. Működtető (Operate) felület: autóban, tartóban, nappal és éjjel, egy pillantásra olvasható.

## Alapok
- Sötét, iOS-es csoportos felületek: háttér `#000`, kártya `#1C1C1E`, emelt `#2C2C2E`, `#3A3A3C`; elválasztó `rgba(84,84,88,.55)`; keretek nincsenek.
- Szöveg: fehér; másodlagos `#98989F`; harmadlagos `#8E8E93`.
- Színrend (CarPlay-elv: egy szín = egy jelentés): kezelhető elem (aktív fül, csúszka, pedál, vissza) = kék `#0A84FF`; piros `#FF453A` CSAK veszély (túl magas fordulat hidegen, hibakód, kritikus érték, piros zóna); narancs `#FF9F0A` CSAK figyelmeztetés (regenerálás, magas korom, hideg motor, küszöbvonal); zöld `#30D158` rendben / legjobb eredmény; világoskék `#64D2FF` hideg érték és adatvonalak. Normál értékek fehérek. A listaikonok háttere nem jelentésszín (lila, indigó, kékeszöld, szürke).
- Üres terület nincs: a főoldalak nagy csempékkel és valódi adatos grafikonokkal töltődnek ki (Autó: 2×2 csempe + koromgrafikon küszöbvonallal; Eszközök: 0–100 kártya oszlopdiagrammal, Motorhang kártya nagy gombbal; Előzmények: regenerálás- és 0–100 oszlopdiagram összegző számokkal).
- Betű: rendszerbetű (SF Pro); számok: `ui-rounded` (SF Pro Rounded), táblázatos számjegyekkel. Nincs letöltött webfont.
- Nagy fejléc: az aktuális fül neve (30 px, 700), mellette állapot-kapszula.

## Elemek
- Fülsáv: 4 fül (Autó, Vezetés, Eszközök, Előzmények), ikon + felirat (11 px), áttetsző anyag (blur), aktív = piros. Fekvőben bal oldali sáv. Vezetés közben (automatikus váltás) elrejtve, koppintásra 4 mp-re visszajön.
- Navigáció: iOS-es oldalverem. Listák (inset grouped, színes ikonnégyzet, élő érték, ›), koppintásra jobbról becsúszó részletes oldal, bal felül „Vissza”, fejlécben fogaskerék (Beállítások). Bármi legfeljebb két koppintásra. A belső szegmentált fülsorok megszűntek.
- Csatlakozás: alulról felcsúszó lap (sheet), az állapot-kapszulára koppintva vagy induláskor.
- Figyelmeztető sáv a fejléc alatt (túl magas fordulat hideg motorral, regenerálás) minden oldalon, ahol az oldal maga nem mutatja.
- Üres állapot: szürke vonalikon, félkövér cím, egy mondat teendő.
- Kapcsolók: iOS switch (zöld bekapcsolva).
- Gombok: 14 px sarok, 50 px magas; elsődleges fehér/fekete, másodlagos szürke, veszélyes piros árnyalatú.
- Kártyák 16–18 px sarokkal, árnyék és keret nélkül. Figyelmeztetés: piros árnyalatú felület, lüktetés nélkül.
- Mozgás: 150–250 ms, `cubic-bezier(.22,1,.36,1)`, gombnyomásra 0,97-es zsugorodás.

## Hátravan (következő lépések)
DPF és 0–100 tartalmi kitöltése, valódi autós teszt az automatikus váltáshoz.

## Vezetés nézet (2026-12-16, a felhasználó kérése)
Nem ismétli az autó műszerfalát (fordulat, sebesség): csak azt mutatja, amit a Škoda nem. Felül fix értesítési hely legfeljebb 2 rövid üzenettel (túl magas fordulat hidegen, regenerálás, hibakód, turbóhűtés, hideg motor, hamarosan regenerál). Alatta 4 nagy mező (alap: töltőnyomás, DPF telítettség, kipufogó DPF előtt, olaj; a Beállításokban választható), legalul a töltőnyomás grafikonja az utolsó 60 mp-ről. Induláskor nem vált rá magától (a kapcsoló alapból ki).

## Témák (2026-12-16)
Beállítások → Megjelenés → Téma: Automatikus (alap), Sötét, Nappali, Éjszakai. Automatikusan napkelte+30 perc és napnyugta−20 perc között nappali (világos, nagy kontrasztú: fehér kártyák, fekete szöveg, sötétebb állapotszínek: piros #D70015, narancs #B35C00, zöld #248A3D, kék #0040DD), szürkületben sötét, éjjel éjszakai (tompított: szöveg #A9A9AE, halványabb színek). Napszámítás Magyarországra (é. sz. 47,5°). Minden szín CSS-változóból jön, a grafikonok is (cv()).

## Egy képernyő, görgetés nélkül (2026-12-16, a felhasználó kérése)
Egyik oldal sem görgethető (Bluefy-ban kb. 390×650 hasznos terület is elég). Ami nem fér el, lenyíló részbe kerül (egyszerre egy nyitva: DPF Állapot / Mért értékek, Fejlesztői Értékek / Konzol, Motorhang turbó-beállításai, Hangbeállítás licencei). A grafikonok a maradék helyet töltik ki. Vizuális elemek: saját rajzolású autó a főoldalon színes zónákkal (motortér, turbó, akku, DPF) és értékcímkékkel; 240°-os mutatós órák (Vezetés 4 mezője, Motor hűtővíz/olaj, DPF telítettség). A Beállítások rövid lista, alpanelekkel (Kapcsolat, Hang, Megjelenés, Vezetés nézet, Fejlesztői). Ellenőrzés: minden oldalt 390×650, 390×844, 844×390 és 844×330 méretben, túllógás-teszttel.

## 2026-12-16 b (interjú alapján)
- Autó oldal: autórajz helyett 4 mutatós óra (DPF, töltőnyomás, hűtővíz, olaj).
- Vezetés: vékonyabb ív (6), nagyobb szám; halvány, saját rajzolású liftback-körvonal a háttérben (logó nélkül), regeneráláskor a kipufogó narancs, hideg motornál a motortér kék, túl magas fordulatnál piros; alsó grafikon választható (kipufogó-hőfok alap, koromszint, bemelegedés, töltőnyomás); hangszóró gomb a menet közbeni motorhanghoz.
- Motorhang: hangválasztó kártyák (3 oszlop), a gázpedál külön „Teszt gázpedál” oldalon.
- Indulókép: a körvonal kirajzolódik (1,5 mp), utána jön a csatlakozás lap.

## 2026-12-16 c
- Autórajz: a felhasználó saját vonalrajza (icons/octavia.png, átlátszó maszk, a téma szövegszínével rajzolva); a Vezetés hátterében halványan, az indulóképen balról jobbra előtűnik. Az állapotzónák (motortér, kipufogó) SVG-rétegként fölötte.
- Menet közben semmi sincs tiltva. A Vezetés mezői, jegyzetei és grafikonja koppinthatók (mező → részletes oldal, grafikon → következő grafikontípus).
- Regenerálás: nagy kártya a Vezetés tetején: előrejelzés („Hamarosan regenerál · kb. X perc múlva (Y km)”, az átlagsebességből), folyamat („még kb. X perc · N% kész” csíkkal), vége (zöld). A végén középen nagy „Regenerálás véget ért” ablak (12 mp, koppintásra bezárul). Más oldalakon a figyelmeztető sáv mutatja.

## 2026-12-16 d
- Autó oldal: adattömör áttekintés. Felül állapot, alatta Hibakódok sor saját Olvasás gombbal (eredmény: darabszám + első kódok), majd minden elérhető érték 4 oszlopos rácsban (24 cella, csoportonként színes felső csík: kék motor, lila levegő/turbó, kékeszöld DPF); minden cella koppintható.
- Vezetés: a 4 mező valódi gomb (›), a regenerálás mindig látszik felül: messze (kompakt: mikor, hány km, óra:perc), hamarosan/közben/vége (nagy).

## 2026-12-16 e: Gyorsulásmérés
Egy élesítés, minden részidő: állóból 0–50, 0–100, 0–150, 201 m, 402 m (idő + sebesség), 100–200; menetből (és a futásból) 60–100, 80–120. A szakasz akkor zárul, ha a sebesség 4 km/h-val a csúcs alá esik, 60 mp után vagy 205 km/h-nál. A távolság az OBD-sebesség integrálja, GPS-ből tanult sebességkorrekcióval (mp_spdcal). Eredmény: 8 cellás rács (legjobb zölden), sebesség–idő grafikon a legjobb 0–100-zal összevetve, körülmények (olaj, szívólevegő, mintavétel Hz és várható pontosság, GPS). Mentés: mp_runs (utolsó 40), a 0–100 a régi mp_perf-be is.

## 2026-12-16 f: új stílus a referenciaképek alapján (1. lépés: keret)
- Irány: sötét, szinte színtelen alap, nagy lekerekített kártyák, nagy számok, lebegő kapszula fülsáv; a színrend változatlan.
- Fülsáv: lebegő kapszula alul (fekvőben bal oldalt függőlegesen), csak ikonok (a felirat a felolvasónak megmarad), aktív fül = kék ikon szürke kapszulában.
- Gombok kapszula alakúak; elsődleges = szövegszínű (sötétben fehér, nappal fekete).
- Kártyák 24 px, csempék 20 px sarokkal.
- Következik: Autó oldal (8 közepes csempe + „Összes érték” lenyíló), osztásvonalas órák, fénylő állapotkártya (éjjel tompítva), Előzmények 30 napos pöttyös rács, nappali változat ugyanebben a stílusban.

## 2026-12-16 g: Autó oldal (2. lépés)
- 8 közepes csempe (2 oszlop; fekvőben 4): hűtővíz, olaj, DPF telítettség, töltőnyomás, akku, DPF előtti hőfok, mért korom, km a legutóbbi regenerálás óta. Nagy szám, felül felirat, színes csík nincs.
- Alatta „Összes érték” lenyíló: mind a 24 érték 4 oszlopban (fekvőben 8); nyitva a 8 csempe helyére kerül. Minden cella koppintható, a részletes oldalra visz.
- Fekvőben: felül állapot | Hibakódok egymás mellett, alatta a csempék.

## 2026-12-16 h: osztásvonalas órák (3. lépés)
- Minden 240°-os óra (Vezetés, Motor, DPF) vonásokra bontva: egy közös SVG-maszk (#gzTk, kb. 46 vonás) a régi ívre; a vonások a mért értékig a jelentésszínnel telnek, a többi halvány (sötétben --s3, nappal #D1D1D6). Vonalvastagság 10, egyenes végek.

## 2026-12-16 i: fénylő regenerálás-kártya (4. lépés)
- #rBig kompakt: bal oldalt nagy szám (#rBigN: telítettség % vagy regeneráláskor a kész %), jobbra cím + egy rövid sor (legfeljebb 2 sor). Vége állapotban nincs szám.
- Háttér --s1, mögötte bal oldalról induló lágy fényfolt: narancs = hamarosan/közben, zöld = vége, nincs fény = messze. Erősség: sötét .55 (közben .75), nappal .32, éjszakai .28 (tompított).
- A felszabadult helyet a 4 óra kapja (állva a grafikon kisebb, az üres alsor eltűnik), így az órák kb. 50%-kal nagyobbak.

## 2026-12-16 j: Előzmények (5. lépés)
- Felül „Elmúlt 30 nap” kártya: 10×3 kapszula (fekvőben 30×1). Üres körvonal = nem vezettél, szürke = vezettél, narancs = volt regenerálás, kék keret = ma. A fejlécben színes jelöléssel: „N nap vezetés · M regenerálás” (ez a jelmagyarázat).
- Vezetési napok: új tároló mp_days (demóban mp_days_demo), a nap akkor kerül bele, ha élő adatnál a sebesség > 3 km/h (csak naptári dátum, legfeljebb 120 nap). Regenerálás-napok a meglévő regenerálás-naplóból. Demóban a vezetési napok szimuláltak.
- Regenerálások kártya: oszlopdiagram helyett szürke területgrafikon (km két regenerálás között, halvány pont = megszakadt). Az összegző számok doboz nélkül, nagyobb számmal.
- Rövidebb üres-állapot szövegek; 760 px alatti magasságon kompaktabb kártyák.

## 2026-12-16 k: minden oldal (1/4)
- Figyelmeztető sáv: --s1 alap, bal oldali lágy fényfolt (piros = veszély, narancs = figyelmeztetés, zöld = rendben), 20 px sarok; nappal .3, éjjel .26 erősség.
- Hibakódok: a lista/üres állapot kitöltő kártyában (24 px); fekvőben a gombok fix magasak.
- Régi hang: a hangkártyák kitöltik a helyet. Regenerálások: a lista kártyája kitölti a maradékot, nem lóg ki 844×330-ban.

## 2026-12-16 l: Megjelenés (2/4)
- A Téma választó helyett 4 nagy kártya (2×2, fekvőben 4×1) kis előnézettel: Automatikus (átlósan félig nappali/félig sötét), Sötét, Nappali, Éjszakai. Kiválasztott = kék keret. A #optTheme rejtve marad, a kártyák azt állítják (mp_theme).

## 2026-12-16 m: Beállítások és Kapcsolat (3/4)
- Beállítások teteje: nagy autókártya (a saját Octavia-vonalrajz, „Škoda Octavia · 2.0 TDI · DSG7 · 2025”, kapcsolat-állapot pöttyel), koppintásra a Kapcsolat oldalra visz. Fekvőben bal oldalt, a lista jobbra.
- Kapcsolat: nagy állapotkártya (Bluetooth-ikon körben, állapot, „Vgate iCar Pro · Bluetooth LE”), mögötte fény: zöld = csatlakozva, narancs = demó/csatlakozás folyamatban, nincs = nincs kapcsolat.
- Az állapot a meglévő setStatus() hívásokból frissül (burkoló függvény, a Bluetooth-kód érintetlen).

## 2026-12-16 n: Eszközök, Gyorsulásmérés, Motorhang (4/4)
- Eszközök: összegző számok doboz nélkül, nagyobb számmal (mint az Előzményeken).
- Gyorsulásmérés: nagyobb idő (64 px; 760 px alatti magasságon 52), nagyobb sebesség, 18 px sarkú eredménycellák 21 px-es számmal.
- Motorhang: a kiválasztott hang kék keret + kék felirat (nem teli kék háttér), 16 px sarok.
- Teszt: a túllógás-ellenőrzés mostantól a lebegő fülsáv tetejéig méri a helyet (álló nézetben).
- 2026-12-16 javítás: iOS-en (Bluefy/WebKit) a lebegő fülsáv elcsúszott, mert a kapszula szélessége a gombok tartalmából számolódott. Most fix méretek: kapszula 280 px (4×64 px gomb), fekvőben 68 px széles oszlop 56 px-es gombokkal.

## 2026-12-16 o: Motorhang – fordulatfüggő hangerő/EQ és DSG-váltás (a felhasználó engedélyével az SMP-hez nyúltunk)
- Cél (a felhasználótól): válogatható hangkönyvtár (sportautók, később vicces hangok, pl. traktor) a saját dízel fordulatára; a hang az autó hangszóróin szól (CarPlay/Bluetooth).
- Új lánc minden hangra: aluláteresztő → mélyszűrő (140 Hz, alapjáraton −5 dB, csúcson +4 dB) → magasszűrő (4 kHz, −3…+2 dB, gázzal több) → fordulatfüggő hangerő (+4,5 dB fordulat-duplázásonként, 800 ford.: −11 dB, 4500: kb. 0 dB, alsó határ 0,3) → váltási hangerő-lyuk → határoló (−10 dB, 4:1).
- DSG-váltás: ha 0,45 mp-en belül >280 ford./perc esés van, miközben a terhelés >25% (nem gázelvétel), 40 ms alatt 0,4-re halkít, 0,15 mp-ig tartja, 0,33 mp-re visszaáll. Demóban és a tesztpedálnál is működik; az OBD lassabb mintavétele miatt a valódi autóban kb. 0,1–0,2 mp késéssel jöhet.
- Háttér: dízelnél a zaj főleg a fordulattal nő (SAE 590127: intenzitás ~ fordulat³), gyorsuláskor +3 dB körül; a profi rendszerek (Wwise/FMOD, REV, BMW ASD) fordulat és terhelés szerint kevernek, EQ-znak.

## 2026-12-16 p: Motorhang – hanggenerátor-szerű beállítások (1. lépés)
- Irány (a felhasználótól): vicc-funkció, mint az utólagos kipufogó-hanggenerátorok (Thor, Maxhaust, Kufatec, Milltek, Leo) – nem élethűség. Hangkönyvtár sportautókkal és vicces hangokkal (első: traktor).
- Motorhang → „Hangerő és pörgés” lenyíló (Maxhaust mintájára): Alapjárati hangerő (alap 40%), Dinamikus hangerő gázon és fordulattal (alap 55% ≈ +11 dB a csúcsig; 65% fordulat, 35% gáz), Gázelvételi hangerő (alap 60%; 1100 ford. fölött, terhelés <15%), Pörgés hangonként (50–140%, a 800–4500-as fordulat ennyire húzza a hang saját tartományát). Mentés: mp_smpset.
- A korábbi fix +4,5 dB/duplázás görbét ez váltja fel. A hangerő felső határa 2×, utána a határoló fog.
- Elrendezés: nyitott beállításnál a hangkártyák és a másik lenyíló rejtve; fekvőben 2×2 csúszka; 420 px alatti magasságon egy sorban a Hang indítása, a hangerő és a két lenyíló, a hangkártyák 8 oszlopban.
- Következik: durrogás váltáskor + launch control, majd Csendes/Sport/Race profilok, utána traktorhang.
- 2026-12-16 javítás: iPhone-on a Motorhang hangkártyái egymásra csúsztak (az iOS-betű magasabb). Most a két lenyíló fejléce álló nézetben is egymás mellett van („Hangerő és pörgés” | „Turbó, pattogás”), a hangkártyák nem lehetnek magasabbak a soruknál (14 px betű). Teszt: gombok átfedése is ellenőrizve, 390×600-on is.

## 2026-12-16 q: Durrogás váltáskor és launch control (2. lépés)
- Motorhang → „Turbó, pattogás”: két új kapcsoló (alapból be, mentés: mp_smpset.shiftPops / launch).
- Durrogás felváltáskor: a DSG-váltás felismerésekor (lásd o) 1–3 gyors durranás, 35% eséllyel az első nagy.
- Visszaváltás gázfröccsel: ha 0,45 mp alatt >350 ford./perc emelkedés van, végig 40% alatti terheléssel, 10 km/h fölött → 2–3 durranás (legfeljebb mp-enként egyszer).
- Launch control: álló autó (<3 km/h, vagy üresben a tesztpedálnál), terhelés >60%, fordulat >2200 → 80–180 ms-onként durranás, minden durranásnál rövid hangerő-letörés (határolón pattogó hang).
- A váltás- és visszaváltás-figyelés a hang indítása után 2 mp-ig nem jelez (indulási ugrás ellen). Sebesség: tesztpedálnál a pedál-szimulációból, egyébként S.v.speed.
- Következik: Csendes / Sport / Race profilok, utána traktorhang.

## 2026-12-16 r: Csendes / Sport / Race hangprofilok (3. lépés)
- Motorhang oldal tetején 3 kapszulagomb egy sorban (#smpProf: Csendes | Sport | Race), kiválasztott = kék keret + kék felirat. 38 px magas (fekvőben 34), az érintési felület ::after-rel 44+ px.
- Egy koppintás mindent beállít (a pörgés és a hangválasztás NEM része, az külön marad):
  - Csendes: alapjárat 20%, dinamikus 30%, gázelvétel 20%, turbó/pattogás/durrogás/launch ki, turbó hangereje 50%.
  - Sport: 40/55/60%, turbó és durrogás be, pattogás és launch ki, turbó 70%.
  - Race: 60/85/90%, minden be, turbó 90%.
- Ha kézzel átállítasz valamit: egyik gomb sem kék, mellettük „Egyéni” felirat; a három profil sosem íródik felül. Az aktív profil az értékekből derül ki (nincs külön tárolva).
- Vezetés nézet: a grafikon fejlécében a hangszóró gomb mellett kis gomb (#sndProf) a profil nevével; koppintásra körbe léptet (Csendes → Sport → Race; Egyéniből Csendesre).
- A turbó, pattogás és turbó hangereje mostantól mentve (mp_smpset.turbo / pops / tv). Új telepítésnél a Sport az alap.
- Mellékjavítás: fekvő 330 px magasan a regenerálás-kártya miatt a Vezetés nézet 8 px-et lógott (régi hiba). 360 px alatti fekvő magasságon a kártya második sora rejtve, kisebb szám és belső térköz.
- Álló nézetben az új sor miatt a hangkártyák kb. 9 px-szel alacsonyabbak (390×600: 32 px, 390×650: 42 px).
- Következik: traktorhang.

## 2026-12-16 s: G-erő mérő (1. lépés – Eszközök oldal)
- Döntések (a felhasználótól): Eszközökben új oldal + később a Vezetés nézetben kis G-pont csempe (2. lépés); kör pöttyel; automatikus irány-kalibrálás; csúcsok csak élőben (nincs mentés).
- Eszközök: kompakt „G-erő” sor (#pg-tools .gentry) a Gyorsulásmérés alatt. Álló nézetben 700 px alatti magasságon a Gyorsulásmérés kártya grafikonja/üres szövege rejtve (különben egymásra csúsztak); fekvőben a G-erő sor a Gyorsulásmérés alatt, a Motorhang jobbra teljes magasságban.
- #pg-g: SVG-kör (1 G külső, 0,5 G szaggatott), a pötty a gyorsulás irányába mozdul (gyorsítás fel, fékezés le, jobbos kanyar jobbra), ~3 mp-es világoskék (--teal) nyomvonal, kék pötty (--tint), 0,8 G fölött narancs (--amber). Négy csúcsérték (gyors., fék, bal, jobb), nagy aktuális érték. Gombok: Engedélyezés, Nullázás, Kalibrálás. Magas álló képernyőn (≥760 px) a csúcsok egy sorban a kör alatt.
- Mérés: DeviceMotionEvent (iOS-en engedélykérés gombnyomásra, mp_gperm). A gravitációt a vízszintes síkhoz használja; az előjelet a képernyő „fel” iránya dönti el (iOS/Android eltérés ellen). Előre irány: alapból a telefon háta, élő OBD-kapcsolatnál a sebesség változásából tanulja (gyorsításnál/fékezésnél, >1 m/s²). Demóban nem tanul. Simítás 0,12 mp.
- Demó: ha nincs valódi érzékelőadat, a demó sebességéből + szimulált kanyarokból mozog.
- Ellenőrizni a telefonon: ad-e a Bluefy mozgásadatot (ha nem, az oldal kiírja: „Nem jön adat az érzékelőből”).
- Következik: G-pont csempe a Vezetés nézetben.

## 2026-12-16 t: Vezetés – alsó grafikon kivéve (a felhasználó kérésére)
- A vonaldiagram (kipufogó-hőfok stb.) rejtve; az elemek (#drvC, #dChartT, #dChartW, #optChart) megmaradtak, csak nem látszanak. A fejlécre koppintás már nem vált grafikont.
- Helyette alul vékony sáv: „Motorhang” felirat + profilgomb (#sndProf) + hangszóró gomb (#sndQuick), 44 px magas.
- A felszabadult helyet a 4 óra kapja (álló nézetben magasabb csempék, fekvőben a sor kitölti a helyet).

## 2026-12-16 u: G-pont csempe választható, fix magasságú regenerálás-kártya
- Beállítások → Vezetés nézet → mezők: új választható érték „G-erő” (DRV.opts.gf). A csempében kis kör (1 G / 0,5 G) kék pöttyel (0,8 G fölött narancs), alatta az aktuális érték („0,27 G”). Koppintásra a G-erő oldalra visz. Engedély nélkül: „koppints → engedélyezés”.
- iOS: ha egyszer már engedélyezted (mp_gperm), újratöltés után az első koppintásnál csendben újra kéri az engedélyt.
- A demó G-szimuláció a Vezetés nézetben is fut, ha van G-csempe.
- A „Grafikon alul” beállítás rejtve (a grafikon már nincs a Vezetés nézetben; #optChart megmaradt).
- Regenerálás-kártya (#rBig) fix magasságú: állva 92 px, fekvőben 66 px (≤560 px magas), 50 px (≤360 px magas). Cím és alsó sor egy sorban, „…”-val vágva – nem ugrál, ha változik a szöveg.

## 2026-12-16 v: Próbaút-napló (hogy Claude lássa, mi történt az autóban)
- Beállítások → „Próbaút-napló” (#pg-trip). Nincs külön indítógomb: élő Bluetooth-kapcsolatnál (S.mode==='ble') automatikusan rögzít, 2 sor/mp, az utolsó kb. 90 percet tartja meg (mp_trip, 15 mp-enként és lap elhagyásakor mentve; ha betelik a tárhely, a legrégebbi adatot dobja). 5 perc szünet után új út kezdődik. Demóban nem rögzít (tesztben TL.force).
- Sorok: idő, az OBD-adat kora (késés), S.v összes számértéke, hang (be, SMP.rpm, rpmG, shiftG), G-erő (hossz, kereszt, kalibrált-e).
- Események ms pontossággal: kapcsolat változása (a kapcsolat megszakadása is), JS-/Promise-hibák, DSG-váltás felismerése, minden durranás (rpm, terhelés), G-irány megtanulása, regenerálás kezdete/vége, hang be/ki, hangprofil.
- Export: „Mentés” (iPhone-on megosztás fájlként, ha a böngésző engedi; különben letöltés), „Másolás” (vágólapra, beilleszthető a chatbe), „Törlés” (megerősítéssel). A JSON-ban a hangbeállítások, a Vezetés-mezők, a talált mérőértékek, a hibakódok és a konzolnapló vége is benne van.
- Beállítások oldal elrendezése: álló nézetben 700 px alatti magasságon az autókártya rajz nélkül, a sorok 44 px; fekvőben (≤420 px magas) 3 oszlop (autókártya | 4 sor | 2 sor). A régi túllógás (figyelmeztető sávval 390×600 és 844×330) is megszűnt.

## 2026-12-16 w: Vezetés – autókép nélkül, teli háttér, nagyobb órák, hanggombok a fülsáv mellett
- A háttérben lévő autórajz (#drvOl) rejtve. Semmi sem áttetsző: a csempék teli --s1 háttérrel; a figyelmeztető sáv teli --s1 + bal oldali fényfolt (narancs/piros/világoskék). A regenerálás-kártya fénye marad (jelzés).
- A „Motorhang” sáv (.dchart) teljesen rejtve. A két gomb (#sndProf, #sndQuick) JS-sel áthelyezve: álló nézetben a lebegő fülsáv két oldalán (bal: profil, jobb: némítás), 50 px-es kerek gombok, csak a Vezetés nézetben látszanak; fekvőben a fejlécben az állapotkapszula előtt.
- Nagyobb órák: a Vezetés-csempék óráinak viewBox-a 120×84 helyett „12 0 96 80” (az üres oldalmargó levágva), így ugyanakkora csempében kb. 25–30%-kal nagyobb az ív és a szám. A csempe belső margója 8 px.
- Megjegyzés: magas álló képernyőn az órákat a csempe szélessége korlátozza, a csempe alja-teteje üresebb.

## 2026-12-16 x: Motorhang oldal átszervezve (a felhasználó kérésére)
- Felül nagy „lejátszó” kártya (#spPlay): a választott hang neve, élő fordulatszám nagy számmal (SMP.rpm, 10-re kerekítve; leállítva „–”), vékony világoskék fordulatsáv, Hang indítása/leállítása (#btnSmp áthelyezve) + Gázpedál gomb (pg-pedal), hangerő-csúszka (#smpVol áthelyezve). Magas álló képernyőn 84 px-es szám.
- Alatta a Csendes/Sport/Race választó (#smpProf áthelyezve), majd listasorok a Beállítások stílusában: Hang kiválasztása › (pg-sndpick: 3 oszlopos nagy hangkártyák, fekvőben 5; választás után magától visszalép; alul „Hangok forrása és licencek” › pg-sndlic), Hangerő és pörgés › (pg-sndvol, 4 csúszka, felirat balra, érték jobbra), Turbó és pattogás › (pg-sndturbo: 4 kapcsoló iOS-stílusú sorokban + turbó hangereje).
- Nincs több lenyíló rész és zsúfolt hangrács. A régi elemek (sndPick, lenyílók, simCard, alsó gombsor) rejtett tárolóban (#sndHold), az ID-k és kezelők változatlanok (JS-sel áthelyezve).
- Kivéve (a felhasználó kérésére): „Régi hang” és „Új felvétel” mindenhonnan (Motorhang, Eszközök kártya), a Beállítások → Hangbeállítás sor (csak a régi hanghoz tartozott), és a „Szimuláció (régi)” hang a listából. Az oldalak (pg-sndold, pg-sndrec, pg-setsnd) megmaradtak, csak nem érhetők el.

## 2026-12-16 y: Gázpedál közvetlenül a Motorhang oldalon
- A lejátszó kártya „Gázpedál” gombja (#spPedal) már nem visz külön oldalra: nyomva tartva maga a pedál (PEDAL.down), elengedve visszaesik alapjáratra. Ha a hang nem szól, az első nyomás elindítja. Nyomás közben kék háttér.
- pedalActive() mostantól a Motorhang oldalon is igaz, ha ott használtad a gombot (PEDAL.snd); az oldal elhagyásakor visszaáll a normál (demó/élő) fordulatra. Élő Bluetooth-kapcsolatnál nem működik (a valódi gázpedál számít).

## 2026-12-17 z: Egy forrás a DPF-állapotnak (az átvilágítás 1. lépése)
- Az átvilágítás (dizájnkutatás doksi) legnagyobb hibája: ugyanaz a DPF-állapot oldalanként más számmal és mondattal jelent meg (a „Minden rendben” sor a maximumhoz, a többi a tanult küszöbhöz viszonyított; négy helyen külön megírt szövegek), sok szöveg „…”-val levágva.
- Új közös függvény: dpfState() → {k: on | done | ready | soon | far, pct, n, t (cím), line (sor), line2 (sor a nagy szám mellé), main (DPF oldal fő szövege)}. Ezt használja: regenerálás-kártya (regenInfo), figyelmeztető sáv, Autó állapot és figyelmeztetések, „Minden rendben” sor, Vezetés jegyzet és DPF-csempe, DPF oldal (fcMain, regenProg).
- Km-szöveg egységesen dpfKm(): 1 km alatt „1 km-en belül”, 10 alatt egy tizedes, felette 10-re kerekítve.
- Rövid, előre megírt szövegek (nincs „…”): „Hamarosan regenerál”, „Regenerálás bármikor indulhat” / „Bármikor indulhat”, „Regenerál – ne állítsd le”, „Még kb. X perc · Y% kész”, „Hamarosan kész”. A nagy szám elmarad, ha nem hordoz információt (küszöb felett, illetve 99,5% kész fölött), így a cím nem vágódik.
- Autó piros sáv: „Továbbá: …” felsorolás helyett „· +N további”. Hibakódok sor: „Még nincs kiolvasva”. DPF oldal alsó sora rövidítve („Küszöb 22,1 g · egy hosszabb út segít”, „X g/100 km · küszöb Y g (tanult/becsült)”).
- Teszt: egy pillanatban minden helyen ugyanaz a % és mondat; 390 és 844 szélességen egyik figyelt szöveg (rBigT/S, heroT/S, alertT/S, dqS, fcMain/Sub) sem lóg túl.

## 2026-12-17 aa: Autó oldal – 3 próbaváltozat (az átvilágítás 3. lépése)
- Új próbaoldal: Beállítások → Fejlesztői eszközök → „Autó oldal – 3 változat (próba)” (#pg-carlab). A mostani Autó oldal érintetlen. Felül váltó (Állapot | Tárcsák | Autórajz), a választás mentve (mp_carlab).
- A – Állapot: nagy állapotkártya egy mondattal és színes fényfolttal (zöld rendben, narancs figyelmeztetés, piros veszély, világoskék hideg), alatta 4 csempe (hűtővíz, olaj, DPF, akku) és a Hibakódok sor. Fekvőben a kártya balra, a csempék jobbra.
- B – Tárcsák: három osztásvonalas óra (Motor hőfok, DPF %, hibakódok száma), alattuk egy állapotsor és 3 kis érték (hűtővíz, akku, töltőnyomás).
- C – Autórajz: állapotsor, középen az Octavia-rajz (a motor- és a kipufogórész kiszíneződik: hideg motor világoskék, melegedő narancs; DPF hamarosan/közben narancs), alatta 4 érték pöttyel (Motor, DPF, Akku, Hibakód).
- Mindhárom ugyanazt az élő adatot használja: carIssues() és a közös dpfState(). A próbaoldalon nincs figyelmeztető sáv (mint az Autó oldalon). Javítva: a DPF-sorban nem ismétlődik a %.

## 2026-12-17 bb: Új Autó oldal = a választott „Állapot” változat (A)
- A felhasználó a próbaoldal 1. változatát választotta. A mostani #pg-car át lett alakítva (minden ID és funkció megmaradt):
  - Nagy állapotkártya (#carHero) kitölti a helyet; cím 34 px (700 px alatti magasságon 28), alcím 17 px legfeljebb 2 sorban; a pötty helyett bal alsó fényfolt a jelentésszínnel: zöld rendben, narancs figyelmeztetés, piros veszély, világoskék hideg motor (új „cold” állapot, ha a fő figyelmeztetés „Hideg…”). Kapcsolat nélkül a Csatlakozás / Demó gombok a kártyában maradnak.
  - Alatta 4 csempe: Hűtővíz, Olaj, Telítettség (DPF, a közös dpfState-ből), Akku (ADM). A többi érték (töltőnyomás, DPF előtt, korom, regen óta…) az „Összes érték” alatt van.
  - Utána a Hibakódok sor az Olvasás gombbal, végül az „Összes érték” lenyíló; nyitva elrejti az állapotkártyát és a csempéket.
  - Fekvőben: állapotkártya balra teljes magasságban, jobbra 2×2 csempe + Hibakódok + Összes érték; nyitott listánál a lista a teljes szélességet kapja.
- A próbaoldal (#pg-carlab) egyelőre megmaradt a Fejlesztői eszközök alatt, összehasonlításhoz.

## 2026-12-17 cc: Kontraszt (átvilágítás 4. lépés, 1/6)
- Sötét téma: --soft #98989F → #AEAEB2, --dim #8E8E93 → #A1A1A6, --tint #0A84FF → #409CFF (kék szöveg a --s2 kártyán 3,8 → 5,0:1; másodlagos szöveg --s2-n 4,3 → 6,4:1).
- Éjszakai téma: --soft → #8A8A90, --dim → #737378, --tint → #4A88DD (eddig 2,6–3,8:1 volt, most ~4,5–5:1 a kártyákon; a téma továbbra is tompa).
- Nappali téma változatlan (már megfelelt). A detektor kontrasztjelzéseiből egy maradt: aktív fülsáv-gomb (kék ikon --s3-on, 4,0:1 – ikonnál elég, a feliratoknál rendezzük).

## 2026-12-17 dd: Üres állapotok (2/6)
- Ha egy kártyán nincs még adat (Gyorsulásmérés, Regenerálások, Gyorsulás eredmények), a „– – 0” számsor rejtve; a kártya közepén 16 px-es mondat mondja meg, mi a teendő. Az Eszközök kártyán 700 px alatti magasságon is látszik (ott eddig rejtve volt a grafikon-rész).
- Szövegek rövidítve: „Még nincs mérés. Koppints ide, élesítsd állva, aztán indulj.”, „Még nincs regenerálás. Menet közben magától rögzül.”, „Még nincs mérés. Az Eszközök → Gyorsulásmérés oldalon mérhetsz.”

## 2026-12-17 ee: Ikonok (3/6)
- A lista- és kártyaikonok színes alapja (lila, kék, türkiz, narancs) semleges lett: --s3 alap, szövegszínű rajz (minden témában). Ok: „egy szín = egy jelentés” – a narancs csak figyelmeztetés lehet, a többi szín nem hordozott jelentést. A .cbi ikonok (autókártya) változatlanok.
- Új ikonok: gf (G-erő: célkereszt-kör pöttyel), log (Próbaút-napló: jegyzettábla), vol (Hangerő és pörgés: csúszkák). Eddig a G-erő a Gyorsulásmérés stopperét, a napló a Vezetés ikonját, a hangerő a Megjelenés napját használta.

## 2026-12-17 ff: DPF oldal – állapotkártya (4/6)
- A felső kártya (#fcCard) az Autó oldal állapotkártyájának stílusát kapta: 24 px sarok, bal alsó fényfolt a közös dpfState szerint (narancs: hamarosan / küszöb felett / regenerál; zöld: kész; egyébként nincs fény), fő szöveg 30 px (700 px alatt 26, fekvő alacsonyon 22), alcím 15 px.
- A „Következő regenerálás” felirat a kártya tetején rejtve (ellentmondott a „Most regenerál” szövegnek, és felcím volt). Regenerálás közben és után az alcím a dpfState sora („Még kb. X perc · Y% kész”, „Hamarosan kész”, „Lefutott …”).
- A külön narancs regenerálás-sáv (#regenBanner) rejtve – ugyanezt a kártya mutatja; az elemei (regenProg, regenBar) megmaradtak.
- Álló nézetben a kártya kitölti a helyet (nincs üres rész a csempék alatt). Fekvő, alacsony képernyőn kompaktabb csempék (eddig a DPF előtt/után csempe alja levágódott).

## 2026-12-17 gg: Próbaoldal ki, feliratok a fülsávon (5–6/6)
- Az „Autó oldal – 3 változat (próba)” bejegyzés rejtve a Fejlesztői eszközök alatt (a #pg-carlab oldal megmaradt, de nem érhető el).
- Fülsáv: az ikonok alatt 10 px-es felirat (Autó, Vezetés, Eszközök, Előzmények), gombmagasság 56 px; álló nézetben a kapszula 280 px, a feliratok kiférnek. Aktív gomb: kék ikon és felirat --s2 alapon (a --s3-on 4,0:1 volt, --s2-n 5,0:1). A Vezetés nézet két kerek gombja a magasabb fülsávhoz igazítva (52 px).
- A detektor a 10 px-es feliratokat „kis UI-szöveg”-nek jelzi: tudatos kivétel (az iOS fülsáv is ekkorát használ, és az ikon a fő jel).
- Ezzel az átvilágítás 4. lépése kész: kontraszt, üres állapotok, ikonok, DPF oldal, fülsáv.

## 2026-12-17 hh: Egységes DPF-név (ismételt mérés után, 1/3)
- A százalékos érték neve mindenhol „DPF-telítettség” (eddig: „Telítettség” az Autó csempén, „DPF telítettség” a Vezetés csempén és a mezőválasztóban, „telítettség” a mondatokban, „Telítettség az elmúlt percekben” a DPF grafikonon).
- A DPF oldal grammban mért csempéje „Korom” (eddig „Koromtelítettség”, pedig nem százalék); mellette marad a „% a küszöbig”.

## 2026-12-17 ii: Súgó a szakszavakhoz (2/3)
- A részletes oldalakon (DPF, Motor) a szakszavak halványan pontozott aláhúzást kapnak (.gl); koppintásra (vagy Enter/szóköz) alulról felcsúszó lap (#glSheet) mutat egy-két mondatos magyarázatot, „Értem” gombbal / háttérre koppintva / Esc-pel zárható. Fekvőben a lap jobbra, 420 px széles.
- Fogalmak (GLOSS.GL): DPF-telítettség, Korom, Regenerálás (regen óta sorok), Küszöb („% a küszöbig”), Megszakított regenerálás, Hamu, Hőfok a DPF előtt/után, Töltőnyomás, Terhelés, Szívólevegő, Akku. A jelölés felirat-egyezés alapján automatikus; gombokon belül nem jelöl (ott a koppintás navigál).
- Mellékjavítás: fekvőben a fülsáv gombjai 64 px szélesek (oszlop 74 px), mert az „Előzmények” felirat levágódott.

## 2026-12-17 jj: Kapcsolati hibák – teendő és újracsatlakozás (3/3)
- Menet közbeni kapcsolatszakadás (a Bluetooth-kód „Kapcsolat megszakadt” státusza alapján, a kódhoz nem nyúltunk): S.lostAt rögzül (30 percig érvényes).
  - Autó: az állapotkártya narancs fénnyel „A kapcsolat megszakadt” + „Gyújtás be? Az adapter a helyén? Koppints az Újracsatlakozásra.”, a gomb felirata „Újracsatlakozás” (ugyanaz a csatlakozási folyamat).
  - Minden más oldalon (a Vezetés nézetben is) figyelmeztető sáv: „A kapcsolat megszakadt · Koppints ide az újracsatlakozáshoz”; a sávra koppintva megnyílik a csatlakozás lap és indul a csatlakozás.
  - A fejléc kapszulája rövidebb: „Megszakadt” (a hosszú felirat levágta az oldal címét).
- Csatlakozási hiba után a lap fő gombja „Újrapróbálás” feliratú (amíg a hibaszöveg látszik); külön gomb nem kell, a meglévő teendő-szövegek (Bluetooth, adapter, gyújtás) maradtak.

## 2026-12-17 kk: Kapcsolódás – három módszer a motorvezérlőhöz (első valódi autós teszt után; a felhasználó engedélyével módosítva)
- Első valódi teszt: az adapter (IOS-Vlink) kapcsolódik, de a 0100-ra járó motornál is „NO DATA” jött. Ok valószínűleg: a 2025-ös Octavia biztonsági kapuja (gateway) a közvetlen 7E0 címzést eldobja.
- initElm: ATZ/ATE0/ATL0/ATS0/ATH0/ATAT1 után három módszer sorban, amíg a 0100 válaszol: a = ATSP6 + ATSH7E0 + ATCRA7E8 (eddigi), b = ATSP6 + ATSH7DF (szabványos, mindenkinek szóló kérdés) + ATCRA7E8, c = ATSP0 + ATAR (automatikus protokoll, 9 mp; utána megpróbálja visszatenni a 7E8 szűrőt). A bevált módszer mp_obdmode-ban, legközelebb azzal kezd; S.obdMode-ban is. Minden próbálkozás bekerül a naplóba.
- A Bluetooth-kapcsolat és a többi lekérdezés nem változott (a fejléc-beállítás csak az initElm-ben volt).
- Teszt szimulált adapterrel: csak-7DF autó → b; közvetlen → a; csak automatikus → c; semmi → érthető hiba; megjegyzett b → rögtön azzal kezd.

## 2026-12-17 ll: Bluetooth-kapcsolódás – ismert adapter, beragadt lista, bontás hiba után (a felhasználó engedélyével)
- Valódi teszt: egy sikertelen próbálkozás után a Bluefy nem hozta fel többé az eszközlistát (a régi GATT-kapcsolat nyitva maradt, a Bluefy „háttérkapcsolat” engedéllyel fogta az adaptert), az app az „Eszköz választása…” lépésben ragadt.
- ELM.connect: (1) indulás előtt bontja az esetleges régi kapcsolatot; (2) ha volt már sikeres adapter (mp_bledev: id + név) és van navigator.bluetooth.getDevices, lista nélkül közvetlenül csatlakozik hozzá (8 mp időkorlát; ha nem megy, 60 mp-ig nem próbálja újra, jön a lista); (3) a requestDevice-t 20 mp időkorlát védi (PickerTimeout) – a lap érthető teendőt ír (Bluetooth ki-be a Beállításokban, adapter ki-be, Bluefy újranyitása).
- doConnect hibánál: ELM.disconnect() – nem marad nyitva kapcsolat. A saját bontás nem jelenik meg „Kapcsolat megszakadt”-ként (ELM.quiet jelző).
- Teszt teljes szimulált adapterrel (GATT, értesítések, ELM-válaszok): első csatlakozás listával → mentés; újratöltés után lista nélkül; nem válaszoló autó → bontás, hamis megszakadás-jelzés nélkül; beragadt lista → 20 mp után hiba és teendő.
- Kiegészítés (2026-12-17 19:07): a lista nélküli csatlakozás akkor is próbálkozik, ha az app még nem mentette az adaptert: a Bluefy által megjegyzett eszközök (getDevices) közül név alapján választ (v-link / obd / vgate / icar / elm). A megtalált eszközök neve a naplóba kerül. Ok: a valódi teszten a lista egyáltalán nem jött fel (PickerTimeout), de a Bluefy a korábbi kiválasztás miatt emlékszik az IOS-Vlinkre.
- Kiegészítés (2026-12-17 19:12): a valódi napló szerint a Bluefy az emlékezett eszközt név nélkül adja vissza (csak azonosító). Ha pontosan egy emlékezett eszköz van, név nélkül is azt próbálja (8 mp időkorláttal), csak utána jön a lista.

## 2026-12-17 19:20 – mm: Napló olvashatóvá tétele
- A Konzol és napló doboza eddig kilógott, és a gombok alá csúszott (valódi telefonos képen látszott). Most a doboz a helyén görget, és mindig az utolsó sor látszik (ResizeObserver).
- Új „Másolás” gomb: a teljes napló a vágólapra kerül, és beilleszthető a chatbe. A „Napló letöltése” rövidebb nevet kapott: „Letöltés” (ID-k változatlanok).

## 2026-12-17 19:22 – nn: 29 bites CAN (a valódi autó protokollja)
- A Car Scanner kiírta: a 2025-ös Octavia ISO 15765-4 CAN, **29 bites** azonosítóval, 500 kbaud. Az app eddig csak 11 bites címzéssel próbált (7E0/7DF), ezért jött mindenre NO DATA.
- Új módszerek elöl: d = ATSP7 + ATSH18DA10F1 + ATCRA18DAF110 (közvetlenül a motorvezérlőnek, a 22-es lekérdezésekhez is ez kell), e = ATSP7 + ATSH18DB33F1 + ATAR (mindenkinek szóló). Utánuk jönnek a régiek. Az automatikus keresés (c) előtt ATD alaphelyzet, mert a beragadt 11 bites fejléc elrontotta.
- A bevált módszert továbbra is megjegyzi (mp_obdmode).

## 2026-12-17 19:30 – oo: emlékezett adapter „felébresztése”
- A közvetlen csatlakozás a Bluefy-ban rögtön „(2)” hibával elhasalt. A csatlakozás előtt most legfeljebb 6 mp-ig figyeli az adapter hirdetését (watchAdvertisements), ahogy a Web Bluetooth a megjegyzett eszközöknél előírja. A napló kiírja, hogy látszik-e az adapter, és a hiba teljes nevét is.

## 2026-12-17 19:35 – pp: csak a motorvezérlő válaszolhat
- A valódi autón a szabványos 29 bites módszer (e) működött, de két vezérlő felelt mindenre (pl. „410400 410400”). A hibakód-olvasó a második válasz elejét kódnak vette, így jött egy hamis „C0300”.
- Javítás: ha az e módszer működik, utána beállítja az ATCRA18DAF110 szűrőt (csak a motorvezérlő válasza), és újra kipróbálja. Ha így nem jön válasz, marad szűrő nélkül.
- Kiegészítés (19:40): a napló 400 helyett 4000 sort őriz, hogy a Másolásnál a csatlakozás eleje (mérőérték-keresés) is benne legyen.

## 2026-12-17 19:45 – qq: szabványos PID-felmérés, töltőnyomás és olaj tartalék (engedéllyel)
- A felhasználó engedélyezte a lekérdezések módosítását (töltőnyomás, olaj, DPF), hogy a 2025-ös EA288 Evo motoron is működjenek.
- Csatlakozáskor (probe elején) felméri a támogatott szabványos PID-eket (0100…01C0 bitmaszkok). Ezek a naplóba kerülnek, és a fontosabbakról (7A, 7C, 8B, 70, 87, 5C, 6F) egy-egy nyers minta is.
- Szívócsőnyomás: ha a 010B nem támogatott, akkor a 0187-ből vagy a 0170-ből olvassa (1/32 kPa). Olaj: ha a Skoda-specifikus nincs meg, a szabványos 015C-ből.
- A DPF-hez a 018B (normalizált regen-trigger) a következő lépés lehet, a mintától függően.

## 2026-12-17 19:50 – rr: valódi autó: DPF a szabványos 018B-ből, töltőnyomás javítva, csak a motorvezérlő
- A valódi napló szerint a 2025-ös Octavia sok szabványos PID-et ismer (pl. 5C olaj, 70 töltőnyomás, 7A DPF-nyomáskülönbség, 8B utókezelés-állapot, A6 km-óra), de a régi Skoda-specifikus 22-es kérdésekre nem válaszol (a 2609 kivételével).
- 0170 helyes olvasása: A bit1 = mért nyomás A, értéke a D–E bájt (1/32 kPa). Eddig rossz bájtot olvasott.
- 018B: C bájt = normalizált regen-trigger (100% = küszöb). Ha nincs korom-g érték, a dpfState ezt használja DPF-telítettségnek. B bit0 = regenerál (regenStd). 017A = DPF-nyomáskülönbség (dpfDp, kPa) – egyelőre csak tárolva.
- Két vezérlő felelt mindenre (a második okozta a hamis C0300-at). Az e módszer után ATH1-gyel megnézi, ki felel a 0160-ra (csak a motorvezérlő), és ATCRA-val csak őt figyeli. Ha a közvetlen címzés (18DAxxF1) is működik, átvált rá (a 22-es Skoda-kérdésekhez ez kellhet).

## 2026-12-17 19:55 – ss: 11 bites UDS-próba (csak napló)
- A valódi napló alapján a szűrés működik: már csak a motorvezérlő (18DAF101) felel. A 018B szerint a DPF 76,5%-on áll, az olaj 75 °C. A 0178 négy kipufogó-hőfokot ad (~190–220 °C alapjáraton).
- A 22-es Skoda-kérdésekre a 29 bites OBD-cím „7F2211”-et ad (a szolgáltatást nem ismeri). Ha nincs találat, a probe egyszer kipróbálja a 11 bites 7E0/7E8 címet (22F190 VIN, 22F187, 22208B, 2211BE, 221057), csak naplóz, aztán visszaáll.

## 2026-12-17 20:00 – tt: egységes DPF-forrás (sootOf, isRegen)
- A valódi autón az Összes érték „DPF-telítettség” mezője üres maradt, mert több helyen külön számolt a korom-grammból. Most minden hely a sootOf(v) és az isRegen(v) függvényt használja. Ha nincs gramm-érték, a szabványos 018B trigger (%) a küszöbhöz mért egyenértékű grammá alakul, így a százalék mindenhol ugyanaz. A regenerálást a 018B regen-bitje is jelzi (nem csak a DPF előtti hőfok).
- A gramm-mezők (Korom mért/szám.) továbbra is csak valódi grammot mutatnak.

## 2026-12-17 20:05 – uu: DPF-hőfokok a 0178-ból, címpróba az [ECM] értékekhez
- A Car Scanner „DPF input temperature” értéke (151,4 °C) pontosan egyezik a szabványos 0178 2. érzékelőjével. Ezért: tBefore = EGT B1S2, tAfter ≈ EGT B1S3 (ha nincs Skoda-specifikus érték). Így a regenerálást a hőfok is jelzi.
- A Car Scanner eléri a Skoda-specifikus [ECM] értékeket (korom 19,9 g, 160 km regen óta, hamu 0 g, 5,83 h). Ha nincs találat, a probe egyszer (munkamenetenként) végigpróbál 5 címet (18DA10F1, 18DB33F1, 7E0, 7DF, 710): 22F190, 22208B, 1003 után újra 22208B. Csak naplóz, utána visszaáll.
- Kiegészítés (20:10): az OBDb (nyílt VAG-adatbázis) szerint a régebbi Skoda-értékek 11 bites 7E0-n érhetők el (pl. 22114F korom szám., 2609, 1ABE korom mért, 1ABA km regen óta), az újabb VAG-ok viszont 29 bites VW-diagnosztikai címet is használnak (17FC00xx kérés / 17FE00xx válasz). A címpróba most ezt próbálja elsőként (01, 10, 11 címmel, flow controllal), aztán 18DA10F1-et és 7E0-t.
- Kiegészítés (20:15): az 5 cím mindegyike NO DATA volt. Új gyanú: az adaptív időzítés (ATAT1) a gyors OBD-válaszokhoz rövidült, a gateway-en átmenő UDS-válasz lassabb. A próba most ATAT0 + ATSTFF (~1 s) mellett fut (7E0 szűrővel és anélkül, 17FC0001, 18DA10F1, 7DF), 1003 munkamenettel is, utána visszaállítja (ATST32, ATAT1).
- Kiegészítés (20:10): a lassú címpróba is mindenhol NO DATA volt (7E0 szűrővel/nélkül, 1003 munkamenet, 17FC0001, 18DA10F1, 7DF). A Car Scanner másképp éri el az [ECM] értékeket, ezt kívülről nem látjuk. A címpróba alapból kikapcsolva (mp_addrprobe=1 kapcsolja be), hogy ne lassítsa a csatlakozást.

## 2026-12-17 20:20 – vv: Skoda-értékek a Car Scanner naplójából (17FC0076)
- A Car Scanner exportált naplója megmutatta: az EA288 Evo Skoda-specifikus értékei a VW 29 bites diagnosztikai címen érhetők el: ATSP7, ATCP17, ATSHFC0076, ATCRA17FE0076, ATFCSH17FC0076, ATFCSD300000, ATFCSM1. A válasz előtt jöhet „7F2278” (várj), ezt kiszűrjük.
- A Car Scanner képernyőjével ellenőrzött kódok: 208B korom számított (u16·0,01 g), 208C korom mért (s16·0,01 g), 2089 km a legutóbbi regenerálás óta (u16·0,1), 4031 km gyűjtő üzemmódban (u8·8), 449B DPF be (u16·0,1−273,1 °C), 449A DPF ki, 3D7F DPF felület, 406B hamuhatár (u16·0,008 g).
- Csatlakozáskor egyszer kipróbálja (S.vag76). Ha működik, a lassú ciklusban (kb. 2,5 mp-enként) olvas, minden 20. ciklusban az összeset, aztán visszaáll a szabványos OBD-címre.
- A DPF-% továbbra is a motorvezérlő saját triggeréből (018B) jön, ha van. A gramm csak kijelzés. Ha nincs trigger, a mért és a számított korom közül a nagyobbat veszi (a VW is a nagyobbat figyeli).

## 2026-12-17 20:30 – ww: hanggenerátor késése (valódi autó)
- Ok: a fordulat ciklusonként egyszer frissült, és a hangmotor csak a ciklus végén kapta meg (öt kérdés után, a lassú blokkban 1–2 mp-es szünetekkel). A 29 bites CAN + BLE-n ez kb. 0,3–0,5 mp késés volt, időnként 1–2 mp.
- Javítás: ha szól a hang, a fordulat minden második kérdés után frissül, és azonnal a hangmotorba megy (sndPush). A ritka értékek ritkábban jönnek (töltőnyomás minden 3., hűtővíz minden 10. ciklusban, lassú blokk 20, Skoda-blokk 60 ciklusonként). A szabványos kérdések időkorlátja 2,5 helyett 1,2 mp, így egy elveszett válasz rövidebb szünetet okoz.
- Szimulációban (45 ms/kérdés): hangfrissítés medián 243 ms → 46 ms, 20 helyett 114 frissítés 6 mp alatt.
- Kiegészítés (20:35, a felhasználó kérésére): ha szól a hang, CSAK a hanghoz kell adatokat kérdezi: fordulat (minden második kérdés), terhelés, töltőnyomás, és minden 5. körben a sebesség (az indítási durrogáshoz). Hűtővíz, olaj, DPF, akku és Skoda-értékek ilyenkor nem frissülnek. A hang kikapcsolása után minden visszaáll.
