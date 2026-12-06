import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/graz";
const CENTER = { lat: "47.0707", lon: "15.4395", zoom: "16" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Rakousko", de: "Österreich", en: "Austria", es: "Austria",
  fr: "Autriche", it: "Austria", nl: "Oostenrijk"
};
const CITY = {
  cs: "Graz", de: "Graz", en: "Graz", es: "Graz",
  fr: "Graz", it: "Graz", nl: "Graz"
};
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Uhrturm%20in%20Graz.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Uhrturm_in_Graz.jpg",
  author: "DJ3tausend",
  license: "CC0 1.0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
};

const LANGS = {
  cs: {
    locale: "cs_AT",
    title: "Graz – štýrské město s hodinovou věží a památkami UNESCO | Europe Explorer",
    description: "Objevte Graz, historické centrum zapsané na seznamu UNESCO. Poznejte Uhrturm, Schlossberg, renesanční dědictví i moderní architekturu u řeky Mur.",
    kicker: "Štýrská metropole mezi středověkou pevností a moderním designem",
    lead: "Graz spojuje úzké uličky historického centra, střechy pod Schlossbergem a výraznou architekturu 21. století. Nad městem stojí Uhrturm – hodinová věž, kterou si jeho obyvatelé dokázali zachránit.",
    storyTitle: "Město, které si vykoupilo vlastní symbol",
    story: "Graz se poprvé objevuje v písemných pramenech v letech 1128–1129, kdy se v jeho názvu odrážela malá pevnost na skalním návrší. Právě od slovanského Gradec, tedy „malý hrad“, se odvozuje dnešní jméno města. Roku 1230 získal Graz městská práva a později se stal významným sídlem vnitřních rakouských zemí. Za císaře Fridricha III. zde v 15. století působil panovnický dvůr a roku 1585 byla založena univerzita. Na přelomu 16. a 17. století zde pobýval také astronom Johannes Kepler. Při napoleonských válkách byla roku 1809 pevnost na Schlossbergu z velké části zbořena, ale obyvatelé Grazu zaplatili za zachování hodinové a zvonové věže. Uhrturm se tak stal symbolem města. Historické centrum získalo roku 1999 status světového dědictví UNESCO; v roce 2010 byla zóna rozšířena o zámek Eggenberg. Vedle středověkých a barokních vrstev dnes město ukazuje i odvážnou současnou architekturu.",
    factLabel: "Věděli jste?",
    fact: "Uhrturm má nezvyklé ručičky: hodinová je větší než minutová. Věž byla zachráněna před zničením díky výkupnému zaplacenému obyvateli Grazu v roce 1809.",
    support: "Prozkoumejte historické centrum Grazu a jeho okolí na mapě Europe Exploreru; zobrazená místa odpovídají aktuálnímu mapovému pokrytí.",
    cta: "Prozkoumat Graz na mapě",
    back: "Zpět na Rakousko",
    imageAlt: "Hodinová věž Uhrturm na vrchu Schlossberg nad historickým centrem Grazu"
  },
  de: {
    locale: "de_AT",
    title: "Graz – Uhrturm, Schlossberg und UNESCO-Altstadt | Europe Explorer",
    description: "Entdecken Sie Graz: die UNESCO-Altstadt, den Uhrturm am Schlossberg, Renaissancegeschichte und moderne Architektur an der Mur.",
    kicker: "Steirische Hauptstadt zwischen mittelalterlicher Festung und modernem Design",
    lead: "Graz verbindet enge Gassen, die Dächer der Altstadt am Schlossberg und markante Architektur des 21. Jahrhunderts. Über der Stadt wacht der Uhrturm – ein Wahrzeichen, das die Grazer einst selbst vor dem Abriss bewahrten.",
    storyTitle: "Eine Stadt, die ihr Wahrzeichen freikaufte",
    story: "Graz wird erstmals 1128/29 urkundlich erwähnt. Sein Name geht auf das slawische Wort Gradec zurück, das „kleine Burg“ bedeutet und auf eine frühe Befestigung auf dem Schlossberg verweist. 1230 erhielt Graz das Stadtrecht; später wurde es zu einem bedeutenden Zentrum der innerösterreichischen Länder. Unter Kaiser Friedrich III. hielt sich im 15. Jahrhundert der Hof hier auf, 1585 wurde die Universität gegründet. Auch der Astronom Johannes Kepler lebte zwischen 1594 und 1599 in Graz. Während der napoleonischen Kriege wurde die Festung auf dem Schlossberg 1809 weitgehend geschleift. Den Uhrturm und den Glockenturm konnten die Bürger jedoch durch eine Zahlung vor der Zerstörung retten. Der Uhrturm wurde damit zum Symbol der Stadt. Die Grazer Altstadt gehört seit 1999 zum UNESCO-Welterbe; 2010 wurde die Welterbezone um Schloss Eggenberg erweitert. Heute treffen mittelalterliche und barocke Stadtbilder hier auf selbstbewusste zeitgenössische Architektur.",
    factLabel: "Schon gewusst?",
    fact: "Beim Grazer Uhrturm ist der Stundenzeiger größer als der Minutenzeiger. Die Bürger retteten den Turm 1809 durch eine Lösegeldzahlung vor dem Abriss.",
    support: "Entdecken Sie die historische Grazer Altstadt und ihre Umgebung auf der Europe-Explorer-Karte; die angezeigten Orte richten sich nach der aktuellen Kartenabdeckung.",
    cta: "Graz auf der Karte entdecken",
    back: "Zurück nach Österreich",
    imageAlt: "Der Uhrturm auf dem Schlossberg über der historischen Grazer Altstadt"
  },
  en: {
    locale: "en_AT",
    title: "Graz – the Uhrturm, Schlossberg and UNESCO-listed old town | Europe Explorer",
    description: "Explore Graz, from its UNESCO-listed historic centre and Schlossberg clock tower to Renaissance heritage and striking contemporary architecture.",
    kicker: "Styria’s capital between a medieval fortress and modern design",
    lead: "Graz brings together narrow historic lanes, rooftops gathered beneath the Schlossberg and bold twenty-first-century architecture. Above the city stands the Uhrturm, a clock tower its citizens once paid to save.",
    storyTitle: "The city that bought back its landmark",
    story: "Graz first appears in written records in 1128–29. Its name comes from the Slavic word Gradec, meaning “little castle”, a reference to the early stronghold on the rocky Schlossberg. The settlement received town rights in 1230 and later became an important centre of Inner Austria. In the fifteenth century, the court of Emperor Frederick III resided here, and the university was founded in 1585. The astronomer Johannes Kepler also lived and taught in Graz from 1594 to 1599. During the Napoleonic Wars, the fortress on the Schlossberg was largely demolished in 1809. The citizens, however, paid a ransom to preserve the clock tower and bell tower. The Uhrturm consequently became an enduring symbol of Graz. The historic centre joined the UNESCO World Heritage List in 1999, with the site extended to include Eggenberg Palace in 2010. Today, medieval streets and Baroque buildings share the city with confident contemporary architecture.",
    factLabel: "Did you know?",
    fact: "The Uhrturm has an unusual design: its hour hand is larger than its minute hand. Graz’s citizens paid to save the tower from demolition in 1809.",
    support: "Explore Graz’s historic centre and its surroundings on the Europe Explorer map; displayed places reflect current map coverage.",
    cta: "Explore Graz on the map",
    back: "Back to Austria",
    imageAlt: "The Uhrturm clock tower on the Schlossberg above Graz’s historic centre"
  },
  es: {
    locale: "es_AT",
    title: "Graz – la torre del reloj, Schlossberg y el casco antiguo de la UNESCO | Europe Explorer",
    description: "Descubre Graz: su casco antiguo Patrimonio Mundial, la torre Uhrturm, la herencia renacentista y la arquitectura contemporánea junto al Mur.",
    kicker: "La capital de Estiria entre una fortaleza medieval y el diseño actual",
    lead: "Graz reúne callejuelas históricas, tejados al pie del Schlossberg y arquitectura audaz del siglo XXI. Sobre la ciudad se alza la Uhrturm, una torre que sus habitantes consiguieron salvar pagando por ella.",
    storyTitle: "La ciudad que rescató su propio símbolo",
    story: "Graz aparece por primera vez en documentos de 1128–1129. Su nombre procede del término eslavo Gradec, «pequeño castillo», que alude a la fortificación levantada sobre la colina rocosa del Schlossberg. En 1230 obtuvo derechos de ciudad y más tarde se convirtió en un centro destacado de la Austria Interior. Durante el siglo XV acogió la corte del emperador Federico III y en 1585 se fundó su universidad. El astrónomo Johannes Kepler también vivió y enseñó en Graz entre 1594 y 1599. Durante las guerras napoleónicas, la fortaleza del Schlossberg fue demolida en gran parte en 1809. Sin embargo, los habitantes pagaron un rescate para conservar la torre del reloj y el campanario. Así, la Uhrturm se convirtió en símbolo de la ciudad. El casco antiguo entró en la lista del Patrimonio Mundial de la UNESCO en 1999; en 2010, el área se amplió para incluir el palacio de Eggenberg. Hoy conviven aquí las calles medievales, los edificios barrocos y una arquitectura contemporánea muy reconocible.",
    factLabel: "¿Sabías que…?",
    fact: "La manecilla de las horas de la Uhrturm es más grande que la de los minutos. Los habitantes de Graz pagaron para salvar la torre en 1809.",
    support: "Explora el centro histórico de Graz y sus alrededores en el mapa de Europe Explorer; los lugares mostrados dependen de la cobertura cartográfica actual.",
    cta: "Explorar Graz en el mapa",
    back: "Volver a Austria",
    imageAlt: "La torre del reloj Uhrturm en el Schlossberg, sobre el centro histórico de Graz"
  },
  fr: {
    locale: "fr_AT",
    title: "Graz – l’Uhrturm, le Schlossberg et la vieille ville classée à l’UNESCO | Europe Explorer",
    description: "Découvrez Graz, sa vieille ville inscrite à l’UNESCO, la tour Uhrturm, son héritage Renaissance et son architecture contemporaine.",
    kicker: "La capitale de la Styrie entre forteresse médiévale et design contemporain",
    lead: "Graz associe ruelles historiques, toits serrés au pied du Schlossberg et architecture audacieuse du XXIe siècle. Au-dessus de la ville se dresse l’Uhrturm, une tour que ses habitants ont payé pour sauver.",
    storyTitle: "La ville qui a racheté son emblème",
    story: "Graz apparaît pour la première fois dans les sources écrites en 1128–1129. Son nom vient du mot slave Gradec, qui signifie « petit château » et évoque la fortification primitive du Schlossberg. La ville obtint ses droits municipaux en 1230, puis devint un centre important de l’Autriche intérieure. Au XVe siècle, la cour de l’empereur Frédéric III y séjourna et l’université fut fondée en 1585. L’astronome Johannes Kepler vécut et enseigna également à Graz de 1594 à 1599. Pendant les guerres napoléoniennes, la forteresse du Schlossberg fut en grande partie démantelée en 1809. Les habitants versèrent toutefois une rançon pour préserver la tour de l’horloge et le beffroi. L’Uhrturm devint ainsi l’emblème durable de la ville. La vieille ville est inscrite au patrimoine mondial de l’UNESCO depuis 1999 ; le site fut étendu au château d’Eggenberg en 2010. Aujourd’hui, ruelles médiévales, architecture baroque et créations contemporaines composent son paysage urbain.",
    factLabel: "Le saviez-vous ?",
    fact: "Sur l’Uhrturm, l’aiguille des heures est plus grande que celle des minutes. Les habitants ont payé pour sauver la tour en 1809.",
    support: "Explorez le centre historique de Graz et ses environs sur la carte Europe Explorer ; les lieux affichés dépendent de la couverture actuelle.",
    cta: "Explorer Graz sur la carte",
    back: "Retour à l’Autriche",
    imageAlt: "La tour Uhrturm sur le Schlossberg, au-dessus du centre historique de Graz"
  },
  it: {
    locale: "it_AT",
    title: "Graz – la torre dell’orologio, lo Schlossberg e il centro UNESCO | Europe Explorer",
    description: "Scopri Graz, il centro storico patrimonio UNESCO, la torre Uhrturm, l’eredità rinascimentale e l’architettura contemporanea.",
    kicker: "La capitale della Stiria tra fortezza medievale e design moderno",
    lead: "Graz unisce vicoli storici, tetti raccolti ai piedi dello Schlossberg e architetture audaci del XXI secolo. Sulla città domina l’Uhrturm, la torre dell’orologio che i cittadini riuscirono a salvare pagando un riscatto.",
    storyTitle: "La città che riscattò il proprio simbolo",
    story: "Graz compare per la prima volta nelle fonti scritte nel 1128–1129. Il suo nome deriva dalla parola slava Gradec, «piccolo castello», in riferimento alla prima fortificazione sullo sperone roccioso dello Schlossberg. Nel 1230 ottenne i diritti cittadini e in seguito divenne un importante centro dell’Austria interna. Nel XV secolo vi soggiornò la corte dell’imperatore Federico III e nel 1585 fu fondata l’università. Anche l’astronomo Johannes Kepler visse e insegnò a Graz dal 1594 al 1599. Durante le guerre napoleoniche, nel 1809, gran parte della fortezza sullo Schlossberg venne demolita. Gli abitanti riuscirono però a salvare la torre dell’orologio e il campanile pagando un riscatto. L’Uhrturm divenne così il simbolo della città. Il centro storico è patrimonio mondiale UNESCO dal 1999; nel 2010 l’area è stata ampliata includendo il castello di Eggenberg. Oggi le strade medievali e gli edifici barocchi convivono con un’architettura contemporanea riconoscibile.",
    factLabel: "Lo sapevi?",
    fact: "Sull’Uhrturm la lancetta delle ore è più grande di quella dei minuti. Nel 1809 i cittadini pagarono per salvare la torre dalla demolizione.",
    support: "Esplora il centro storico di Graz e i dintorni sulla mappa di Europe Explorer; i luoghi mostrati dipendono dalla copertura cartografica attuale.",
    cta: "Esplora Graz sulla mappa",
    back: "Torna all’Austria",
    imageAlt: "La torre dell’orologio Uhrturm sullo Schlossberg, sopra il centro storico di Graz"
  },
  nl: {
    locale: "nl_AT",
    title: "Graz – de Uhrturm, de Schlossberg en de UNESCO-binnenstad | Europe Explorer",
    description: "Ontdek Graz: de historische binnenstad op de UNESCO-lijst, de Uhrturm, renaissancegeschiedenis en opvallende hedendaagse architectuur.",
    kicker: "De hoofdstad van Stiermarken tussen middeleeuwse vesting en modern design",
    lead: "Graz brengt historische steegjes, daken aan de voet van de Schlossberg en gedurfde architectuur uit de eenentwintigste eeuw samen. Boven de stad staat de Uhrturm, een klokkentoren die de inwoners ooit zelf hebben vrijgekocht.",
    storyTitle: "De stad die haar eigen symbool terugkocht",
    story: "Graz wordt voor het eerst genoemd in geschreven bronnen uit 1128–1129. De naam is afgeleid van het Slavische woord Gradec, ‘klein kasteel’, een verwijzing naar de vroege vesting op de rotsachtige Schlossberg. In 1230 kreeg Graz stadsrechten en later groeide het uit tot een belangrijk centrum van Binnen-Oostenrijk. In de vijftiende eeuw verbleef het hof van keizer Frederik III hier en in 1585 werd de universiteit gesticht. Ook astronoom Johannes Kepler woonde en doceerde van 1594 tot 1599 in Graz. Tijdens de Napoleontische oorlogen werd de vesting op de Schlossberg in 1809 grotendeels ontmanteld. De inwoners betaalden echter losgeld om de klokkentoren en de beiaardtoren te behouden. Zo werd de Uhrturm het blijvende symbool van de stad. De historische binnenstad staat sinds 1999 op de Werelderfgoedlijst van UNESCO; in 2010 werd het gebied uitgebreid met Schloss Eggenberg. Tegenwoordig gaan middeleeuwse straten en barokke gebouwen samen met uitgesproken hedendaagse architectuur.",
    factLabel: "Wist je dat?",
    fact: "Bij de Uhrturm is de uurwijzer groter dan de minutenwijzer. De inwoners betaalden in 1809 om de toren van de sloop te redden.",
    support: "Ontdek de historische binnenstad van Graz en de omgeving op de Europe Explorer-kaart; de getoonde plaatsen zijn afhankelijk van de actuele kaartdekking.",
    cta: "Ontdek Graz op de kaart",
    back: "Terug naar Oostenrijk",
    imageAlt: "De klokkentoren Uhrturm op de Schlossberg boven de historische binnenstad van Graz"
  }
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "AT", lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  });
  return "/?" + params.toString();
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join("\n");
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join("");
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "City",
      name: "Graz",
      alternateName: ["Gradec", "Grätz"],
      containedInPlace: { "@type": "Country", name: "Austria" },
      description: t.description,
      url: canonical
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/austria" },
        { "@type": "ListItem", position: 2, name: CITY[lang], item: canonical }
      ]
    }
  ];
  const discovery = await destinationDiscoveryHtml(lang, "at-graz");
  const styles = "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}";

  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + styles + '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/austria">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(CITY[lang]) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="5184" height="3456" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Foto: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/austria">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n');

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
