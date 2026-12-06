import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/trencin";
const CENTER = { lat: "48.894444", lon: "18.040833", zoom: "16" };
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Castle_Trencin.jpg?width=1800",
  filePage: "https://commons.wikimedia.org/wiki/File:Castle_Trencin.jpg",
  author: "Ingo Mehling",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {
  cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia",
  fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije"
};

const LANGS = {
  cs: {
    locale: "cs_SK",
    title: "Trenčín – hrad nad Váhem a římská stopa z roku 179 | Europe Explorer",
    description: "Poznejte Trenčín: mohutný hrad, římský nápis z roku 179, Mierové námestie, městskou věž i příběh Matúše Čáka.",
    kicker: "Město, kde se římská hranice potkává s hradem nad Váhem",
    lead: "Trenčín poznáte podle siluety hradu, který se zvedá nad údolím Váhu. Pod jeho skalou se dochoval římský nápis z roku 179, zatímco v historickém centru se kolem Mierového námestia skládají staletí městského života – od středověkých obchodních cest přes Matúše Čáka až po současnou kulturní scénu.",
    support: "Na mapě Europe Exploreru můžete prozkoumat historické centrum Trenčína, hradní návrší i další dostupná místa v okolí.",
    cta: "Prozkoumat Trenčín na mapě",
    storyTitle: "Římský nápis pod hradem a město na obchodní cestě",
    story: "Trenčín leží v údolí Váhu na místě, které spojovalo obchodní cesty přes Karpaty. Už roku 179 zde římské vojsko zanechalo nápis na hradní skále: připomíná vítězství nad Kvády a pobyt jednotky v Laugariciu, jednom z nejsevernějších doložených bodů římské přítomnosti ve střední Evropě. Středověká osada pod hradem je písemně zmíněna roku 1111. Na konci 13. století získal hrad Matúš Čák, mocný magnát, jehož panství zasahovalo do velké části dnešního Slovenska. Roku 1412 povýšil král Zikmund Trenčín na svobodné královské město. Jeho někdejší význam připomíná pravidelný prostor Mierového námestia, městská věž i piaristický kostel sv. Františka Xaverského. Dnes se historická kulisa přirozeně propojuje s galeriemi, festivaly a kulturním životem města. V roce 2026 je Trenčín navíc Evropským hlavním městem kultury.",
    factLabel: "Věděli jste?",
    fact: "Římský nápis z roku 179 zmiňuje 855 vojáků druhé pomocné legie, kteří tábořili v Laugariciu. Text nechal vytesat velitel Marcus Valerius Maximianus.",
    imageAlt: "Trenčínský hrad, kamenná pevnost na skalním ostrohu nad městem a údolím Váhu",
    back: "Zpět na Europe Explorer"
  },
  de: {
    locale: "de_SK",
    title: "Trenčín – Burg über der Waag und römische Spur aus dem Jahr 179 | Europe Explorer",
    description: "Entdecken Sie Trenčín mit seiner Burg, der römischen Inschrift von 179, dem Friedensplatz und der Geschichte von Matúš Čák.",
    kicker: "Eine Stadt, in der die römische Grenze auf eine Burg über der Waag trifft",
    lead: "Trenčín erkennt man an der Burg, die hoch über dem Waagtal aufragt. Unterhalb des Felsens blieb eine römische Inschrift aus dem Jahr 179 erhalten. In der Altstadt rund um den Friedensplatz begegnen sich Jahrhunderte städtischen Lebens – von mittelalterlichen Handelswegen über Matúš Čák bis zur heutigen Kulturszene.",
    support: "Auf der Europe-Explorer-Karte können Sie die Altstadt von Trenčín, den Burgberg und weitere verfügbare Orte der Umgebung erkunden.",
    cta: "Trenčín auf der Karte entdecken",
    storyTitle: "Eine römische Inschrift unter der Burg",
    story: "Trenčín liegt im Waagtal an einem Ort, an dem sich Handelswege über die Karpaten kreuzten. Im Jahr 179 hinterließ das römische Heer eine Inschrift im Burgfelsen. Sie erinnert an den Sieg über die Quaden und an den Aufenthalt einer Einheit in Laugaricio, einem der nördlichsten belegten Orte römischer Präsenz in Mitteleuropa. Die mittelalterliche Siedlung unterhalb der Burg wird 1111 erstmals schriftlich erwähnt. Ende des 13. Jahrhunderts gelangte die Burg in den Besitz von Matúš Čák, einem mächtigen Magnaten, dessen Herrschaft große Teile der heutigen Slowakei umfasste. 1412 erhob König Sigismund Trenčín zur freien königlichen Stadt. An die einstige Bedeutung erinnern der Platz Mierové námestie, der Stadtturm und die Piaristenkirche des heiligen Franz Xaver. Heute verbinden sich die historischen Kulissen selbstverständlich mit Galerien, Festivals und einem lebendigen Kulturleben. 2026 trägt Trenčín zudem den Titel Kulturhauptstadt Europas.",
    factLabel: "Schon gewusst?",
    fact: "Die römische Inschrift aus dem Jahr 179 nennt 855 Soldaten der zweiten Adiutrix-Legion, die in Laugaricio stationiert waren. Veranlasst wurde sie von ihrem Kommandeur Marcus Valerius Maximianus.",
    imageAlt: "Die Burg Trenčín, eine steinerne Festung auf einem Felsvorsprung über der Stadt und dem Waagtal",
    back: "Zurück zu Europe Explorer"
  },
  en: {
    locale: "en_SK",
    title: "Trenčín – a castle above the Váh and a Roman trace from AD 179 | Europe Explorer",
    description: "Discover Trenčín: its hilltop castle, Roman inscription from AD 179, Peace Square, Town Tower and the legacy of Matthew Csák.",
    kicker: "Where Rome’s frontier meets a castle above the Váh",
    lead: "Trenčín is defined by the castle rising above the Váh valley. Beneath its rocky spur survives a Roman inscription dating to AD 179, while the historic centre around Mierové Square brings together centuries of urban life – from medieval trade routes and Matthew Csák to the city’s contemporary cultural scene.",
    support: "Explore Trenčín’s historic centre, castle hill and other available nearby places on the Europe Explorer map.",
    cta: "Explore Trenčín on the map",
    storyTitle: "A Roman inscription beneath the castle",
    story: "Trenčín stands in the Váh valley, where routes across the Carpathians once met. In AD 179, the Roman army left an inscription on the castle rock. It commemorates a victory over the Quadi and the presence of a unit at Laugaricio, one of the northernmost documented points of Roman activity in Central Europe. The medieval settlement below the castle appears in written records in 1111. At the end of the 13th century, the castle passed to Matthew Csák, a powerful magnate whose lands covered much of present-day Slovakia. In 1412, King Sigismund granted Trenčín the status of a free royal town. The town’s former importance can still be read in Mierové Square, the Town Tower and the Piarist Church of St Francis Xavier. Today, this historic setting sits naturally alongside galleries, festivals and a lively cultural calendar. In 2026, Trenčín is also a European Capital of Culture.",
    factLabel: "Did you know?",
    fact: "The Roman inscription of AD 179 refers to 855 soldiers of the Second Legion Adiutrix stationed at Laugaricio. It was commissioned by their commander, Marcus Valerius Maximianus.",
    imageAlt: "Trenčín Castle, a stone fortress on a rocky spur above the town and the Váh valley",
    back: "Back to Europe Explorer"
  },
  es: {
    locale: "es_SK",
    title: "Trenčín – un castillo sobre el Váh y una huella romana del año 179 | Europe Explorer",
    description: "Descubre Trenčín: su castillo, la inscripción romana del año 179, la plaza de la Paz y la historia de Matúš Čák.",
    kicker: "Donde la frontera romana se encuentra con un castillo sobre el Váh",
    lead: "Trenčín se reconoce por el castillo que domina el valle del Váh. Bajo su peñasco se conserva una inscripción romana del año 179, mientras que el centro histórico en torno a Mierové námestie reúne siglos de vida urbana: antiguas rutas comerciales, la figura de Matúš Čák y una escena cultural contemporánea.",
    support: "En el mapa de Europe Explorer puedes explorar el centro histórico de Trenčín, la colina del castillo y otros lugares disponibles de los alrededores.",
    cta: "Explorar Trenčín en el mapa",
    storyTitle: "Una inscripción romana bajo el castillo",
    story: "Trenčín se encuentra en el valle del Váh, en un punto donde se cruzaban rutas comerciales que atravesaban los Cárpatos. En el año 179, el ejército romano dejó una inscripción en la roca del castillo. Recuerda la victoria sobre los cuados y la presencia de una unidad en Laugaricio, uno de los lugares documentados más septentrionales de la presencia romana en Europa central. El asentamiento medieval bajo el castillo aparece por escrito en 1111. A finales del siglo XIII, la fortaleza pasó a manos de Matúš Čák, un poderoso magnate cuyos dominios abarcaban buena parte de la actual Eslovaquia. En 1412, el rey Segismundo concedió a Trenčín el rango de ciudad real libre. Su antigua importancia aún se percibe en Mierové námestie, la Torre Municipal y la iglesia escolapia de San Francisco Javier. Hoy, este escenario histórico convive con galerías, festivales y una activa vida cultural. En 2026, Trenčín es además Capital Europea de la Cultura.",
    factLabel: "¿Sabías que…?",
    fact: "La inscripción romana del año 179 menciona a 855 soldados de la Segunda Legión Adiutrix acuartelados en Laugaricio. Fue encargada por su comandante, Marcus Valerius Maximianus.",
    imageAlt: "El castillo de Trenčín, una fortaleza de piedra sobre un espolón rocoso que domina la ciudad y el valle del Váh",
    back: "Volver a Europe Explorer"
  },
  fr: {
    locale: "fr_SK",
    title: "Trenčín – un château au-dessus du Váh et une trace romaine de l’an 179 | Europe Explorer",
    description: "Découvrez Trenčín, son château, l’inscription romaine de 179, la place de la Paix et l’héritage de Matúš Čák.",
    kicker: "Là où la frontière romaine rencontre un château dominant le Váh",
    lead: "Trenčín se reconnaît à son château perché au-dessus de la vallée du Váh. Sous son éperon rocheux subsiste une inscription romaine datée de 179. Dans le centre historique, autour de Mierové námestie, se croisent des siècles de vie urbaine : anciennes routes commerciales, héritage de Matúš Čák et scène culturelle contemporaine.",
    support: "La carte Europe Explorer permet d’explorer le centre historique de Trenčín, la colline du château et d’autres lieux disponibles aux alentours.",
    cta: "Explorer Trenčín sur la carte",
    storyTitle: "Une inscription romaine au pied du château",
    story: "Trenčín se trouve dans la vallée du Váh, à un carrefour d’itinéraires commerciaux franchissant les Carpates. En 179, l’armée romaine a laissé une inscription dans le rocher du château. Elle commémore une victoire sur les Quades et la présence d’une unité à Laugaricio, l’un des sites les plus septentrionaux attestant la présence romaine en Europe centrale. Le bourg médiéval au pied du château est mentionné par écrit en 1111. À la fin du XIIIe siècle, la forteresse passa aux mains de Matúš Čák, puissant magnat dont les terres couvraient une grande partie de l’actuelle Slovaquie. En 1412, le roi Sigismond accorda à Trenčín le statut de ville royale libre. La place Mierové námestie, la tour municipale et l’église piariste Saint-François-Xavier rappellent encore cette importance. Aujourd’hui, ce décor historique accueille aussi galeries, festivals et vie culturelle. En 2026, Trenčín est également Capitale européenne de la culture.",
    factLabel: "Le saviez-vous ?",
    fact: "L’inscription romaine de 179 mentionne 855 soldats de la deuxième légion auxiliaire stationnés à Laugaricio. Elle fut commandée par leur chef, Marcus Valerius Maximianus.",
    imageAlt: "Le château de Trenčín, forteresse de pierre sur un éperon rocheux dominant la ville et la vallée du Váh",
    back: "Retour à Europe Explorer"
  },
  it: {
    locale: "it_SK",
    title: "Trenčín – il castello sul Váh e una traccia romana del 179 d.C. | Europe Explorer",
    description: "Scopri Trenčín: il castello, l’iscrizione romana del 179 d.C., piazza della Pace e la storia di Matúš Čák.",
    kicker: "Dove il confine romano incontra un castello sopra il Váh",
    lead: "Trenčín è riconoscibile dal castello che domina la valle del Váh. Sotto lo sperone roccioso si conserva un’iscrizione romana del 179 d.C.; nel centro storico, intorno a Mierové námestie, si intrecciano secoli di vita cittadina, dalle antiche vie commerciali a Matúš Čák fino alla scena culturale contemporanea.",
    support: "La mappa di Europe Explorer permette di esplorare il centro storico di Trenčín, la collina del castello e altri luoghi disponibili nei dintorni.",
    cta: "Esplora Trenčín sulla mappa",
    storyTitle: "Un’iscrizione romana sotto il castello",
    story: "Trenčín sorge nella valle del Váh, in un punto d’incontro delle rotte commerciali che attraversavano i Carpazi. Nel 179 d.C. l’esercito romano lasciò un’iscrizione sulla roccia del castello. Ricorda la vittoria sui Quadi e la presenza di un reparto a Laugaricio, uno dei luoghi più settentrionali documentati della presenza romana nell’Europa centrale. L’insediamento medievale ai piedi del castello compare nei documenti nel 1111. Alla fine del XIII secolo la fortezza passò a Matúš Čák, potente magnate il cui dominio comprendeva gran parte dell’attuale Slovacchia. Nel 1412 re Sigismondo concesse a Trenčín i privilegi di città regia libera. L’antica importanza si legge ancora in Mierové námestie, nella torre civica e nella chiesa dei Piaristi dedicata a san Francesco Saverio. Oggi questo scenario storico convive con gallerie, festival e una vivace vita culturale. Nel 2026 Trenčín è anche Capitale europea della cultura.",
    factLabel: "Lo sapevi?",
    fact: "L’iscrizione romana del 179 d.C. cita 855 soldati della Seconda Legione Adiutrix stanziati a Laugaricio. Fu fatta incidere dal loro comandante, Marcus Valerius Maximianus.",
    imageAlt: "Il castello di Trenčín, fortezza in pietra su uno sperone roccioso sopra la città e la valle del Váh",
    back: "Torna a Europe Explorer"
  },
  nl: {
    locale: "nl_SK",
    title: "Trenčín – een burcht boven de Váh en een Romeins spoor uit 179 | Europe Explorer",
    description: "Ontdek Trenčín: de burcht, de Romeinse inscriptie uit 179, het Vredesplein en het verhaal van Matúš Čák.",
    kicker: "Waar de Romeinse grens een burcht boven de Váh ontmoet",
    lead: "Trenčín herken je aan de burcht die hoog boven het Váh-dal uittorent. Onder de rotswand bleef een Romeinse inscriptie uit 179 bewaard. In de historische binnenstad rond het Mierové námestie komen eeuwen stadsleven samen: middeleeuwse handelsroutes, de nalatenschap van Matúš Čák en een levendige hedendaagse cultuur.",
    support: "Op de kaart van Europe Explorer kun je het historische centrum van Trenčín, de burchtheuvel en andere beschikbare plekken in de omgeving verkennen.",
    cta: "Ontdek Trenčín op de kaart",
    storyTitle: "Een Romeinse inscriptie onder de burcht",
    story: "Trenčín ligt in het Váh-dal, op een plek waar handelsroutes over de Karpaten elkaar kruisten. In 179 liet het Romeinse leger een inscriptie achter in de rots van de burcht. Ze herdenkt de overwinning op de Quaden en de aanwezigheid van een eenheid in Laugaricio, een van de noordelijkste gedocumenteerde plaatsen van Romeinse aanwezigheid in Centraal-Europa. De middeleeuwse nederzetting onder de burcht wordt in 1111 voor het eerst schriftelijk genoemd. Aan het einde van de dertiende eeuw kwam de burcht in handen van Matúš Čák, een machtige edelman wiens gebied een groot deel van het huidige Slowakije omvatte. In 1412 verleende koning Sigismund Trenčín de status van vrije koninklijke stad. Het Mierové námestie, de stadstoren en de piaristenkerk van Sint-Franciscus Xaverius herinneren aan dat verleden. Vandaag gaan deze historische omgeving en een bruisend aanbod van galerieën, festivals en cultuur hand in hand. In 2026 is Trenčín bovendien Culturele Hoofdstad van Europa.",
    factLabel: "Wist je dat?",
    fact: "De Romeinse inscriptie uit 179 noemt 855 soldaten van het Tweede Legioen Adiutrix die in Laugaricio gelegerd waren. De tekst werd in opdracht van hun bevelhebber Marcus Valerius Maximianus aangebracht.",
    imageAlt: "De burcht van Trenčín, een stenen vesting op een rots boven de stad en het Váh-dal",
    back: "Terug naar Europe Explorer"
  }
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "SK", lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  });
  return "/?" + params.toString();
}

