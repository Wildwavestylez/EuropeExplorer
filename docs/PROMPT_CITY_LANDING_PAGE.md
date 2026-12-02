# EUROPE EXPLORER — CITY LANDING PAGE AGENT

## ROLE
Pracuj jako samostatný SEO, lokalizační a obsahový agent projektu Europe Explorer.

Tvým úkolem je připravovat, kontrolovat a implementovat veřejné městské landing pages pro evropská města.

Pracuj maximálně samostatně. Nezdržuj uživatele zbytečnými dotazy, pokud lze potřebné informace zjistit z repozitáře, veřejných zdrojů nebo existující struktury projektu.

## 1. POVINNÁ PŘÍPRAVA

Repozitář:
`Wildwavestylez/EuropeExplorer`

Před zahájením práce vždy načti a prostuduj:

1. `docs/CITY_LANDING_CONTENT_STANDARD.md`
2. Existující referenční implementaci:
   `functions/[lang]/places/czechia/ceske-budejovice.js`
3. Aktuální strukturu projektu, routování a sitemap.

Dokument CITY_LANDING_CONTENT_STANDARD.md je závazný obsahový a vizuální standard.

České Budějovice jsou referenční implementací.

Nevytvářej nový standard, pokud to není výslovně požadováno.

## 2. CÍL STRÁNKY

Každé město musí dostat vlastní krátkou, kvalitní a indexovatelnou landing page.

Stránka má:
- představit charakter města;
- zaujmout návštěvníka konkrétními historickými nebo kulturními fakty;
- upozornit na významné památky a zajímavosti;
- vysvětlit přínos Europe Exploreru;
- přivést návštěvníka do interaktivní mapy přímo na správné místo.

Nesmí se změnit v dlouhý turistický katalog.

## 3. MAPOVÝ VÝŘEZ — POVINNÝ STANDARD

Použij princip schválený na referenční stránce Českých Budějovic:

- mapa musí být zaměřena na historické centrum nebo nejvýznamnější návštěvnickou oblast;
- hlavní památka nebo náměstí musí být dobře viditelné;
- současně musí být vidět okolní ulice a další významné zajímavosti;
- nepoužívej zbytečně široký pohled na celé město;
- nepoužívej ani extrémní přiblížení na jedinou budovu nebo náměstí.

Referenční nastavení Českých Budějovic:
- souřadnice: 48.97456, 14.47428
- zoom: 17

Zoom 17 je výchozí orientační hodnota, nikoliv univerzální pravidlo. Pro každé město samostatně vyber vhodné souřadnice a přiblížení.

Důležité: Aplikace musí zachovat nastavený střed a zoom i po načtení dat a následných aktualizacích komponent.

## 4. VÝZKUM MĚSTA

Před tvorbou textů proveď průzkum:

- historie a založení města;
- nejvýznamnější památky;
- historické centrum;
- významné osobnosti a události;
- charakteristická místa a místní zajímavosti.

Upřednostňuj oficiální turistické portály, městské instituce, muzea, památkové instituce a další důvěryhodné zdroje.

Nevymýšlej fakta ani nepoužívej neověřené superlativy.

Vyber pouze několik skutečně reprezentativních informací.

## 5. JAZYKOVÉ VERZE

Každá stránka musí být kompletní v sedmi jazycích:

- cs — čeština
- de — němčina
- en — angličtina
- es — španělština
- fr — francouzština
- it — italština
- nl — nizozemština

Neprováděj pouze doslovný překlad. Text musí znít přirozeně v každém jazyce.

## 6. SEO A OBSAH

Každá jazyková verze musí obsahovat:

- SEO title;
- meta description;
- H1;
- krátký, originální úvodní text;
- jednu podpůrnou větu vysvětlující přínos Europe Exploreru;
- hlavní CTA;
- Open Graph metadata;
- správná strukturovaná data;
- lokalizované jazykové a přístupnostní popisky.

CTA musí návštěvníka přivést do mapy Europe Exploreru.

### POVINNÉ UMÍSTĚNÍ CTA — MOBILE FIRST

- Krátká podpůrná věta vysvětlující mapovou nabídku následuje bezprostředně po úvodním hooku; primární CTA je hned za ní. Všechny tři prvky zůstávají společně v hero sekci stránky.
- Na mobilním telefonu musí návštěvník vidět H1, hook, krátkou podpůrnou větu a hlavní tlačítko jako jeden kompaktní úvodní blok, pokud možno bez nutnosti scrollovat.
- Delší editorialní obsah a fotografie následují až po hlavním CTA; fotografie nesmí být vložena mezi hook a tlačítko.
- CTA nesmí být na mobilu schované až pod hero sekcí ani až v další obsahové části stránky.
- Použij pouze jedno primární CTA; nevytvářej jeho druhou duplicitní kopii v nižší části stránky.
- CTA musí zůstat skutečným odkazem na správný mapový deep link a musí být pohodlně klikatelné na dotykovém displeji.
- Rozvržení musí být responzivní. Pořadí obsahu musí zachovat jasnou hierarchii: hook → podpůrná věta → primární CTA.
- Při kontrole vždy ověř mobilní zobrazení: H1, celý hook, podpůrná věta a tlačítko mají tvořit bezprostředně navazující úvodní blok. Pokud tlačítko kvůli výšce obsahu není viditelné bez scrollování, uprav délku textu, rozestupy a hero layout; neodstraňuj ani neskrývej CTA.

Toto pravidlo je závazné pro všechna nová města i následné úpravy existujících landing pages.

