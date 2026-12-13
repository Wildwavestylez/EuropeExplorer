import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" };
import { destinationDiscoveryHtml } from "../../../_lib/destination-discovery.js";

const SITE = "https://europe-explorer.org";
const SLUG = "/places/slovakia/sahy";
const CENTER = { lat: "48.069604", lon: "18.951305", zoom: "16" };
const CITY = { lat: 48.075, lon: 18.945833 };
const NAME = "Šahy";
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Front_Status_Quo_Synagoge_%C5%A0ahy.jpg/1280px-Front_Status_Quo_Synagoge_%C5%A0ahy.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Front_Status_Quo_Synagoge_%C5%A0ahy.jpg",
  author: "Wanfried-Dublin", license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", width: 1280, height: 960
};
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = { cs: "Slovensko", de: "Slowakei", en: "Slovakia", es: "Eslovaquia", fr: "Slovaquie", it: "Slovacchia", nl: "Slowakije" };
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Šahy – premonstrátský klášter, synagoga a Hont | Europe Explorer",
    "description": "Objevte Šahy v údolí Ipľu: klášterní kostel s portálem ze 13. století, historickou synagogu, Hontianské muzeum a kalvárii.",
    "kicker": "Historické město na hranici Hontu a Poiplí",
    "lead": "V údolí řeky Ipľu se Šahy rozvinuly kolem středověkého premonstrátského kláštera a pozdějšího sídla Hontianské stolice. Jejich centrum propojuje barokní kostel s portálem ze 13. století, obnovenou synagogu a někdejší župní dům.",
    "support": "Prozkoumejte historické centrum Šah a okolí řeky Ipľu přímo v mapě Europe Exploreru.",
    "cta": "Prozkoumat Šahy na mapě",
    "storyTitle": "Klášter, který dal městu směr",
    "factLabel": "Věděli jste?",
    "fact": "První písemná zmínka o osadě Saag pochází z roku 1237; založení kláštera se klade do let 1236–1240.",
    "imageAlt": "Fasáda synagogy Status Quo Ante v Šahách, postavené roku 1852 a obnovené jako galerie a kulturní centrum",
    "back": "Zpět na Slovensko",
    "story": "Šahy leží v údolí Ipľu mezi Krupinskou vrchovinou a maďarským pohořím Börzsöny. Osada Saag je doložena roku 1237; její rozvoj zásadně ovlivnil premonstrátský klášter, založený podle novějších výzkumů v letech 1236–1240. Klášterní proboštství se stalo důležitým hodnověrným místem pro Hont i okolní stolice. Po osmanských vpádech byl klášter roku 1546 opevněn a v roce 1552 dobyt. Od roku 1806 byly Šahy sídlem Hontianské stolice a někdejší župní dům dnes slouží jako radnice. V centru stojí barokní kostel Nanebevzetí Panny Marie s románsko-gotickým portálem ze 13. století, vloženým při přestavbě roku 1734. Židovskou historii připomíná synagoga z roku 1852, dnes obnovená jako galerie a kulturní centrum. Kalvárie z roku 1907 nabízí výhled na město a údolí Ipľu."
  },
  "de": {
    "locale": "de_SK",
    "title": "Šahy – Prämonstratenserkloster, Synagoge und Komitat Hont | Europe Explorer",
    "description": "Entdecken Sie Šahy im Ipeľtal: die Klosterkirche mit Portal aus dem 13. Jahrhundert, die historische Synagoge und den Kalvarienberg.",
    "kicker": "Historische Stadt im Herzen der Region Hont",
    "lead": "Im Tal des Ipeľ entwickelte sich Šahy rund um ein mittelalterliches Prämonstratenserkloster und den späteren Sitz des Komitats Hont. Das Zentrum verbindet eine Barockkirche mit Portal aus dem 13. Jahrhundert, eine restaurierte Synagoge und das ehemalige Komitatshaus.",
    "support": "Entdecken Sie die Altstadt von Šahy und das Ipeľtal direkt auf der Europe-Explorer-Karte.",
    "cta": "Šahy auf der Karte entdecken",
    "storyTitle": "Ein Kloster prägte die Stadtgeschichte",
    "factLabel": "Schon gewusst?",
    "fact": "Die erste schriftliche Erwähnung der Siedlung Saag stammt aus dem Jahr 1237; das Kloster entstand um 1236–1240.",
    "imageAlt": "Fassade der Status-quo-ante-Synagoge in Šahy, erbaut 1852 und heute Galerie und Kulturzentrum",
    "back": "Zurück in die Slowakei",
    "story": "Šahy liegt im Tal des Ipeľ zwischen dem Krupinská-Hügelland und dem ungarischen Börzsöny-Gebirge. Die Siedlung Saag ist 1237 belegt; ihre Entwicklung prägte ein Prämonstratenserkloster, das laut neuerer Forschung zwischen 1236 und 1240 gegründet wurde. Nach osmanischen Einfällen wurde das Kloster 1546 befestigt und 1552 erobert. Ab 1806 war Šahy Sitz des Komitats Hont; das einstige Komitatshaus ist heute Rathaus. Im Zentrum steht die barocke Kirche Mariä Himmelfahrt mit einem romanisch-gotischen Portal aus dem 13. Jahrhundert, das 1734 beim Umbau wiederverwendet wurde. Die Synagoge von 1852 dient heute als Galerie und Kulturzentrum. Der Kalvarienberg von 1907 eröffnet einen Blick über das Ipeľtal."
  },
  "en": {
    "locale": "en_SK",
    "title": "Šahy – Premonstratensian monastery, synagogue and Hont heritage | Europe Explorer",
    "description": "Explore Šahy in the Ipeľ valley: its medieval monastery church, 1852 synagogue, former Hont County hall and historic Calvary.",
    "kicker": "A historic town in the heart of Hont",
    "lead": "Šahy grew in the Ipeľ valley around a medieval Premonstratensian monastery and later became the seat of Hont County. Its centre brings together a Baroque church with a thirteenth-century portal, a restored synagogue and the former county hall.",
    "support": "Explore the historic centre of Šahy and the Ipeľ valley on the Europe Explorer map.",
    "cta": "Explore Šahy on the map",
    "storyTitle": "The monastery that shaped a town",
    "factLabel": "Did you know?",
    "fact": "The settlement of Saag is first recorded in 1237, while the monastery was founded around 1236–1240.",
    "imageAlt": "Facade of the Status Quo Ante Synagogue in Šahy, built in 1852 and now a gallery and cultural centre",
    "back": "Back to Slovakia",
    "story": "Šahy lies in the Ipeľ valley, between the Krupina Hills and Hungary’s Börzsöny range. The settlement of Saag is recorded in 1237; its growth was shaped by a Premonstratensian monastery founded, according to recent research, around 1236–1240. After Ottoman incursions, the monastery was fortified in 1546 and captured in 1552. From 1806, Šahy was the seat of Hont County, and the former county hall is now the town hall. The centre is marked by the Baroque Church of the Assumption, which incorporates a Romanesque-Gothic portal from the thirteenth century, reused during rebuilding in 1734. The synagogue built in 1852 now serves as a gallery and cultural centre. Calvary Hill, built in 1907, offers views across the Ipeľ valley."
  },
  "es": {
    "locale": "es_SK",
    "title": "Šahy – monasterio premonstratense, sinagoga e historia de Hont | Europe Explorer",
    "description": "Descubre Šahy en el valle del Ipeľ: la iglesia monástica medieval, la sinagoga de 1852, la antigua sede del condado de Hont y el Calvario.",
    "kicker": "Una ciudad histórica en el corazón de Hont",
    "lead": "Šahy creció en el valle del Ipeľ alrededor de un monasterio premonstratense medieval y más tarde fue sede del condado de Hont. Su centro reúne una iglesia barroca con un portal del siglo XIII, una sinagoga restaurada y la antigua casa condal.",
    "support": "Explora el centro histórico de Šahy y el valle del Ipeľ en el mapa de Europe Explorer.",
    "cta": "Explorar Šahy en el mapa",
    "storyTitle": "El monasterio que marcó la ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "La primera mención escrita del asentamiento de Saag data de 1237; el monasterio se fundó hacia 1236–1240.",
    "imageAlt": "Fachada de la sinagoga Status Quo Ante de Šahy, construida en 1852 y hoy galería y centro cultural",
    "back": "Volver a Eslovaquia",
    "story": "Šahy se encuentra en el valle del río Ipeľ, entre las colinas de Krupina y la sierra húngara de Börzsöny. El asentamiento de Saag está documentado en 1237; su desarrollo quedó marcado por un monasterio premonstratense fundado, según estudios recientes, entre 1236 y 1240. Tras las incursiones otomanas, el monasterio fue fortificado en 1546 y conquistado en 1552. Desde 1806 Šahy fue sede del condado de Hont, y la antigua casa condal alberga hoy el ayuntamiento. En el centro destaca la iglesia barroca de la Asunción, que conserva un portal románico-gótico del siglo XIII reutilizado durante la reconstrucción de 1734. La sinagoga de 1852 funciona hoy como galería y centro cultural. El Calvario de 1907 ofrece vistas del valle del Ipeľ."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Šahy – monastère prémontré, synagogue et héritage de Hont | Europe Explorer",
    "description": "Découvrez Šahy dans la vallée de l’Ipeľ : l’église médiévale du monastère, la synagogue de 1852, l’ancien siège du comitat de Hont et le calvaire.",
    "kicker": "Une ville historique au cœur du Hont",
    "lead": "Šahy s’est développée dans la vallée de l’Ipeľ autour d’un monastère prémontré médiéval, avant de devenir le siège du comitat de Hont. Son centre réunit une église baroque au portail du XIIIe siècle, une synagogue restaurée et l’ancien hôtel du comitat.",
    "support": "Explorez le centre historique de Šahy et la vallée de l’Ipeľ sur la carte Europe Explorer.",
    "cta": "Explorer Šahy sur la carte",
    "storyTitle": "Le monastère qui a façonné la ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première mention écrite de Saag date de 1237 ; le monastère fut fondé vers 1236–1240.",
    "imageAlt": "Façade de la synagogue Status Quo Ante de Šahy, construite en 1852 et aujourd’hui galerie et centre culturel",
    "back": "Retour en Slovaquie",
    "story": "Šahy se trouve dans la vallée de l’Ipeľ, entre les collines de Krupina et le massif hongrois du Börzsöny. Le village de Saag est attesté en 1237 ; son développement fut marqué par la fondation d’un monastère prémontré, datée par les recherches récentes des années 1236 à 1240. Après les incursions ottomanes, le monastère fut fortifié en 1546 puis pris en 1552. Dès 1806, Šahy fut le siège du comitat de Hont ; l’ancien hôtel du comitat abrite aujourd’hui la mairie. Au centre se dresse l’église baroque de l’Assomption, qui conserve un portail romano-gothique du XIIIe siècle, remployé lors de la reconstruction de 1734. La synagogue de 1852 accueille aujourd’hui une galerie et un centre culturel. Le calvaire de 1907 offre une vue sur la vallée de l’Ipeľ."
  },
  "it": {
    "locale": "it_SK",
    "title": "Šahy – monastero premostratense, sinagoga e storia di Hont | Europe Explorer",
    "description": "Scopri Šahy nella valle dell’Ipeľ: la chiesa monastica medievale, la sinagoga del 1852, l’antica sede della contea di Hont e il Calvario.",
    "kicker": "Una città storica nel cuore di Hont",
    "lead": "Šahy si sviluppò nella valle dell’Ipeľ attorno a un monastero premostratense medievale e divenne in seguito sede della contea di Hont. Il centro riunisce una chiesa barocca con portale del XIII secolo, una sinagoga restaurata e l’antica sede amministrativa.",
    "support": "Esplora il centro storico di Šahy e la valle dell’Ipeľ sulla mappa di Europe Explorer.",
    "cta": "Esplora Šahy sulla mappa",
    "storyTitle": "Il monastero che ha segnato la città",
    "factLabel": "Lo sapevi?",
    "fact": "La prima menzione scritta dell’insediamento di Saag risale al 1237; il monastero fu fondato intorno al 1236–1240.",
    "imageAlt": "Facciata della sinagoga Status Quo Ante di Šahy, costruita nel 1852 e oggi galleria e centro culturale",
    "back": "Torna alla Slovacchia",
    "story": "Šahy sorge nella valle dell’Ipeľ, tra le colline di Krupina e i monti ungheresi del Börzsöny. L’insediamento di Saag è attestato nel 1237; il suo sviluppo fu segnato dalla fondazione di un monastero premostratense, datata dagli studi recenti tra il 1236 e il 1240. Dopo le incursioni ottomane, nel 1546 il monastero fu fortificato e nel 1552 conquistato. Dal 1806 Šahy fu sede della contea di Hont; l’antica sede amministrativa è oggi il municipio. Nel centro si trova la chiesa barocca dell’Assunzione, che conserva un portale romanico-gotico del XIII secolo, riutilizzato nella ricostruzione del 1734. La sinagoga del 1852 ospita oggi una galleria e un centro culturale. Il Calvario del 1907 offre una vista sulla valle dell’Ipeľ."
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Šahy – premonstratenzer klooster, synagoge en erfgoed van Hont | Europe Explorer",
    "description": "Ontdek Šahy in het Ipeľdal: de middeleeuwse kloosterkerk, de synagoge uit 1852, het voormalige comitaatshuis en de Calvarieberg.",
    "kicker": "Een historische stad in het hart van Hont",
    "lead": "Šahy groeide in het dal van de Ipeľ rond een middeleeuws premonstratenzer klooster en werd later de zetel van het comitaat Hont. Het centrum verbindt een barokke kerk met een portaal uit de dertiende eeuw, een gerestaureerde synagoge en het voormalige provinciehuis.",
    "support": "Verken het historische centrum van Šahy en het Ipeľdal op de kaart van Europe Explorer.",
    "cta": "Ontdek Šahy op de kaart",
    "storyTitle": "Het klooster dat de stad vormde",
    "factLabel": "Wist je dat?",
    "fact": "De eerste schriftelijke vermelding van Saag dateert uit 1237; het klooster werd rond 1236–1240 gesticht.",
    "imageAlt": "Gevel van de Status Quo Ante-synagoge in Šahy, gebouwd in 1852 en nu galerie en cultureel centrum",
    "back": "Terug naar Slowakije",
    "story": "Šahy ligt in het dal van de Ipeľ, tussen de heuvels van Krupina en het Hongaarse Börzsöny-gebergte. De nederzetting Saag wordt vermeld in 1237; de ontwikkeling werd bepaald door de stichting van een premonstratenzer klooster, die recent onderzoek tussen 1236 en 1240 dateert. Na Ottomaanse invallen werd het klooster in 1546 versterkt en in 1552 veroverd. Vanaf 1806 was Šahy de zetel van het comitaat Hont; het voormalige provinciehuis is nu het stadhuis. In het centrum staat de barokke kerk van Maria-Tenhemelopneming met een romaans-gotisch portaal uit de dertiende eeuw, hergebruikt bij de verbouwing van 1734. De synagoge uit 1852 is nu een galerie en cultureel centrum. Vanaf de Calvarieberg uit 1907 kijk je uit over het Ipeľdal."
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

function breadcrumbHtml(lang, regionName, regionRoute) {
  return '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + regionRoute + '">' + escapeHtml(regionName) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + NAME + '</span>';
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const region = regionRegistry.regions.find(item =>
    item.id === "sk-nitra-region" &&
    item.record_status === "active" &&
    ["source_implemented", "published"].includes(item.publication_status) &&
    item.route &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes("sk-sahy")
  );
  if (!region) {
    return new Response("Not found", {
      status: 404, headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const regionName = region.localized_names?.[lang] || region.name;
  const regionUrl = SITE + "/" + lang + region.route;
  const alternates = SUPPORTED
    .map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">')
    .join("\n");
  const languageLinks = SUPPORTED
    .map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
      (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>')
    .join("");

  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/slovakia" },
    { "@type": "ListItem", position: 2, name: regionName, item: regionUrl },
    { "@type": "ListItem", position: 3, name: NAME, item: canonical }
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "City", name: NAME,
      alternateName: ["Ipolyság", "Saag"],
      description: t.description, url: canonical,
      geo: { "@type": "GeoCoordinates", latitude: CITY.lat, longitude: CITY.lon },
      image: PHOTO.src,
      containedInPlace: { "@type": "AdministrativeArea", name: regionName }
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems }
  ];

  const discovery = await destinationDiscoveryHtml(lang, "sk-sahy");
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(t.title)}"><meta name="twitter:description" content="${escapeHtml(t.description)}"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px 'DM Mono',monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover,.breadcrumb a:focus-visible{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}
.photo-wrap{margin:0;min-width:0;padding:0;background:#142437;border:1px solid #34495b;border-radius:10px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:11px 14px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{padding:54px clamp(23px,7vw,100px) 58px;background:#101c2b}.story article{max-width:920px;margin:0 auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 18px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:25px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:25px}.hero{padding-top:28px}.photo-wrap{max-width:760px}.story{padding-top:40px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:24px 20px 34px}.breadcrumb{font-size:10px;gap:7px;margin-bottom:24px}.hero-grid{gap:22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 20px 42px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="hero-inner"><nav class="breadcrumb" aria-label="Breadcrumb">${breadcrumbHtml(lang, regionName, region.route)}</nav><div class="hero-grid">
<div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${NAME}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`;

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
