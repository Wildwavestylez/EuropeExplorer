# SEO stránky – kandidáti na deaktivaci / přesun do PSČ

Pracovní seznam míst, u kterých zvažujeme vypnutí SEO landing page nebo přesun informací do PSČ vrstvy. Záznam v tomto dokumentu **není pokyn k deaktivaci** – každou položku nejdřív posoudit a rozhodnutí potvrdit.

## Jak položku posoudit

- **SEO URL / místo:** název a cesta stránky v `seo-pages/places/`.
- **Země / oblast:** pro orientaci a případné seskupení.
- **Návrh:** `Deaktivovat SEO` / `Přesunout do PSČ` / `Prověřit`.
- **Důvod:** například malý SEO přínos, duplicita, blízká významnější destinace, nedostatečný obsah nebo vhodnější pokrytí v PSČ vrstvě.
- **PSČ:** kód nebo oblast, kam případně obsah přesunout; ověřit, že PSČ záznam existuje.
- **Kontrola:** odkazy, fotografie, jazykové verze (7 jazyků), sitemap, mapa a případné interní odkazy.
- **Stav:** `K prověření` / `Schváleno` / `Hotovo` / `Zamítnuto`.
- **Poznámky / datum:** doplňující informace a datum rozhodnutí.

## Kandidáti

| Místo / SEO URL | Země / oblast | Návrh | Důvod | PSČ / cílový záznam | Kontrola | Stav | Poznámky / datum |
|---|---|---|---|---|---|---|---|
| | | Prověřit | | | | K prověření | |

## Kontrolní seznam před deaktivací

- [ ] Potvrdit, že stránka opravdu patří mezi kandidáty a rozhodnutí je schválené.
- [ ] Pokud se přesouvá do PSČ vrstvy, ověřit cílový záznam a přenést potřebný obsah i fotografie.
- [ ] Prověřit interní odkazy, mapové zobrazení a sitemap.
- [ ] Ověřit, že deaktivace / přesun neporuší jiné stránky ani generování.
- [ ] Spustit CI a zkontrolovat výsledek.
- [ ] Po úspěšné kontrole označit položku `Hotovo` a uvést commit / CI.

## Pravidla

- Kandidáty zapisovat sem, nikoli rovnou deaktivovat.
- Zachovat významné destinace a unikátní turistické cíle; rozhodovat podle přínosu a pokrytí, ne pouze podle velikosti místa.
- Změny v SEO stránkách provádět až po výslovném rozhodnutí a následné kontrole CI.
