import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/kapfenberg'
const DESTINATION_ID = 'at-kapfenberg'
const CENTER = { lat: '47.444167', lon: '15.286389', zoom: '16' }
// Focus the map on Koloman-Wallisch-Platz, the official representative point for Kapfenberg.
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Burg_Oberkapfenberg_R%C3%BCckansicht.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Burg_Oberkapfenberg_R%C3%BCckansicht.JPG",
  "author": "Andreas Garger",
  "license": "Public domain",
  "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-self",
  "width": 1500,
  "height": 1125
}
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]) }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Kapfenberg – hrad Oberkapfenberg a ocelářské dědictví | Europe Explorer",
    "description": "Objevte Kapfenberg ve Štýrsku: hrad Oberkapfenberg, historické centrum a příběh rakouského ocelářství v údolí Mürz.",
    "kicker": "Štýrské město pod středověkým hradem",
    "lead": "Nad Kapfenbergem se tyčí hrad Oberkapfenberg, připomínka středověkého sídla, z něhož vyrostlo dnešní město. Jeho druhou tvář utvářelo ocelářství, které změnilo celé údolí Mürz.",
    "support": "Prozkoumejte hrad, historické centrum i průmyslové dědictví Kapfenbergu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Kapfenberg na mapě",
    "storyTitle": "Od hradu Chaffenberch k rakouskému ocelářskému městu",
    "factLabel": "Věděli jste?",
    "fact": "Kapfenberg získal městská práva 9. května 1924; hrad je písemně doložen už roku 1173.",
    "imageAlt": "Hrad Oberkapfenberg nad městem Kapfenberg ve Štýrsku.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Kapfenberg vyrostl v údolí řeky Mürz na místě, kde se po staletí křížily cesty přes Horní Štýrsko. Nad sídlem se zvedá hrad Oberkapfenberg, jehož počátky sahají přibližně do poloviny 12. století; písemně je doložen roku 1173 jako Chaffenberch. Podhradní trh se v pramenech objevuje ve 13. století a jeho poloha při důležité trase údolím Mürz podporovala řemesla i obchod. Zásadní proměnu přinesl 19. věk: roku 1854 vznikla v Kapfenbergu první rakouská ocelárna na kelímkovou ocel a roku 1894 koupili místní závod bratři Böhlerové. Hutnictví pak určovalo práci, růst i podobu moderního města. Kapfenberg získal městská práva 9. května 1924. Dnešní návštěvník tu může spojit historické centrum, hradní areál a příběh průmyslu s krajinou Mürztalu a okolních hor."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Kapfenberg – Burg Oberkapfenberg und die Geschichte des Stahls | Europe Explorer",
    "description": "Entdecken Sie Kapfenberg in der Steiermark: Burg Oberkapfenberg, Altstadt und Österreichs Stahltradition im Mürztal.",
    "kicker": "Steirische Stadt unter einer mittelalterlichen Burg",
    "lead": "Hoch über Kapfenberg thront die Burg Oberkapfenberg, das Wahrzeichen der Stadt. Neben dem mittelalterlichen Erbe prägte vor allem die Stahlindustrie die Entwicklung des Mürztals.",
    "support": "Entdecken Sie die Burg, die Altstadt und Kapfenbergs Industriegeschichte auf der Europe-Explorer-Karte.",
    "cta": "Kapfenberg auf der Karte entdecken",
    "storyTitle": "Von Chaffenberch zur österreichischen Stahlstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Kapfenberg erhielt am 9. Mai 1924 das Stadtrecht; die Burg ist bereits 1173 urkundlich belegt.",
    "imageAlt": "Burg Oberkapfenberg über der Stadt Kapfenberg in der Steiermark.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Kapfenberg entwickelte sich im Mürztal, wo sich seit Jahrhunderten Wege durch die Obersteiermark kreuzen. Über der Stadt erhebt sich die Burg Oberkapfenberg. Ihre Anfänge reichen in die Mitte des 12. Jahrhunderts zurück; urkundlich erwähnt wurde sie 1173 als Chaffenberch. Der Markt unterhalb der Burg ist im 13. Jahrhundert belegt. Seine Lage an einer wichtigen Verkehrsroute begünstigte Handwerk und Handel. Das 19. Jahrhundert brachte den Wandel: 1854 entstand hier Österreichs erste Tiegelstahlhütte, 1894 kauften die Brüder Böhler das örtliche Stahlwerk. Die Metallindustrie prägte fortan Arbeit, Wachstum und das moderne Stadtbild. Am 9. Mai 1924 erhielt Kapfenberg das Stadtrecht. Heute verbinden sich Altstadt, Burganlage und Industriegeschichte mit der Berglandschaft des Mürztals."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Kapfenberg – Oberkapfenberg Castle and Austria’s steel heritage | Europe Explorer",
    "description": "Discover Kapfenberg in Styria: Oberkapfenberg Castle, the historic centre and Austria’s steelmaking heritage in the Mürz valley.",
    "kicker": "A Styrian town beneath a medieval castle",
    "lead": "Oberkapfenberg Castle crowns the town, recalling the medieval settlement from which Kapfenberg grew. Its other defining story is steelmaking, an industry that transformed the Mürz valley.",
    "support": "Explore the castle, historic centre and industrial heritage of Kapfenberg with the Europe Explorer map.",
    "cta": "Explore Kapfenberg on the map",
    "storyTitle": "From Chaffenberch to an Austrian steel town",
    "factLabel": "Did you know?",
    "fact": "Kapfenberg received town rights on 9 May 1924; its castle is documented as early as 1173.",
    "imageAlt": "Oberkapfenberg Castle above the town of Kapfenberg in Styria.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Kapfenberg grew in the Mürz valley, where routes through Upper Styria have met for centuries. Oberkapfenberg Castle rises above the town. Its origins reach back to the mid-12th century; it was recorded in 1173 as Chaffenberch. The market settlement below the castle appears in 13th-century sources. Its position on an important valley route supported crafts and trade. The 19th century brought a decisive change: Austria’s first crucible-steel works opened here in 1854, and the Böhler brothers acquired the local steelworks in 1894. Metalworking then shaped employment, growth and the town’s identity. Kapfenberg received town rights on 9 May 1924. Today, the historic centre and castle connect the story of industry with the mountain landscape of the Mürz valley."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Kapfenberg – el castillo de Oberkapfenberg y la tradición del acero | Europe Explorer",
    "description": "Descubre Kapfenberg, en Estiria: el castillo de Oberkapfenberg, el centro histórico y el legado siderúrgico del valle del Mürz.",
    "kicker": "Ciudad de Estiria bajo un castillo medieval",
    "lead": "El castillo de Oberkapfenberg domina la ciudad y recuerda el asentamiento medieval del que nació Kapfenberg. La industria del acero dio forma a su otra gran historia y transformó el valle del Mürz.",
    "support": "Explora el castillo, el centro histórico y el patrimonio industrial de Kapfenberg en el mapa de Europe Explorer.",
    "cta": "Explorar Kapfenberg en el mapa",
    "storyTitle": "De Chaffenberch a una ciudad austríaca del acero",
    "factLabel": "¿Sabías que…?",
    "fact": "Kapfenberg obtuvo sus derechos urbanos el 9 de mayo de 1924; el castillo ya aparece documentado en 1173.",
    "imageAlt": "El castillo de Oberkapfenberg sobre la ciudad de Kapfenberg, en Estiria.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Kapfenberg creció en el valle del Mürz, donde se cruzan las rutas de la Alta Estiria. Sobre la ciudad se alza el castillo de Oberkapfenberg, cuyos orígenes se remontan a mediados del siglo XII; aparece documentado en 1173 como Chaffenberch. El mercado a sus pies figura en fuentes del siglo XIII. Su posición junto a una vía favoreció los oficios y el comercio. El siglo XIX transformó la localidad: en 1854 se estableció aquí la primera fábrica austríaca de acero de crisol y, en 1894, los hermanos Böhler adquirieron la siderurgia local. La industria metalúrgica definió desde entonces el trabajo, el crecimiento y la identidad de Kapfenberg. La ciudad obtuvo sus derechos urbanos el 9 de mayo de 1924. Hoy, el centro histórico y el castillo cuentan esta historia en un paisaje de montañas."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Kapfenberg – château d’Oberkapfenberg et héritage de l’acier | Europe Explorer",
    "description": "Découvrez Kapfenberg en Styrie : le château d’Oberkapfenberg, le centre historique et la tradition sidérurgique de la vallée de la Mürz.",
    "kicker": "Une ville styrienne dominée par un château médiéval",
    "lead": "Le château d’Oberkapfenberg domine la ville et rappelle le bourg médiéval dont Kapfenberg est issue. L’industrie sidérurgique a ensuite transformé la vallée de la Mürz.",
    "support": "Explorez le château, le centre historique et le patrimoine industriel de Kapfenberg sur la carte Europe Explorer.",
    "cta": "Explorer Kapfenberg sur la carte",
    "storyTitle": "De Chaffenberch à la ville autrichienne de l’acier",
    "factLabel": "Le saviez-vous ?",
    "fact": "Kapfenberg a obtenu ses droits urbains le 9 mai 1924 ; le château est attesté dès 1173.",
    "imageAlt": "Le château d’Oberkapfenberg au-dessus de la ville de Kapfenberg en Styrie.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Kapfenberg s’est développée dans la vallée de la Mürz, au croisement des routes de Haute-Styrie. Le château d’Oberkapfenberg domine la ville ; ses origines remontent au milieu du XIIe siècle et il est mentionné en 1173 sous le nom de Chaffenberch. Le marché installé à ses pieds apparaît dans les sources au XIIIe siècle. Sa position sur une voie favorisa l’artisanat et le commerce. Le XIXe siècle transforma la localité : la première aciérie autrichienne produisant de l’acier au creuset y fut fondée en 1854, puis les frères Böhler rachetèrent l’usine en 1894. La métallurgie façonna l’emploi, la croissance et l’identité de Kapfenberg. La ville obtint ses droits urbains le 9 mai 1924. Aujourd’hui, centre ancien et château racontent cette histoire dans le paysage montagneux de la vallée."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Kapfenberg – castello di Oberkapfenberg e tradizione dell’acciaio | Europe Explorer",
    "description": "Scopri Kapfenberg in Stiria: il castello di Oberkapfenberg, il centro storico e la tradizione siderurgica della valle della Mürz.",
    "kicker": "Città stiriana dominata da un castello medievale",
    "lead": "Il castello di Oberkapfenberg domina la città e ricorda il borgo medievale da cui nacque Kapfenberg. L’industria dell’acciaio ha poi trasformato profondamente la valle della Mürz.",
    "support": "Esplora il castello, il centro storico e il patrimonio industriale di Kapfenberg con la mappa Europe Explorer.",
    "cta": "Esplora Kapfenberg sulla mappa",
    "storyTitle": "Da Chaffenberch alla città austriaca dell’acciaio",
    "factLabel": "Lo sapevi?",
    "fact": "Kapfenberg ottenne i diritti cittadini il 9 maggio 1924; il castello è documentato già nel 1173.",
    "imageAlt": "Il castello di Oberkapfenberg sopra la città di Kapfenberg in Stiria.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Kapfenberg si sviluppò nella valle della Mürz, all’incrocio delle vie che attraversano l’Alta Stiria. Sopra la città sorge il castello di Oberkapfenberg, le cui origini risalgono alla metà del XII secolo; è documentato nel 1173 come Chaffenberch. Il mercato ai suoi piedi compare nelle fonti del XIII secolo. La posizione lungo un’importante via favorì artigianato e commercio. Il XIX secolo portò una svolta: nel 1854 nacque qui la prima acciaieria a crogiolo dell’Austria e nel 1894 i fratelli Böhler acquistarono lo stabilimento locale. La metallurgia plasmò il lavoro, la crescita e l’identità moderna della città. Kapfenberg ottenne i diritti cittadini il 9 maggio 1924. Oggi centro storico e castello raccontano questa vicenda nel paesaggio montano della valle della Mürz."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Kapfenberg – kasteel Oberkapfenberg en de Oostenrijkse staaltraditie | Europe Explorer",
    "description": "Ontdek Kapfenberg in Stiermarken: kasteel Oberkapfenberg, de historische binnenstad en het industriële erfgoed van het Mürztal.",
    "kicker": "Stad in Stiermarken onder een middeleeuws kasteel",
    "lead": "Kasteel Oberkapfenberg torent boven de stad uit en herinnert aan de middeleeuwse nederzetting waaruit Kapfenberg groeide. De staalindustrie gaf de stad later een tweede, bepalende identiteit.",
    "support": "Verken het kasteel, de historische binnenstad en het industriële erfgoed van Kapfenberg op de kaart van Europe Explorer.",
    "cta": "Ontdek Kapfenberg op de kaart",
    "storyTitle": "Van Chaffenberch tot Oostenrijkse staalstad",
    "factLabel": "Wist je dat?",
    "fact": "Kapfenberg kreeg op 9 mei 1924 stadsrechten; het kasteel wordt al in 1173 vermeld.",
    "imageAlt": "Kasteel Oberkapfenberg boven de stad Kapfenberg in Stiermarken.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "Kapfenberg ontwikkelde zich in het Mürztal, waar routes door Opper-Stiermarken samenkomen. Boven de stad ligt kasteel Oberkapfenberg. De oorsprong gaat terug tot het midden van de twaalfde eeuw; in 1173 wordt het vermeld als Chaffenberch. De markt aan de voet van het kasteel verschijnt in bronnen uit de dertiende eeuw. De ligging aan een belangrijke route stimuleerde ambachten en handel. De negentiende eeuw bracht een ommekeer: in 1854 werd hier de eerste Oostenrijkse smelterij voor kroesstaal opgericht en in 1894 kochten de gebroeders Böhler de staalfabriek. De metaalindustrie bepaalde daarna het werk, de groei en het karakter van de stad. Op 9 mei 1924 kreeg Kapfenberg stadsrechten. Vandaag vertellen de binnenstad en het kasteel dit verhaal in het berglandschap van het Mürztal."
  }
}
function mapUrl(lang) { return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString() }
export async function onRequestGet({ params }) {
 const lang = String(params.lang || '').toLowerCase()
 if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
 const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
 const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
 const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
 const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Kapfenberg</span></nav>'
 const jsonLd = [
  { '@context': 'https://schema.org', '@type': 'City', name: 'Kapfenberg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.544815, longitude: 15.240219 } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
   { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
   { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
   { '@type': 'ListItem', position: 3, name: 'Kapfenberg', item: canonical }
  ] }
 ]
 const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
 const html = `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Kapfenberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back === 'Zurück in die Steiermark' ? 'Zurück zu Europe Explorer' : t.back === 'Back to Styria' ? 'Back to Europe Explorer' : t.back === 'Volver a Estiria' ? 'Volver a Europe Explorer' : t.back === 'Retour en Styrie' ? 'Retour à Europe Explorer' : t.back === 'Torna in Stiria' ? 'Torna a Europe Explorer' : t.back === 'Terug naar Stiermarken' ? 'Terug naar Europe Explorer' : 'Zpět na Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
