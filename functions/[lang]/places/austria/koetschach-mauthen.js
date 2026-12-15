import regionRegistry from "../../../../data/geography/regions.json" assert { type: "json" }

const SITE = "https://europe-explorer.org"
const SLUG = "/places/austria/koetschach-mauthen"
const CENTER = { lat: "46.67837", lon: "13.00461", zoom: "16" }
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"]
const COUNTRY = { cs: "Rakousko", de: "Österreich", en: "Austria", es: "Austria", fr: "Autriche", it: "Austria", nl: "Oostenrijk" }
const REGION = { cs: "Korutany", de: "Kärnten", en: "Carinthia", es: "Carintia", fr: "Carinthie", it: "Carinzia", nl: "Karinthië" }
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/1/1a/9640_K%C3%B6tschach-Mauthen%2C_K%C3%B6tschach-Mauthen_01_2022-10-31.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:9640_K%C3%B6tschach-Mauthen,_K%C3%B6tschach-Mauthen_01_2022-10-31.jpg",
  author: "Hangman'sDeath",
  license: "CC0 1.0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Kötschach-Mauthen – dvojí historické městečko v údolí Gail | Europe Explorer",
    "description": "Objevte Kötschach-Mauthen v Korutanech: Gailtaler Dom, obchodní dějiny Mauthenu, muzeum 1915–1918 a geokulturní stezku pod Karnskými Alpami.",
    "kicker": "Dvě historická jádra na cestě k italským Alpám",
    "lead": "Kötschach-Mauthen spojuje někdejší tržní městečko Kötschach s historickým Mauthenem, které střežilo obchodní cestu přes Karnské Alpy. Dnes je vstupní branou do horního Gailtalu i světa místních tradic.",
    "support": "Prozkoumejte na mapě Europe Exploreru historické centrum, Gailtaler Dom i místa v okolních údolích. Zobrazené body se řídí aktuálním mapovým pokrytím.",
    "cta": "Prozkoumat Kötschach-Mauthen na mapě",
    "storyTitle": "Dvě obce, jeden příběh mezi Alpami a Itálií",
    "factLabel": "Zajímavost",
    "fact": "Geokulturní procházka od Gailtaler Dom do Mauthenu trvá přibližně 2,5 až 3,5 hodiny.",
    "imageAlt": "Letecký pohled na Kötschach-Mauthen s domy v údolí a horským masivem v pozadí",
    "photoLabel": "Fotografie",
    "back": "Zpět na průvodce Korutany",
    "story": "Kötschach-Mauthen leží v horním Gailtalu na cestě k Plöckenpassu a italskému Furlansku. Má dvě historická jádra: Kötschach býval tržním a řemeslným střediskem, Mauthen celní stanicí na obchodní cestě. Mauthen je doložen roku 1276, Kötschach roku 1299. Spojení obou obcí vstoupilo v platnost 1. ledna 1958 a dodnes vysvětluje dvojí charakter místa. Nad Kötschachem stojí pozdně gotický kostel Nanebevzetí Panny Marie, známý jako Gailtaler Dom; dnešní stavba vznikla v letech 1518–1527. Geokulturní stezka propojuje zkameněliny a kamenné památky od kostela až do Mauthenu. Muzeum 1915–1918 v radnici připomíná někdejší frontu v Karnských Alpách. Region je také centrem Slow Food Travel, které představuje místní potravinářská řemesla a výrobce."
  },
  "de": {
    "locale": "de_AT",
    "title": "Kötschach-Mauthen – historischer Doppelort im Gailtal | Europe Explorer",
    "description": "Entdecken Sie Kötschach-Mauthen in Kärnten: Gailtaler Dom, Handelsgeschichte, das Museum 1915–1918 und den geokulturellen Weg am Fuß der Karnischen Alpen.",
    "kicker": "Zwei historische Ortskerne am Weg nach Italien",
    "lead": "Kötschach-Mauthen verbindet den ehemaligen Marktort Kötschach mit dem geschichtsträchtigen Mauthen an einer alten Handelsroute über die Karnischen Alpen. Heute ist der Doppelort ein Tor ins obere Gailtal und zu regionalen Traditionen.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Ortskern, den Gailtaler Dom und Plätze in den umliegenden Tälern. Die angezeigten Punkte richten sich nach der aktuellen Kartenabdeckung.",
    "cta": "Kötschach-Mauthen auf der Karte entdecken",
    "storyTitle": "Zwei Orte, eine Geschichte zwischen Alpen und Italien",
    "factLabel": "Wissenswert",
    "fact": "Der geokulturelle Spazierweg vom Gailtaler Dom nach Mauthen dauert etwa 2,5 bis 3,5 Stunden.",
    "imageAlt": "Luftaufnahme von Kötschach-Mauthen mit Häusern im Tal und dem Gebirge im Hintergrund",
    "photoLabel": "Foto",
    "back": "Zurück zum Kärnten-Guide",
    "story": "Kötschach-Mauthen liegt im oberen Gailtal an der Route zum Plöckenpass und ins italienische Friaul. Der Doppelort hat zwei historische Kerne: Kötschach war Markt- und Handwerkszentrum, Mauthen eine Zollstation an einer Handelsstraße. Mauthen ist 1276 erstmals belegt, Kötschach 1299. Ihre Vereinigung trat am 1. Jänner 1958 in Kraft und prägt bis heute den Ort. Über Kötschach erhebt sich die spätgotische Pfarrkirche Maria Himmelfahrt, bekannt als Gailtaler Dom; der heutige Bau entstand 1518–1527. Ein geokultureller Weg verbindet Fossilien und steinerne Zeugnisse vom Dom bis nach Mauthen. Das Museum 1915–1918 im Rathaus erinnert an die Front in den Karnischen Alpen. Zugleich ist die Region ein Zentrum von Slow Food Travel und regionaler Lebensmittelhandwerkskunst."
  },
  "en": {
    "locale": "en_AT",
    "title": "Kötschach-Mauthen – a historic twin town in the Gail Valley | Europe Explorer",
    "description": "Explore Kötschach-Mauthen in Carinthia: the Gailtal Cathedral, old trade routes, the Museum 1915–1918 and a geocultural trail beneath the Carnic Alps.",
    "kicker": "Two historic centres on the Alpine route to Italy",
    "lead": "Kötschach-Mauthen brings together the former market town of Kötschach and historic Mauthen, once a customs point on the route across the Carnic Alps. Today the twin settlement opens the way into the upper Gail Valley and its living traditions.",
    "support": "Explore the historic centre, the Gailtal Cathedral and places in the surrounding valleys on the Europe Explorer map. Displayed points depend on current map coverage.",
    "cta": "Explore Kötschach-Mauthen on the map",
    "storyTitle": "Two settlements, one story between the Alps and Italy",
    "factLabel": "Did you know?",
    "fact": "The geocultural walk from the Gailtal Cathedral to Mauthen takes around 2.5 to 3.5 hours.",
    "imageAlt": "Aerial view of Kötschach-Mauthen, with village houses in the valley and mountains behind",
    "photoLabel": "Photo",
    "back": "Back to the Carinthia guide",
    "story": "Kötschach-Mauthen lies in the upper Gail Valley on the route towards Plöcken Pass and Italy’s Friuli. The town has two historic centres: Kötschach grew as a market and craft settlement, while Mauthen served as a customs post on an old trade route. Mauthen is documented in 1276 and Kötschach in 1299. Their union took effect on 1 January 1958 and still shapes the town’s two-centre character. Above Kötschach stands the late-Gothic parish church of Our Lady, known as the Gailtal Cathedral; the present building dates from 1518–1527. A geocultural trail links fossils and stone monuments between the church and Mauthen. The town hall houses the Museum 1915–1918, recalling the First World War front in the Carnic Alps. The area is also a centre of Slow Food Travel and traditional food crafts."
  },
  "es": {
    "locale": "es_AT",
    "title": "Kötschach-Mauthen – dos núcleos históricos en el valle del Gail | Europe Explorer",
    "description": "Descubre Kötschach-Mauthen en Carintia: la catedral del Gailtal, antiguas rutas comerciales, el Museo 1915–1918 y un sendero geocultural bajo los Alpes Cárnicos.",
    "kicker": "Dos centros históricos en la ruta alpina hacia Italia",
    "lead": "Kötschach-Mauthen reúne el antiguo mercado de Kötschach y el histórico Mauthen, antiguo puesto aduanero en la ruta que cruza los Alpes Cárnicos. Hoy es una puerta al alto valle del Gail y a sus tradiciones.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la catedral del Gailtal y los valles cercanos. Los puntos visibles dependen de la cobertura cartográfica actual.",
    "cta": "Explorar Kötschach-Mauthen en el mapa",
    "storyTitle": "Dos pueblos y una historia entre los Alpes e Italia",
    "factLabel": "¿Sabías que…?",
    "fact": "El paseo geocultural desde la catedral del Gailtal hasta Mauthen dura unas 2,5 a 3,5 horas.",
    "imageAlt": "Vista aérea de Kötschach-Mauthen, con casas en el valle y montañas al fondo",
    "photoLabel": "Fotografía",
    "back": "Volver a la guía de Carintia",
    "story": "Kötschach-Mauthen se encuentra en el alto valle del Gail, en la ruta hacia el paso de Plöcken y el Friuli italiano. Tiene dos núcleos históricos: Kötschach fue mercado y centro artesanal, mientras que Mauthen actuó como aduana en una antigua ruta comercial. Mauthen aparece documentado en 1276 y Kötschach en 1299. Su unión entró en vigor el 1 de enero de 1958 y aún define el carácter doble del lugar. Sobre Kötschach se alza la iglesia gótica tardía de Nuestra Señora, llamada catedral del Gailtal; el edificio actual data de 1518–1527. Un sendero geocultural enlaza fósiles y testimonios de piedra entre la iglesia y Mauthen. El ayuntamiento alberga el Museo 1915–1918, dedicado al frente de la Primera Guerra Mundial en los Alpes Cárnicos. La zona es también un centro de Slow Food Travel."
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Kötschach-Mauthen – deux bourgs historiques dans la vallée de la Gail | Europe Explorer",
    "description": "Découvrez Kötschach-Mauthen en Carinthie : la cathédrale de la Gail, les anciennes routes commerciales, le musée 1915–1918 et un parcours géoculturel au pied des Alpes carniques.",
    "kicker": "Deux centres historiques sur la route alpine vers l’Italie",
    "lead": "Kötschach-Mauthen réunit l’ancien bourg marchand de Kötschach et Mauthen, autrefois poste douanier sur la route franchissant les Alpes carniques. Aujourd’hui, ce double village ouvre sur la haute vallée de la Gail et ses traditions.",
    "support": "Explorez le centre historique, la cathédrale de la Gail et les vallées voisines sur la carte Europe Explorer. Les points affichés dépendent de la couverture cartographique actuelle.",
    "cta": "Explorer Kötschach-Mauthen sur la carte",
    "storyTitle": "Deux bourgs, une histoire entre les Alpes et l’Italie",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parcours géoculturel entre la cathédrale de la Gail et Mauthen dure environ 2 h 30 à 3 h 30.",
    "imageAlt": "Vue aérienne de Kötschach-Mauthen, avec les maisons dans la vallée et les montagnes en arrière-plan",
    "photoLabel": "Photo",
    "back": "Retour au guide de Carinthie",
    "story": "Kötschach-Mauthen se trouve dans la haute vallée de la Gail, sur la route du col de Plöcken et du Frioul italien. La commune possède deux centres : Kötschach était un bourg marchand et artisanal, tandis que Mauthen servait de poste douanier sur une voie commerciale. Mauthen est attesté en 1276 et Kötschach en 1299. Leur réunion est entrée en vigueur le 1er janvier 1958 et marque le caractère double du lieu. Au-dessus de Kötschach se dresse l’église gothique tardive Notre-Dame, appelée cathédrale de la Gail ; l’édifice actuel date de 1518–1527. Un parcours géoculturel relie fossiles et témoignages de pierre entre l’église et Mauthen. L’hôtel de ville abrite le musée 1915–1918, consacré au front de la Première Guerre mondiale dans les Alpes carniques. La région est liée au Slow Food Travel."
  },
  "it": {
    "locale": "it_AT",
    "title": "Kötschach-Mauthen – due borghi storici nell’alta valle della Gail | Europe Explorer",
    "description": "Scopri Kötschach-Mauthen in Carinzia: il Duomo della Gailtal, le antiche vie commerciali, il Museo 1915–1918 e il percorso geoculturale ai piedi delle Alpi Carniche.",
    "kicker": "Due centri storici sulla via alpina verso l’Italia",
    "lead": "Kötschach-Mauthen unisce l’antico borgo mercantile di Kötschach a Mauthen, storica stazione doganale sulla via che attraversava le Alpi Carniche. Oggi il doppio centro apre la strada all’alta valle della Gail e alle sue tradizioni.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il Duomo della Gailtal e le valli circostanti. I punti visibili dipendono dalla copertura cartografica attuale.",
    "cta": "Esplora Kötschach-Mauthen sulla mappa",
    "storyTitle": "Due borghi, una storia tra le Alpi e l’Italia",
    "factLabel": "Lo sapevi?",
    "fact": "Il percorso geoculturale dal Duomo della Gailtal a Mauthen richiede circa 2,5–3,5 ore.",
    "imageAlt": "Veduta aerea di Kötschach-Mauthen, con le case nella valle e le montagne sullo sfondo",
    "photoLabel": "Foto",
    "back": "Torna alla guida della Carinzia",
    "story": "Kötschach-Mauthen si trova nell’alta valle della Gail, sulla strada verso il passo di Plöcken e il Friuli italiano. Ha due nuclei storici: Kötschach era un mercato e centro artigianale, mentre Mauthen fungeva da dogana lungo un’antica via commerciale. Mauthen è documentata dal 1276 e Kötschach dal 1299. La loro unione entrò in vigore il 1º gennaio 1958 e ancora oggi definisce il carattere doppio del luogo. Sopra Kötschach sorge la chiesa tardogotica di Nostra Signora, nota come Duomo della Gailtal; l’edificio attuale risale al 1518–1527. Un percorso geoculturale collega fossili e testimonianze in pietra tra la chiesa e Mauthen. Il municipio ospita il Museo 1915–1918, dedicato al fronte della Prima guerra mondiale nelle Alpi Carniche. La zona è anche legata a Slow Food Travel."
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Kötschach-Mauthen – twee historische dorpskernen in het Gaildal | Europe Explorer",
    "description": "Ontdek Kötschach-Mauthen in Karinthië: de Gailtaler Dom, oude handelsroutes, het Museum 1915–1918 en een geoculturele wandelroute aan de voet van de Karnische Alpen.",
    "kicker": "Twee historische kernen op de Alpenroute naar Italië",
    "lead": "Kötschach-Mauthen verbindt het vroegere marktstadje Kötschach met het historische Mauthen, ooit een douanepost op de route over de Karnische Alpen. Vandaag vormt de dubbelplaats de toegang tot het bovenste Gaildal en zijn levende tradities.",
    "support": "Verken op de kaart van Europe Explorer het historische centrum, de Gailtaler Dom en plekken in de omliggende dalen. Getoonde punten zijn afhankelijk van de actuele kaartdekking.",
    "cta": "Verken Kötschach-Mauthen op de kaart",
    "storyTitle": "Twee kernen, één verhaal tussen de Alpen en Italië",
    "factLabel": "Wist je dat?",
    "fact": "De geoculturele wandeling van de Gailtaler Dom naar Mauthen duurt ongeveer 2,5 tot 3,5 uur.",
    "imageAlt": "Luchtfoto van Kötschach-Mauthen met huizen in het dal en bergen op de achtergrond",
    "photoLabel": "Foto",
    "back": "Terug naar de gids van Karinthië",
    "story": "Kötschach-Mauthen ligt in het bovenste Gaildal op de route naar de Plöckenpas en het Italiaanse Friuli. De plaats heeft twee historische kernen: Kötschach was een markt- en ambachtscentrum, terwijl Mauthen een douanepost aan een oude handelsroute was. Mauthen wordt vermeld in 1276 en Kötschach in 1299. Hun vereniging werd van kracht op 1 januari 1958 en bepaalt het dubbele karakter van de plaats. Boven Kötschach staat de laatgotische parochiekerk van Onze-Lieve-Vrouw, bekend als de Gailtaler Dom; het huidige gebouw dateert uit 1518–1527. Een geoculturele route verbindt fossielen en stenen getuigenissen tussen de kerk en Mauthen. Het gemeentehuis huisvest het Museum 1915–1918 over het front van de Eerste Wereldoorlog in de Karnische Alpen. De streek is verbonden met Slow Food Travel."
  }
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: "map", country: "AT", lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return "/?" + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } })
  const region = regionRegistry.regions.find(item => item.id === "at-kaernten")
  if (!region || region.record_status !== "active" || !["source_implemented", "published"].includes(region.publication_status)) {
    return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } })
  }
  const t = LANGS[lang]
  const canonical = SITE + "/" + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + "/" + code + SLUG + '">').join("\n")
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join("")
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "City", name: "Kötschach-Mauthen", alternateName: ["Koetschach-Mauthen", "Kötschach", "Mauthen"], containedInPlace: { "@type": "AdministrativeArea", name: "Carinthia" }, geo: { "@type": "GeoCoordinates", latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) }, description: t.description, image: PHOTO.src, url: canonical },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: COUNTRY[lang], item: SITE + "/" + lang + "/places/austria" },
      { "@type": "ListItem", position: 2, name: REGION[lang], item: SITE + "/" + lang + "/places/austria/kaernten" },
      { "@type": "ListItem", position: 3, name: "Kötschach-Mauthen", item: canonical }
    ]}
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/austria">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/austria/kaernten">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Kötschach-Mauthen</span></nav><div class="hero-grid">
<div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Kötschach-Mauthen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang).replace(/&/g,"&amp;")}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2802" height="2586" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">${escapeHtml(t.photoLabel)}: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/austria/kaernten">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300, s-maxage=1800", "x-content-type-options": "nosniff" } })
}