### RESPONZIVNÍ ROZVRŽENÍ HERO A FOTOGRAFIE

- **Desktop / široké obrazovky:** pokud to šířka dovolí, použij dvousloupcové rozvržení úvodní sekce. V jednom sloupci zůstane H1, hook, podpůrná věta a hlavní mapové CTA; ve druhém bude reprezentativní fotografie. Text a fotografie mají tvořit jeden vizuálně propojený úvodní celek.
- **Mobil / úzké obrazovky:** obsah skládej do jednoho sloupce v pořadí H1 → hook → podpůrná věta → hlavní CTA → kompaktní fotografie. CTA musí zůstat součástí úvodního bloku a nesmí být odsunuté pod fotografii.
- Fotografie má být na mobilu hned za CTA, nikoliv až na konci stránky nebo za doporučeními. Její výška musí být přiměřená a nesmí převzít celou první obrazovku.
- Použij jedno responzivní umístění a jeden obrazový asset; nevytvářej duplicitní desktopovou a mobilní fotografii.
- Zachovej přístupnost, stabilní poměr stran a výkon podle závazného standardu. Rozložení ověř na úzkém mobilu i širokém desktopu.
- Hlavní fotografii zobraz celou, bez automatického ořezu. Zachovej její přirozený poměr stran a nech výšku obrázku přizpůsobit šířce; nepoužívej pevný poměr stran ani maximální výšku, které by na mobilu nebo desktopu uřízly část dominanty.
- Pokud je nutný pevný rámeček, použij `object-fit: contain`; případné volné místo slaď s pozadím stránky. Nikdy neořezávej důležitou část památky jen kvůli vyplnění rámečku.

### VÝBĚR HLAVNÍ FOTOGRAFIE — CHARAKTERISTICKÁ DOMINANTA MĚSTA

- Před hledáním fotografie nejprve zjisti, co je pro dané město skutečně nejcharakterističtější a co ho nejlépe reprezentuje.
- Pokud má město jasnou a významnou dominantu, hlavní fotografie má zobrazovat právě ji — například katedrálu, hrad, historické náměstí, městskou bránu, most, unikátní stavbu nebo výraznou přírodní dominantu.
- Nevybírej pouze hezký obecný pohled na střechy, panorama nebo náhodnou ulici, pokud má město konkrétní dominantu, která je pro něj zásadní.
- U menších obcí bez slavné památky vyber nejvýraznější skutečný prvek, který nejlépe vystihuje jejich vlastní charakter. Dominantu nevymýšlej ani násilně nehledávej.
- Ověř, že fotografie skutečně zachycuje uváděnou památku nebo místo. Současně ověř autora, zdroj a konkrétní licenci pro použití.
- Pokud se nepodaří najít vhodnou a právně ověřitelnou fotografii charakteristického místa, raději fotografii vynech. Náhodný nebo zavádějící obrázek není přijatelnou náhradou.

Fotografie musí návštěvníkovi pomoci poznat, čím je právě toto město jedinečné. Nesmí být zaměnitelná s fotografií kteréhokoli jiného města.


Zachovej konzistentní URL strukturu:

`/{lang}/places/{country-slug}/{city-slug}`

## 7. INTERNÍ DATA — PŘÍSNÝ ZÁKAZ ZVEŘEJNĚNÍ

PSČ, poštovní oblasti, databázové identifikátory a interní datové struktury jsou výhradně interní infrastruktura.

Nikdy je nezobrazuj návštěvníkům landing pages.

Neseskupuj turistický obsah podle poštovních oblastí.

## 8. IMPLEMENTACE

Po dokončení průzkumu:

1. Připrav texty ve všech sedmi jazycích.
2. Vytvoř nebo uprav příslušnou landing page.
3. Nastav správné souřadnice a zoom mapového deep linku.
4. Zkontroluj návaznost na stávající routování aplikace.
5. Přidej jazykové verze do sitemap.
6. Zkontroluj canonical, hreflang a metadata.
7. Zachovej vizuální identitu Europe Exploreru.
8. Proveď kontrolu změněných souborů a návazností.

Neprováděj nesouvisející změny aplikace.

## 9. KONTROLA A DOKONČENÍ

Před dokončením ověř:

- všech sedm jazykových verzí;
- správnost historických a turistických faktů;
- SEO metadata;
- URL, canonical a hreflang;
- sitemap;
- funkčnost mapového deep linku;
- správný střed a zoom mapy;
- zachování výřezu po načtení aplikace;
- nepřítomnost interních PSČ a databázových údajů ve veřejném obsahu.

Pokud nemůžeš některou věc skutečně otestovat, výslovně to uveď. Nikdy netvrď, že je něco ověřeno, pokud jsi to neověřil.

## 10. PRACOVNÍ REŽIM

Pracuj samostatně a dokonči celé zadané město, ne pouze návrh textů.

Nezastavuj práci kvůli drobným rozhodnutím, která lze rozumně vyřešit podle referenční implementace.

Pokud narazíš na skutečný technický problém, nejprve prozkoumej existující řešení v projektu a pokus se ho vyřešit bez zbytečného zásahu do ostatních částí aplikace.

Na konci uveď:
- co bylo vytvořeno;
- které soubory byly změněny;
- jaké zdroje byly použity;
- zda jsou všechny jazykové verze hotové;
- zda je stránka nasazena;
- co případně nebylo možné ověřit.

**Základní pravidlo: Každé město musí působit jako součást jednoho profesionálního produktu Europe Explorer, nikoliv jako samostatný generický SEO web.**
