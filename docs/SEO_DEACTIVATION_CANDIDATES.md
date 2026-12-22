# SEO stránky – kandidáti na deaktivaci / přesun do PSČ

Pracovní seznam míst, u kterých zvažujeme deaktivaci samostatné SEO landing page a případné přesunutí či rozšíření obsahu v PSČ vrstvě. **Deaktivace SEO stránky neznamená zrušení místa, nezájem ani omezení jeho pokrytí. Naopak: cílem je dát danému místu více prostoru a podrobnější turistické informace, pokud to dává smysl.**

V PSČ vrstvě můžeme podle možností nabídnout více zajímavých míst v okolí, podrobnější popis a fotografie, praktické informace, otevírací dobu a odkazy na nákup vstupenek, pokud se k místu vztahují. Kandidát se zatím pouze eviduje; deaktivace ani přesun se tím automaticky neschvalují.

## Jak položku posoudit

- **SEO URL / místo:** název a cesta stránky v `seo-pages/places/`.
- **Země / oblast:** pro orientaci a seskupení.
- **Návrh:** `Deaktivovat SEO + rozšířit PSČ` / `Prověřit`.
- **Důvod / záměr:** proč zvažujeme samostatnou SEO stránku a jak lze místo lépe pokrýt v PSČ vrstvě.
- **PSČ / cílová oblast:** kód nebo oblast, kam případně obsah přesunout; ověřit cílový záznam.
- **Obsah k rozšíření:** další místa v okolí, popisy, fotografie, praktické informace.
- **Otevírací doba / vstupenky:** doplnit, pokud jsou relevantní, a ověřit aktuální zdroje.
- **Kontrola:** odkazy, fotografie, jazykové verze (7 jazyků), sitemap, mapa a interní odkazy.
- **Stav:** `K prověření` / `Schváleno` / `Hotovo` / `Zamítnuto`.
- **Poznámky / datum:** doplňující informace a datum rozhodnutí.

## Kandidáti

| Místo / SEO URL | Země / oblast | Návrh | Důvod / záměr | PSČ / cílová oblast | Obsah k rozšíření | Otevírací doba / vstupenky | Kontrola | Stav | Poznámky / datum |
|---|---|---|---|---|---|---|---|---|---|
| Hora Říp | Česko – Ústecký kraj | Deaktivovat SEO + rozšířit PSČ | Významný přírodní a poutní cíl; zachovat a rozšířit turistické pokrytí | Prověřit cílové PSČ / oblast | Hora, výstupové trasy, okolní místa, fotografie a praktické informace | Prověřit relevantnost | | K prověření | |
| Máchovo jezero | Česko – Liberecký kraj | Deaktivovat SEO + rozšířit PSČ | Rekreační oblast; místo zrušení stránky rozšířit nabídku míst a aktivit v okolí | Prověřit cílové PSČ / oblast | Jezero, pláže, aktivity, okolní obce a zajímavosti | Prověřit sezónní provoz a případné vstupné / lístky | | K prověření | |
| České Švýcarsko | Česko – Ústecký kraj | Deaktivovat SEO + rozšířit PSČ | Rozsáhlá oblast s mnoha cíli; rozdělit a podrobněji pokrýt zajímavá místa v PSČ vrstvě | Prověřit vhodná PSČ / oblast | Přírodní cíle, obce, trasy, vyhlídky a fotografie; ověřit jednotlivé lokality | Prověřit u konkrétních placených či návštěvnických míst | | K prověření | |
| Pravčická brána | Česko – Ústecký kraj, České Švýcarsko | Deaktivovat SEO + rozšířit PSČ | Unikátní přírodní cíl; zachovat význam a dát mu prostor v podrobnějším regionálním pokrytí | Prověřit cílové PSČ / oblast | Pravčická brána, přístupové trasy, okolní cíle a praktické informace | Ověřit aktuální přístup, provoz a případné vstupné | | K prověření | |
| Hrad Bezděz | Česko – Liberecký kraj | Deaktivovat SEO + rozšířit PSČ | Významná památka; rozšířit její prezentaci a nabídku okolních míst v PSČ vrstvě | Prověřit cílové PSČ / oblast | Hrad, okolní krajina, další památky a fotografie | Ověřit aktuální otevírací dobu a prodej vstupenek | | K prověření | |

## Kontrolní seznam před deaktivací

- [ ] Potvrdit rozhodnutí o deaktivaci samostatné SEO stránky; zápis kandidáta sám o sobě nestačí.
- [ ] Naplánovat odpovídající nebo bohatší pokrytí místa v PSČ vrstvě.
- [ ] Ověřit cílové PSČ / oblast a přenést či rozšířit popisy, fotografie a další relevantní obsah.
- [ ] Doplnit okolní zajímavá místa, pokud to dává smysl.
- [ ] U relevantních cílů ověřit otevírací dobu, návštěvní pravidla a odkazy na vstupenky.
- [ ] Prověřit interní odkazy, mapové zobrazení a sitemap.
- [ ] Ověřit, že změna neporuší jiné stránky ani generování a zachovat jazykové verze dle standardu.
- [ ] Spustit CI a zkontrolovat výsledek.
- [ ] Po úspěšné kontrole označit položku `Hotovo` a uvést commit / CI.

## Pravidla

- Kandidáty zapisovat sem, nikoli rovnou deaktivovat.
- Deaktivace SEO stránky není odstranění destinace ani snížení její důležitosti. Cílem je vhodnější a pokud možno bohatší pokrytí v PSČ vrstvě.
- Zachovat významné a unikátní turistické cíle; rozhodovat podle přínosu a možnosti kvalitnějšího pokrytí, ne pouze podle velikosti místa.
- Změny provádět až po výslovném rozhodnutí a následné kontrole CI.
