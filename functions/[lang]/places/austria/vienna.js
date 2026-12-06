import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/austria/vienna";
const CENTER = { lat: "48.2084", lon: "16.3731", zoom: "15" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Rakousko", de: "Österreich", en: "Austria", es: "Austria",
  fr: "Autriche", it: "Austria", nl: "Oostenrijk"
};
const CITY = {
  cs: "Vídeň", de: "Wien", en: "Vienna", es: "Viena",
  fr: "Vienne", it: "Vienna", nl: "Wenen"
};
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Wien_Ringstra%C3%9Fe_zwischen_Rathaus_und_Burgtheater.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Wien_Ringstraße_zwischen_Rathaus_und_Burgtheater.jpg",
  author: "Invisigoth67",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};
const LANGS = {
  cs: {
    locale: "cs_AT",
    title: "Vídeň – Ringstraße a příběh historického centra | Europe Explorer",
    description: "Poznejte Vídeň od římské Vindobony po císařské město. Objevte příběh Ringstraße a proměnu historického centra.",
    kicker: "Město, jehož podobu změnila jedna velká městská vize",
    lead: "Vídeňské historické centrum spojuje římské kořeny, středověké uličky, habsburskou minulost a monumentální Ringstraße, která v 19. století změnila tvář města.",
    storyTitle: "Od Vindobony k Ringstraße: proměna císařského centra",
    story: "Vídeňské centrum vypráví několik vrstev evropských dějin. Na místě římského tábora Vindobona vyrostlo středověké město, které se za Babenberků a později Habsburků proměnilo v rezidenční a politické centrum rozsáhlé monarchie. Zlom přišel roku 1857, kdy císař František Josef rozhodl o odstranění hradeb a otevření prostoru pro nový městský bulvár. Ringstraße se stala jedním z nejambicióznějších urbanistických projektů 19. století: na trase dlouhé přibližně 5,3 kilometru vznikla reprezentativní osa s operou, parlamentem, radnicí, divadlem, univerzitou a muzei. Její historizující architektura spojila odkazy na různé epochy do promyšleného městského celku. Vídeň tak vedle středověkých ulic a barokních paláců získala moderní tvář, která dodnes vysvětluje její postavení evropské metropole.",
    factLabel: "Věděli jste?",
    fact: "Historické centrum Vídně bylo zapsáno na seznam světového dědictví UNESCO v roce 2001.",
    support: "Prozkoumejte historické centrum a okolí Ringstraße na mapě Europe Exploreru; zobrazená místa závisí na aktuálním mapovém pokrytí.",
    cta: "Prozkoumat Vídeň na mapě",
    back: "Zpět na Rakousko",
    imageAlt: "Historická Ringstraße mezi vídeňskou radnicí a Burgtheaterem"
  },
  de: {
    locale: "de_AT",
    title: "Wien – Ringstraße und Geschichte der historischen Altstadt | Europe Explorer",
    description: "Entdecken Sie Wien von Vindobona bis zur Kaiserstadt. Erfahren Sie, wie die Ringstraße das historische Zentrum veränderte.",
    kicker: "Eine Stadt, neu geformt durch eine große städtebauliche Vision",
    lead: "Wiens historisches Zentrum verbindet römische Wurzeln, mittelalterliche Gassen, habsburgische Geschichte und die monumentale Ringstraße, die das Stadtbild im 19. Jahrhundert veränderte.",
    storyTitle: "Von Vindobona zur Ringstraße: der Wandel des Zentrums",
    story: "Wiens Zentrum verbindet römische, mittelalterliche und habsburgische Geschichte. Aus dem Legionslager Vindobona entstand eine Stadt, die unter den Babenbergern und später den Habsburgern zur Residenz wurde. 1857 ließ Kaiser Franz Joseph die Befestigungen abtragen und schuf Raum für einen neuen Boulevard. Die Ringstraße wurde zum großen Stadtprojekt des 19. Jahrhunderts. Auf ihren rund 5,3 Kilometern entstanden Staatsoper, Parlament, Rathaus, Burgtheater, Universität und Museen. Ihre historistische Architektur zitierte frühere Epochen: Das Parlament gleicht einem griechischen Tempel, andere Bauten erinnern an Renaissance, Gotik oder Barock. So verband die Ringstraße Kultur, Verwaltung und das selbstbewusste Bürgertum mit der alten Stadt.",
    factLabel: "Schon gewusst?",
    fact: "Das historische Zentrum Wiens wurde 2001 in die UNESCO-Welterbeliste aufgenommen.",
    support: "Entdecken Sie die historische Innenstadt und die Umgebung der Ringstraße auf der Europe-Explorer-Karte; die angezeigten Orte richten sich nach der aktuellen Kartenabdeckung.",
    cta: "Wien auf der Karte entdecken",
    back: "Zurück nach Österreich",
    imageAlt: "Die historische Wiener Ringstraße zwischen Rathaus und Burgtheater"
  },
  en: {
    locale: "en_AT",
    title: "Vienna – the Ringstrasse and the story of its historic centre | Europe Explorer",
    description: "Discover Vienna from Roman Vindobona to the imperial capital. Explore the Ringstrasse and the transformation of the historic centre.",
    kicker: "A city reshaped by one extraordinary urban vision",
    lead: "Vienna’s historic centre brings together Roman roots, medieval streets, Habsburg history and the monumental Ringstrasse, which transformed the city in the nineteenth century.",
    storyTitle: "From Vindobona to the Ringstrasse: a changing city centre",
    story: "Vienna’s centre brings together Roman, medieval and Habsburg history. The military settlement of Vindobona grew into a town which, under the Babenbergs and later the Habsburgs, became a royal residence. In 1857, Emperor Francis Joseph ordered the fortifications removed, making room for a grand boulevard. The Ringstrasse became a defining urban project of the nineteenth century. Along its 5.3-kilometre route rose the State Opera, Parliament, City Hall, Burgtheater, university and major museums. Their Historicist architecture looked back to earlier eras: Parliament resembles a Greek temple, while other buildings recall Renaissance, Gothic or Baroque forms. The boulevard brought culture, government and a confident bourgeoisie alongside the older city.",
    factLabel: "Did you know?",
    fact: "Vienna’s historic centre was inscribed on the UNESCO World Heritage List in 2001.",
    support: "Explore the historic centre and the streets around the Ringstrasse on the Europe Explorer map; displayed places depend on current map coverage.",
    cta: "Explore Vienna on the map",
    back: "Back to Austria",
    imageAlt: "Vienna’s historic Ringstrasse between City Hall and the Burgtheater"
  },
  es: {
    locale: "es_AT",
    title: "Viena – la Ringstraße y la historia de su centro histórico | Europe Explorer",
    description: "Descubre Viena desde la Vindobona romana hasta la capital imperial. Conoce la Ringstraße y la transformación del centro histórico.",
    kicker: "Una ciudad transformada por una gran visión urbanística",
    lead: "El centro histórico de Viena reúne raíces romanas, calles medievales, pasado habsbúrgico y la monumental Ringstraße, que transformó la ciudad en el siglo XIX.",
    storyTitle: "De Vindobona a la Ringstraße: la transformación del centro",
    story: "El centro de Viena reúne la herencia romana, medieval y de los Habsburgo. Sobre el campamento de Vindobona creció una ciudad que, bajo los Babenberg y después los Habsburgo, se convirtió en residencia imperial. En 1857, el emperador Francisco José ordenó derribar las fortificaciones y abrió espacio para un gran bulevar. La Ringstraße fue uno de los grandes proyectos urbanos del siglo XIX. A lo largo de sus 5,3 kilómetros surgieron la Ópera Estatal, el Parlamento, el Ayuntamiento, el Burgtheater, la universidad y varios museos. Su arquitectura historicista recuperó estilos anteriores: el Parlamento recuerda a un templo griego y otros edificios evocan el Renacimiento, el gótico o el barroco. El bulevar reunió cultura, instituciones y burguesía junto a la ciudad antigua.",
    factLabel: "¿Sabías que…?",
    fact: "El centro histórico de Viena fue inscrito en la Lista del Patrimonio Mundial de la UNESCO en 2001.",
    support: "Explora el centro histórico y las calles de la Ringstraße en el mapa de Europe Explorer; los lugares mostrados dependen de la cobertura cartográfica actual.",
    cta: "Explorar Viena en el mapa",
    back: "Volver a Austria",
    imageAlt: "La histórica Ringstraße de Viena entre el Ayuntamiento y el Burgtheater"
  },
  fr: {
    locale: "fr_AT",
    title: "Vienne – la Ringstraße et l’histoire de son centre historique | Europe Explorer",
    description: "Découvrez Vienne, de Vindobona romaine à la capitale impériale. Explorez la Ringstraße et la transformation du centre historique.",
    kicker: "Une ville remodelée par une grande vision urbaine",
    lead: "Le centre historique de Vienne réunit racines romaines, ruelles médiévales, héritage des Habsbourg et Ringstraße monumentale, qui transforma la ville au XIXe siècle.",
    storyTitle: "De Vindobona à la Ringstraße : le centre en transformation",
    story: "Le centre de Vienne réunit les héritages romain, médiéval et habsbourgeois. Sur le site du camp de Vindobona se développa une ville qui devint, sous les Babenberg puis les Habsbourg, une résidence impériale. En 1857, l’empereur François-Joseph ordonna la démolition des fortifications pour ouvrir l’espace à un grand boulevard. La Ringstraße fut l’un des grands projets urbains du XIXe siècle. Sur ses 5,3 kilomètres s’élevèrent l’Opéra national, le Parlement, l’hôtel de ville, le Burgtheater, l’université et plusieurs musées. Leur architecture historiciste reprenait les styles du passé : le Parlement évoque un temple grec, d’autres édifices la Renaissance, le gothique ou le baroque. Le boulevard associa culture, institutions et bourgeoisie à l’ancienne ville.",
    factLabel: "Le saviez-vous ?",
    fact: "Le centre historique de Vienne a été inscrit sur la Liste du patrimoine mondial de l’UNESCO en 2001.",
    support: "Explorez le centre historique et les rues autour de la Ringstraße sur la carte Europe Explorer ; les lieux affichés dépendent de la couverture cartographique actuelle.",
    cta: "Explorer Vienne sur la carte",
    back: "Retour à l’Autriche",
    imageAlt: "La Ringstraße historique de Vienne entre l’hôtel de ville et le Burgtheater"
  },
  it: {
    locale: "it_AT",
    title: "Vienna – la Ringstraße e la storia del centro storico | Europe Explorer",
    description: "Scopri Vienna dalla Vindobona romana alla capitale imperiale. Esplora la Ringstraße e la trasformazione del centro storico.",
    kicker: "Una città ridisegnata da una grande visione urbanistica",
    lead: "Il centro storico di Vienna unisce radici romane, strade medievali, storia asburgica e la monumentale Ringstraße, che trasformò la città nel XIX secolo.",
    storyTitle: "Da Vindobona alla Ringstraße: la trasformazione del centro",
    story: "Il centro di Vienna riunisce le eredità romana, medievale e asburgica. Sul sito del campo di Vindobona si sviluppò una città che, sotto i Babenberg e poi gli Asburgo, divenne residenza imperiale. Nel 1857 l’imperatore Francesco Giuseppe ordinò l’abbattimento delle fortificazioni per fare spazio a un grande boulevard. La Ringstraße fu uno dei maggiori progetti urbanistici del XIX secolo. Lungo i suoi 5,3 chilometri sorsero l’Opera di Stato, il Parlamento, il Municipio, il Burgtheater, l’università e importanti musei. L’architettura storicista riprese gli stili del passato: il Parlamento richiama un tempio greco, altri edifici il Rinascimento, il gotico o il barocco. Il boulevard unì cultura, istituzioni e borghesia alla città antica.",
    factLabel: "Lo sapevi?",
    fact: "Il centro storico di Vienna è stato inserito nella Lista del Patrimonio mondiale UNESCO nel 2001.",
    support: "Esplora il centro storico e le strade intorno alla Ringstraße sulla mappa di Europe Explorer; i luoghi mostrati dipendono dalla copertura cartografica attuale.",
    cta: "Esplora Vienna sulla mappa",
    back: "Torna all’Austria",
    imageAlt: "La storica Ringstraße di Vienna tra il Municipio e il Burgtheater"
  },
  nl: {
    locale: "nl_AT",
    title: "Wenen – de Ringstraße en het verhaal van de historische binnenstad | Europe Explorer",
    description: "Ontdek Wenen van het Romeinse Vindobona tot de keizerlijke hoofdstad. Leer hoe de Ringstraße het historische centrum veranderde.",
    kicker: "Een stad gevormd door een groot stedenbouwkundig plan",
    lead: "De historische binnenstad van Wenen verbindt Romeinse wortels, middeleeuwse straten, Habsburgse geschiedenis en de monumentale Ringstraße, die de stad in de negentiende eeuw veranderde.",
    storyTitle: "Van Vindobona tot de Ringstraße: een veranderend stadscentrum",
    story: "Het centrum van Wenen brengt de Romeinse, middeleeuwse en Habsburgse geschiedenis samen. Op de plek van het legerkamp Vindobona groeide een stad die onder de Babenbergers en later de Habsburgers uitgroeide tot keizerlijke residentie. In 1857 gaf keizer Frans Jozef opdracht de vestingwerken te slopen en ruimte te maken voor een grote boulevard. De Ringstraße werd een groot stadsproject in de negentiende eeuw. Langs de 5,3 kilometer lange route verrezen de Staatsopera, het Parlement, het stadhuis, het Burgtheater, de universiteit en grote musea. Hun historistische architectuur greep terug op vroegere stijlen: het Parlement lijkt op een Griekse tempel, andere gebouwen verwijzen naar renaissance, gotiek of barok. De boulevard verbond cultuur, bestuur en burgerij met de oude binnenstad.",
    factLabel: "Wist je dat?",
    fact: "De historische binnenstad van Wenen werd in 2001 opgenomen op de Werelderfgoedlijst van UNESCO.",
    support: "Verken de historische binnenstad en de straten rond de Ringstraße op de kaart van Europe Explorer; getoonde plaatsen zijn afhankelijk van de actuele kaartdekking.",
    cta: "Ontdek Wenen op de kaart",
    back: "Terug naar Oostenrijk",
    imageAlt: "De historische Ringstraße in Wenen tussen het stadhuis en het Burgtheater"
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
      name: "Vienna",
      alternateName: ["Wien", "Viena", "Vienne", "Wenen"],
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
  const discovery = await destinationDiscoveryHtml(lang, "at-vienna");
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1515" height="1069" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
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
