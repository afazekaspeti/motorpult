# Motorpult – design

Irány (2026-12, a felhasználó választása): **Apple-szerű, letisztult**, natív iPhone-érzés. Működtető (Operate) felület: autóban, tartóban, nappal és éjjel, egy pillantásra olvasható.

## Alapok
- Sötét, iOS-es csoportos felületek: háttér `#000`, kártya `#1C1C1E`, emelt `#2C2C2E`, `#3A3A3C`; elválasztó `rgba(84,84,88,.55)`; keretek nincsenek.
- Szöveg: fehér; másodlagos `#98989F`; harmadlagos `#8E8E93`.
- Egy kiemelő szín: rendszerpiros `#FF453A` (aktív fül, pedál, csúszkák). Állapotszínek: zöld `#30D158` (rendben), narancs `#FF9F0A` (figyelem/meleg), kék `#0A84FF` / `#64D2FF` (hideg, fókusz).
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