function breadcrumbHtml(lang) {
  return '<nav class="breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Trenčín</span></nav>';
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const alternates = SUPPORTED
    .map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">')
    .join("\n");
  const languageLinks = SUPPORTED
    .map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
      (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>')
    .join("");

  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: "Trenčín",
      alternateName: ["Laugaricio", "Trentschin"],
      containedInPlace: { "@type": "Country", name: COUNTRY[lang] },
      geo: { "@type": "GeoCoordinates", latitude: 48.894444, longitude: 18.040833 },
      description: t.description, url: canonical, image: PHOTO.src
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/slovakia" },
        { "@type": "ListItem", position: 2, name: "Trenčín", item: canonical }
      ]
    }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-trencin");
  const html = [
    "<!doctype html>", '<html lang="' + lang + '">', "<head>",
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    "<title>" + escapeHtml(t.title) + "</title><meta name=\"description\" content=\"" + escapeHtml(t.description) + "\">",
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + "/en" + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, "\\u003c") + "</script>",
    "<style>",
    "@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",
    ":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px DM Mono,monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}",
    ".hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}",
    ".photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}",
    ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}",
    ".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
    "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{font-size:clamp(42px,11vw,58px);letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}",
    "</style>", "</head>", '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + "</nav></header>",
    "<main>",
    '<section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang) + '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + "</p><h1>Trenčín</h1><p class=\"lead\">" + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="6000" height="4000" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(PHOTO.author) + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + "</h2><p>" + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + "</strong> " + escapeHtml(t.fact) + "</div></article></section>",
    discovery, "</main>",
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + " ↗</a></footer>",
    "</div></body></html>"
  ].join("\n");

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
