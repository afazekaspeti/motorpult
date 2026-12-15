# Motorpult – design

Irány (2026-12, a felhasználó választása): **Apple-szerű, letisztult**, natív iPhone-érzés. Működtető (Operate) felület: autóban, tartóban, nappal és éjjel, egy pillantásra olvasható.

## Alapok
- Sötét, iOS-es csoportos felületek: háttér `#000`, kártya `#1C1C1E`, emelt `#2C2C2E`, `#3A3A3C`; elválasztó `rgba(84,84,88,.55)`; keretek nincsenek.
- Szöveg: fehér; másodlagos `#98989F`; harmadlagos `#8E8E93`.
- Egy kiemelő szín: rendszerpiros `#FF453A` (aktív fül, pedál, csúszkák). Állapotszínek: zöld `#30D158` (rendben), narancs `#FF9F0A` (figyelem/meleg), kék `#0A84FF` / `#64D2FF` (hideg, fókusz).
- Betű: rendszerbetű (SF Pro); számok: `ui-rounded` (SF Pro Rounded), táblázatos számjegyekkel. Nincs letöltött webfont.
- Nagy fejléc: az aktuális fül neve (30 px, 700), mellette állapot-kapszula.

## Elemek
- Fülsáv: 6 ikon + felirat (11 px), áttetsző anyag (blur), aktív = piros. Fekvőben bal oldali sáv.
- Szegmentált kapcsoló: UISegmentedControl (szürke sín, `#636366` aktív szegmens, 32 px).
- Gombok: 14 px sarok, 50 px magas; elsődleges fehér/fekete, másodlagos szürke, veszélyes piros árnyalatú.
- Kártyák 16–18 px sarokkal, árnyék és keret nélkül. Figyelmeztetés: piros árnyalatú felület, lüktetés nélkül.
- Mozgás: 150–250 ms, `cubic-bezier(.22,1,.36,1)`, gombnyomásra 0,97-es zsugorodás.

## Hátravan (következő lépések)
Állapot-összefoglaló a Műszerfal tetején, üres állapotok (Kódok, 0–100), DPF és 0–100 kitöltése, Hang fül rendezése.
