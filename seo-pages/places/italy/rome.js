// Rome city landing page: seven-locale implementation of the current destination contract.
const SITE = "https://europe-explorer.org";
const SLUG = "/places/italy/rome";
const CENTER = { lat: "41.9009", lon: "12.4833", zoom: "14" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];

const COUNTRY = {
  cs: "Itálie", de: "Italien", en: "Italy", es: "Italia",
  fr: "Italie", it: "Italia", nl: "Italië"
};

const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Rome_Colosseum_exterior_panorama.jpg/1280px-Rome_Colosseum_exterior_panorama.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Rome_Colosseum_exterior_panorama.jpg",
  author: "Nicholas Hartmann",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

const LANGS = {
  cs: {
    locale: "cs_IT",
    title: "Řím – město antiky, papežů a vrstev evropských dějin | Europe Explorer",
    description: "Poznejte Řím, kde se antická fóra a Koloseum prolínají s křesťanskými bazilikami, renesančními paláci a barokními náměstími. Objevujte Věčné město na mapě.",
    kicker: "Věčné město, v němž se evropské dějiny vrství jedna na druhou",
    lead: "Řím není jen někdejší centrum říše. Je to živé město, kde antické památky, křesťanské dědictví a renesanční i barokní ulice vytvářejí jedinečnou městskou krajinu.",
    support: "Mapové zajímavosti z Říma a okolí postupně doplňujeme; dostupné body můžete prozkoumat na mapě Europe Exploreru.",
    cta: "Prozkoumat na mapě",
    storyTitle: "Město, v němž se dějiny nikdy nepřestaly přepisovat",
    story: "Podle římské tradice vzniklo město roku 753 př. n. l. na březích Tibery, ale jeho skutečný příběh se skládal po staletí. Z osady na pahorcích se stalo centrum republiky a říše, jejíž silnice, právo i stavitelství ovlivnily velkou část Evropy. Antické chrámy, fóra a amfiteátry později nezmizely: křesťanský Řím je obklopil bazilikami, středověk přidal věže a opevněné paláce a renesanční i barokní papežové proměnili ulice v přehlídku náměstí, fontán a umění. Právě tato souvislá vrstva epoch dává městu jeho nezaměnitelnou podobu. Historické centrum Říma je od roku 1980 na seznamu UNESCO; v roce 1990 byla památková oblast rozšířena. Řím proto není jedinou památkou, ale městem, v němž se dějiny odkrývají při každém přechodu přes řeku i při odbočení do vedlejší ulice.",
    factLabel: "Věděli jste?",
    fact: "Památka UNESCO zahrnuje vedle historického centra také baziliku sv. Pavla za hradbami.",
    imageAlt: "Panoramatický pohled na Koloseum, jednu z nejznámějších dominant Říma",
    photoLabel: "Foto",
    back: "Zpět na Itálii"
  },
  de: {
    locale: "de_IT",
    title: "Rom – Stadt der Antike, der Päpste und europäischer Geschichte | Europe Explorer",
    description: "Entdecken Sie Rom, wo antike Foren und das Kolosseum auf christliche Basiliken, Renaissancepaläste und barocke Plätze treffen. Erkunden Sie die Ewige Stadt auf der Karte.",
    kicker: "Die Ewige Stadt, in der sich Europas Geschichte Schicht für Schicht zeigt",
    lead: "Rom ist mehr als das einstige Zentrum eines Weltreichs. Antike Monumente, christliches Erbe und Straßen aus Renaissance und Barock prägen eine Stadtlandschaft, die ihresgleichen sucht.",
    support: "Die Karteninhalte zu Rom und Umgebung werden laufend ergänzt; bereits verfügbare Orte können Sie auf der Europe-Explorer-Karte erkunden.",
    cta: "Auf der Karte entdecken",
    storyTitle: "Eine Stadt, deren Geschichte immer weitergeschrieben wurde",
    story: "Der Überlieferung nach wurde Rom 753 v. Chr. am Tiber gegründet. Aus Siedlungen auf den Hügeln wurde das Zentrum der Republik und später eines Reiches, dessen Straßen, Recht und Baukunst Europa prägten. Antike Tempel, Foren und Amphitheater verschwanden nicht: Das christliche Rom ergänzte sie um Basiliken, das Mittelalter um Türme und befestigte Paläste, Renaissance und Barock um Plätze, Brunnen und Kunstwerke. Diese übereinanderliegenden Epochen verleihen der Stadt ihren Charakter. Das historische Zentrum Roms gehört seit 1980 zum UNESCO-Welterbe; 1990 wurde das Schutzgebiet erweitert. Rom ist mehr als eine Ansammlung berühmter Monumente: Geschichte wird an jeder Flussquerung und in den Gassen sichtbar.",
    factLabel: "Schon gewusst?",
    fact: "Zum UNESCO-Welterbe gehören neben dem historischen Zentrum auch die Basilika Sankt Paul vor den Mauern.",
    imageAlt: "Panoramablick auf das Kolosseum, eines der bekanntesten Wahrzeichen Roms",
    photoLabel: "Foto",
    back: "Zurück nach Italien"
  },
  en: {
    locale: "en_IT",
    title: "Rome – a city of antiquity, popes and layers of European history | Europe Explorer",
    description: "Discover Rome, where ancient forums and the Colosseum meet Christian basilicas, Renaissance palaces and Baroque squares. Explore the Eternal City on the map.",
    kicker: "The Eternal City, where European history unfolds in layers",
    lead: "Rome is more than the former centre of an empire. Ancient monuments, Christian heritage and Renaissance and Baroque streets combine to create an extraordinary urban landscape.",
    support: "Rome and its surroundings are still being added to the map; explore the places currently available on the Europe Explorer map.",
    cta: "Explore on the map",
    storyTitle: "A city whose story has never stopped being rewritten",
    story: "Roman tradition dates the city's foundation to 753 BC, on the banks of the Tiber. A settlement on the hills became the centre of a republic and then an empire whose roads, law and architecture shaped Europe. Ancient temples, forums and amphitheatres did not disappear: Christian Rome added basilicas, the Middle Ages brought towers and fortified palaces, while Renaissance and Baroque popes reshaped streets with squares, fountains and art. These overlapping periods give the city its distinctive character. The Historic Centre of Rome joined the UNESCO World Heritage List in 1980; its protected area was extended in 1990. Rome is more than a collection of famous monuments: its layers of history emerge at every bridge and along its quieter streets.",
    factLabel: "Did you know?",
    fact: "The UNESCO property also includes the Basilica of Saint Paul Outside the Walls.",
    imageAlt: "Panoramic view of the Colosseum, one of Rome's best-known landmarks",
    photoLabel: "Photo",
    back: "Back to Italy"
  },
  es: {
    locale: "es_IT",
    title: "Roma – ciudad de la Antigüedad, los papas y la historia europea | Europe Explorer",
    description: "Descubre Roma, donde los foros antiguos y el Coliseo conviven con basílicas cristianas, palacios renacentistas y plazas barrocas. Explora la Ciudad Eterna en el mapa.",
    kicker: "La Ciudad Eterna, donde la historia europea se revela por capas",
    lead: "Roma es mucho más que el antiguo centro de un imperio. Monumentos clásicos, patrimonio cristiano y calles renacentistas y barrocas forman un paisaje urbano único.",
    support: "Seguimos incorporando lugares de Roma y sus alrededores al mapa; puedes explorar los puntos disponibles en el mapa de Europe Explorer.",
    cta: "Explorar en el mapa",
    storyTitle: "Una ciudad cuya historia nunca ha dejado de reescribirse",
    story: "Según la tradición romana, la ciudad fue fundada junto al Tíber en 753 a. C. Un asentamiento sobre las colinas llegó a ser el centro de la República y después de un imperio cuyas calzadas, leyes y arquitectura influyeron en Europa. Los templos, foros y anfiteatros antiguos no desaparecieron: la Roma cristiana añadió basílicas, la Edad Media aportó torres y palacios fortificados, y el Renacimiento y el Barroco llenaron las calles de plazas, fuentes y arte. Esta superposición de épocas define el carácter de la ciudad. El centro histórico de Roma ingresó en la lista del Patrimonio Mundial de la UNESCO en 1980 y el área protegida se amplió en 1990. Roma es más que un conjunto de monumentos: su historia aparece a cada paso.",
    factLabel: "¿Sabías que…?",
    fact: "El bien de la UNESCO también incluye la basílica de San Pablo Extramuros.",
    imageAlt: "Vista panorámica del Coliseo, uno de los monumentos más conocidos de Roma",
    photoLabel: "Foto",
    back: "Volver a Italia"
  },
  fr: {
    locale: "fr_IT",
    title: "Rome – ville de l’Antiquité, des papes et de l’histoire européenne | Europe Explorer",
    description: "Découvrez Rome, où les forums antiques et le Colisée côtoient basiliques chrétiennes, palais Renaissance et places baroques. Explorez la Ville éternelle sur la carte.",
    kicker: "La Ville éternelle, où l’histoire européenne se dévoile par strates",
    lead: "Rome ne se résume pas à son ancien rôle de capitale impériale. Monuments antiques, héritage chrétien et rues de la Renaissance et du Baroque composent un paysage urbain exceptionnel.",
    support: "Les lieux de Rome et de ses environs sont ajoutés progressivement à la carte ; explorez les points déjà disponibles sur la carte Europe Explorer.",
    cta: "Explorer sur la carte",
    storyTitle: "Une ville dont l’histoire n’a jamais cessé de se réécrire",
    story: "Selon la tradition romaine, la ville fut fondée sur les rives du Tibre en 753 av. J.-C. D’un établissement sur les collines, Rome devint le centre d’une république puis d’un empire dont les routes, le droit et l’architecture marquèrent l’Europe. Les temples, forums et amphithéâtres antiques ont traversé les siècles : la Rome chrétienne y ajouta ses basiliques, le Moyen Âge ses tours et palais fortifiés, puis la Renaissance et le Baroque leurs places, fontaines et œuvres d’art. Ces époques superposées donnent à la ville son caractère unique. Le centre historique de Rome est inscrit au patrimoine mondial de l’UNESCO depuis 1980 ; le périmètre protégé fut étendu en 1990. Rome est bien plus qu’une collection de monuments : son histoire se découvre dans chaque rue.",
    factLabel: "Le saviez-vous ?",
    fact: "Le bien inscrit à l’UNESCO comprend aussi la basilique Saint-Paul-hors-les-Murs.",
    imageAlt: "Vue panoramique du Colisée, l’un des monuments emblématiques de Rome",
    photoLabel: "Photo",
    back: "Retour en Italie"
  },
  it: {
    locale: "it_IT",
    title: "Roma – città dell’antichità, dei papi e della storia europea | Europe Explorer",
    description: "Scopri Roma, dove i fori antichi e il Colosseo incontrano basiliche cristiane, palazzi rinascimentali e piazze barocche. Esplora la Città Eterna sulla mappa.",
    kicker: "La Città Eterna, dove la storia europea si rivela a strati",
    lead: "Roma è molto più dell’antico centro di un impero. Monumenti classici, eredità cristiana e strade rinascimentali e barocche compongono un paesaggio urbano senza eguali.",
    support: "I luoghi di Roma e dei dintorni vengono aggiunti progressivamente alla mappa; esplora i punti già disponibili sulla mappa di Europe Explorer.",
    cta: "Esplora sulla mappa",
    storyTitle: "Una città la cui storia non ha mai smesso di riscriversi",
    story: "Secondo la tradizione romana, la città nacque sulle rive del Tevere nel 753 a.C. Da insediamento sui colli divenne il centro della Repubblica e poi di un impero le cui strade, leggi e architetture influenzarono l’Europa. Templi, fori e anfiteatri antichi non scomparvero: la Roma cristiana vi aggiunse basiliche, il Medioevo torri e palazzi fortificati, mentre Rinascimento e Barocco portarono piazze, fontane e opere d’arte. Questa sovrapposizione di epoche definisce il carattere della città. Il centro storico di Roma è nella lista del Patrimonio mondiale UNESCO dal 1980; l’area tutelata fu ampliata nel 1990. Roma non è soltanto un insieme di monumenti famosi: la storia riaffiora a ogni ponte e in ogni strada laterale.",
    factLabel: "Lo sapevi?",
    fact: "Il sito UNESCO comprende anche la Basilica di San Paolo fuori le Mura.",
    imageAlt: "Veduta panoramica del Colosseo, uno dei monumenti più riconoscibili di Roma",
    photoLabel: "Foto",
    back: "Torna all’Italia"
  },
  nl: {
    locale: "nl_IT",
    title: "Rome – stad van de oudheid, pausen en Europese geschiedenis | Europe Explorer",
    description: "Ontdek Rome, waar antieke fora en het Colosseum samenkomen met christelijke basilieken, renaissancepaleizen en barokke pleinen. Verken de Eeuwige Stad op de kaart.",
    kicker: "De Eeuwige Stad, waar Europese geschiedenis laag voor laag zichtbaar wordt",
    lead: "Rome is meer dan het voormalige centrum van een wereldrijk. Antieke monumenten, christelijk erfgoed en renaissance- en barokstraten vormen samen een uniek stadslandschap.",
    support: "We voegen de plekken van Rome en omgeving geleidelijk aan de kaart toe; ontdek de locaties die nu al beschikbaar zijn op de Europe Explorer-kaart.",
    cta: "Ontdek op de kaart",
    storyTitle: "Een stad waarvan het verhaal steeds opnieuw werd geschreven",
    story: "Volgens de Romeinse overlevering werd de stad in 753 v.Chr. aan de Tiber gesticht. Een nederzetting op de heuvels werd het centrum van de Republiek en later van een rijk waarvan wegen, recht en bouwkunst Europa beïnvloedden. Antieke tempels, fora en amfitheaters bleven deel van de stad: het christelijke Rome voegde basilieken toe, de middeleeuwen torens en versterkte paleizen, en renaissance en barok brachten nieuwe pleinen, fonteinen en kunstwerken. Die opeenstapeling van tijdperken bepaalt het karakter van Rome. Het historische centrum staat sinds 1980 op de UNESCO-Werelderfgoedlijst; in 1990 werd het beschermde gebied uitgebreid. Rome is meer dan een verzameling monumenten: haar geschiedenis is zichtbaar in elke straat.",
    factLabel: "Wist je dat?",
    fact: "Het UNESCO-werelderfgoed omvat ook de Sint-Paulus buiten de Muren-basiliek.",
    imageAlt: "Panoramisch uitzicht op het Colosseum, een van de bekendste monumenten van Rome",
    photoLabel: "Foto",
    back: "Terug naar Italië"
  }
};

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "IT", lat: CENTER.lat, lon: CENTER.lon,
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
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">'
  ).join("\n");
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join("");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "City",
      name: "Rome",
      alternateName: ["Roma", "Rom", "Rome", "Roma"],
      containedInPlace: { "@type": "Country", name: "Italy" },
      geo: {
        "@type": "GeoCoordinates",
        latitude: Number(CENTER.lat),
        longitude: Number(CENTER.lon)
      },
      description: t.description,
      image: PHOTO.src,
      url: canonical
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/italy" },
        { "@type": "ListItem", position: 2, name: lang === "cs" ? "Řím" : lang === "de" ? "Rom" : lang === "es" || lang === "it" ? "Roma" : lang === "fr" ? "Rome" : lang === "nl" ? "Rome" : "Rome", item: canonical }
      ]
    }
  ];

  const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}
*{box-sizing:border-box}
body{margin:0;min-width:320px;background:#101c2b}
.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}
.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}
.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}
.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}
.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}
.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}
.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}
.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}
.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}
.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}
.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}
.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}
.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}
.copy{max-width:760px}
.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}
.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}
.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}
.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}
.hero-action{margin-top:25px}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:54px}
.cta span{font-size:19px}
.photo-wrap{min-width:0;margin:0}
.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}
.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}
.photo-credit a{color:#d8b080;text-decoration:none}
.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}
.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}
.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}
.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}
.foot a{color:#c4d0d7;text-decoration:none}
.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
`;

  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="600">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + styles + '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(lang === "cs" ? "Řím" : lang === "de" ? "Rom" : lang === "es" || lang === "it" ? "Roma" : "Rome") + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(lang === "cs" ? "Řím" : lang === "de" ? "Rom" : lang === "es" || lang === "it" ? "Roma" : "Rome") + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="600" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">' + escapeHtml(t.photoLabel) + ': ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/italy">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join("\n");

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
