import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/kassel'
const CENTER={lat:'51.3159',lon:'9.3936',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Herkules-Kassel%202011.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Herkules-Kassel_2011.jpg","author":"Matthias Froherz","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION={"cs":"Hesensko","de":"Hessen","en":"Hesse","es":"Hesse","fr":"Hesse","it":"Assia","nl":"Hessen"}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Kassel – UNESCO park, Herkules a město bratří Grimmů | Europe Explorer",
    "description": "Objevte Kassel v Hesensku: Bergpark Wilhelmshöhe s Herkulem, odkaz bratří Grimmů a svět současného umění documenta.",
    "kicker": "Město, kde se pohádky potkávají s uměním a velkolepou krajinou",
    "lead": "Kassel spojuje monumentální park Bergpark Wilhelmshöhe s příběhem bratří Grimmů a živou scénou současného umění. Nad městem se tyčí Herkules, zatímco v centru se potkávají muzea, historie a slavná documenta.",
    "support": "Prozkoumejte Herkula, historické centrum i kulturní místa Kasselu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Kassel",
    "storyTitle": "Od středověké Chassally k městu světového umění",
    "story": "První písemné doklady o Kasselu pocházejí z roku 913, kdy král Konrád I. vydal dvě listiny v tehdejší Chassalle. Později se město stalo sídlem hesenských landkrabat a jeho okolí získalo reprezentativní podobu, která vrcholí v Bergparku Wilhelmshöhe. Na jeho svahu vznikala po staletí krajinná kompozice, jejíž monumentální kaskády a osmiboká stavba s Herkulovou sochou vyjadřovaly moc i ambice panovníků. Od roku 2013 je park zapsán na seznamu UNESCO. Kassel je ale také městem bratří Grimmů, kteří zde přibližně třicet let žili a pracovali, a documenty, mezinárodní výstavy současného umění založené Arnoldem Bode v roce 1955. Historické dědictví, zelená krajina a moderní kultura tu tvoří nečekaně soudržný celek.",
    "factLabel": "Věděli jste?",
    "fact": "První písemné doklady o Kasselu pocházejí ze dvou listin datovaných 18. února 913.",
    "imageAlt": "Herkulesova monumentální socha na vrcholu Bergparku Wilhelmshöhe v Kasselu",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kassel – UNESCO-Bergpark, Herkules und die Stadt der Brüder Grimm | Europe Explorer",
    "description": "Entdecken Sie Kassel in Hessen: den Bergpark Wilhelmshöhe mit Herkules, das Erbe der Brüder Grimm und die documenta.",
    "kicker": "Wo Märchen, Kunst und monumentale Landschaft zusammenkommen",
    "lead": "Kassel verbindet den monumentalen Bergpark Wilhelmshöhe mit dem Erbe der Brüder Grimm und einer lebendigen Gegenwartskunstszene. Über der Stadt thront der Herkules; in der Innenstadt treffen Museen, Geschichte und die documenta aufeinander.",
    "support": "Entdecken Sie Herkules, die Innenstadt und Kassels Kulturorte auf der Europe-Explorer-Karte.",
    "cta": "Kassel entdecken",
    "storyTitle": "Von Chassalla zur internationalen Kunststadt",
    "story": "Die ersten schriftlichen Belege für Kassel stammen aus dem Jahr 913: König Konrad I. stellte damals zwei Urkunden im damaligen Chassalla aus. Später wurde die Stadt Residenz der hessischen Landgrafen, deren Repräsentationsanspruch sich eindrucksvoll im Bergpark Wilhelmshöhe zeigt. Über Jahrhunderte entstand am Hang eine Landschaftskomposition mit monumentalen Kaskaden und dem Oktogon, auf dem die Herkulesstatue steht. Seit 2013 gehört der Park zum UNESCO-Welterbe. Kassel ist zugleich eine Stadt der Brüder Grimm, die hier rund drei Jahrzehnte lebten und arbeiteten, und der documenta: Arnold Bode gründete die internationale Ausstellung zeitgenössischer Kunst 1955. Historisches Erbe, weitläufige Grünanlagen und moderne Kultur prägen gemeinsam das heutige Kassel.",
    "factLabel": "Schon gewusst?",
    "fact": "Die ersten schriftlichen Belege für Kassel sind zwei Urkunden vom 18. Februar 913.",
    "imageAlt": "Monumentale Herkulesstatue auf dem Bergpark Wilhelmshöhe in Kassel",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Kassel – UNESCO hillside park, Hercules and the Brothers Grimm | Europe Explorer",
    "description": "Explore Kassel in Hesse: Bergpark Wilhelmshöhe and Hercules, the Brothers Grimm legacy and the contemporary art exhibition documenta.",
    "kicker": "Where fairy tales meet art and monumental landscapes",
    "lead": "Kassel brings together the monumental Bergpark Wilhelmshöhe, the legacy of the Brothers Grimm and a lively contemporary art scene. Hercules crowns the hillside above the city, while museums, history and documenta shape its cultural centre.",
    "support": "Explore Hercules, the historic centre and Kassel’s cultural landmarks on the Europe Explorer map.",
    "cta": "Explore Kassel",
    "storyTitle": "From medieval Chassalla to an international art city",
    "story": "Kassel’s earliest written records date to 913, when King Conrad I issued two documents in the settlement then known as Chassalla. The city later became the residence of the Landgraves of Hesse, whose ambitions are reflected in the grand Bergpark Wilhelmshöhe. Over centuries, the hillside was shaped into a remarkable landscape with monumental cascades and an octagonal structure crowned by the statue of Hercules. The park joined the UNESCO World Heritage List in 2013. Kassel is also closely linked to the Brothers Grimm, who lived and worked here for around three decades, and to documenta, the international contemporary-art exhibition founded by Arnold Bode in 1955. Historic heritage, expansive green spaces and modern culture combine to give Kassel a distinctive character.",
    "factLabel": "Did you know?",
    "fact": "Kassel’s earliest written evidence consists of two documents dated 18 February 913.",
    "imageAlt": "The monumental statue of Hercules atop Bergpark Wilhelmshöhe in Kassel",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kassel – parque UNESCO, Hércules y la ciudad de los hermanos Grimm | Europe Explorer",
    "description": "Descubre Kassel, en Hesse: el Bergpark Wilhelmshöhe y Hércules, el legado de los hermanos Grimm y la exposición documenta.",
    "kicker": "Donde los cuentos, el arte y los paisajes monumentales se encuentran",
    "lead": "Kassel reúne el monumental Bergpark Wilhelmshöhe, el legado de los hermanos Grimm y una animada escena de arte contemporáneo. Hércules corona la colina sobre la ciudad, mientras museos, historia y documenta animan el centro cultural.",
    "support": "Explora Hércules, el centro histórico y los lugares culturales de Kassel en el mapa de Europe Explorer.",
    "cta": "Explorar Kassel",
    "storyTitle": "De la Chassalla medieval a una ciudad internacional del arte",
    "story": "Los primeros documentos escritos sobre Kassel datan de 913, cuando el rey Conrado I firmó dos actas en el asentamiento entonces llamado Chassalla. Más tarde, la ciudad fue residencia de los landgraves de Hesse, cuyo afán de representación se refleja en el grandioso Bergpark Wilhelmshöhe. Durante siglos, la ladera se transformó en un paisaje monumental con cascadas y un edificio octogonal coronado por la estatua de Hércules. El parque fue inscrito en la lista del Patrimonio Mundial de la UNESCO en 2013. Kassel también está ligada a los hermanos Grimm, que vivieron y trabajaron aquí cerca de treinta años, y a documenta, la exposición internacional de arte contemporáneo fundada por Arnold Bode en 1955. Historia, espacios verdes y cultura moderna se combinan para dar a la ciudad una identidad singular.",
    "factLabel": "¿Sabías que…?",
    "fact": "Los primeros testimonios escritos de Kassel son dos documentos fechados el 18 de febrero de 913.",
    "imageAlt": "La monumental estatua de Hércules en lo alto del Bergpark Wilhelmshöhe de Kassel",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kassel – parc UNESCO, Hercule et la ville des frères Grimm | Europe Explorer",
    "description": "Découvrez Kassel en Hesse : le Bergpark Wilhelmshöhe et Hercule, l’héritage des frères Grimm et l’exposition documenta.",
    "kicker": "Quand les contes, l’art et les paysages monumentaux se rencontrent",
    "lead": "Kassel associe le monumental Bergpark Wilhelmshöhe, l’héritage des frères Grimm et une scène artistique contemporaine dynamique. Hercule domine la colline, tandis que musées, histoire et documenta animent le centre culturel.",
    "support": "Explorez Hercule, le centre historique et les lieux culturels de Kassel sur la carte Europe Explorer.",
    "cta": "Découvrir Kassel",
    "storyTitle": "De Chassalla médiévale à une ville internationale de l’art",
    "story": "Les premières traces écrites de Kassel remontent à 913, lorsque le roi Conrad Ier rédigea deux actes dans le lieu alors appelé Chassalla. La ville devint ensuite résidence des landgraves de Hesse, dont les ambitions se lisent dans le grandiose Bergpark Wilhelmshöhe. Au fil des siècles, le versant fut aménagé en un paysage monumental, avec ses cascades et son édifice octogonal couronné par la statue d’Hercule. Le parc est inscrit au patrimoine mondial de l’UNESCO depuis 2013. Kassel est aussi liée aux frères Grimm, qui y vécurent et travaillèrent près de trente ans, ainsi qu’à documenta, l’exposition internationale d’art contemporain fondée par Arnold Bode en 1955. Patrimoine, vastes espaces verts et culture moderne donnent à la ville une identité singulière.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les premières preuves écrites de Kassel sont deux documents datés du 18 février 913.",
    "imageAlt": "La monumentale statue d’Hercule au sommet du Bergpark Wilhelmshöhe à Kassel",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kassel – parco UNESCO, Ercole e la città dei fratelli Grimm | Europe Explorer",
    "description": "Scopri Kassel in Assia: il Bergpark Wilhelmshöhe con Ercole, l’eredità dei fratelli Grimm e la mostra documenta.",
    "kicker": "Dove fiabe, arte e paesaggi monumentali si incontrano",
    "lead": "Kassel unisce il monumentale Bergpark Wilhelmshöhe, l’eredità dei fratelli Grimm e una vivace scena d’arte contemporanea. Ercole domina la collina sopra la città, mentre musei, storia e documenta animano il centro culturale.",
    "support": "Esplora Ercole, il centro storico e i luoghi culturali di Kassel sulla mappa Europe Explorer.",
    "cta": "Esplora Kassel",
    "storyTitle": "Da Chassalla medievale a città internazionale dell’arte",
    "story": "Le prime testimonianze scritte di Kassel risalgono al 913, quando re Corrado I firmò due documenti nell’insediamento allora chiamato Chassalla. In seguito la città divenne residenza dei langravi d’Assia, le cui ambizioni si riflettono nel grandioso Bergpark Wilhelmshöhe. Nel corso dei secoli il pendio fu trasformato in un paesaggio monumentale con cascate e un edificio ottagonale coronato dalla statua di Ercole. Dal 2013 il parco è Patrimonio mondiale UNESCO. Kassel è legata anche ai fratelli Grimm, che vi vissero e lavorarono per circa trent’anni, e a documenta, la mostra internazionale d’arte contemporanea fondata da Arnold Bode nel 1955. Patrimonio storico, ampi spazi verdi e cultura moderna definiscono insieme l’identità della città.",
    "factLabel": "Lo sapevi?",
    "fact": "Le prime testimonianze scritte di Kassel sono due documenti datati 18 febbraio 913.",
    "imageAlt": "La monumentale statua di Ercole sulla cima del Bergpark Wilhelmshöhe a Kassel",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kassel – UNESCO-bergpark, Hercules en de stad van de gebroeders Grimm | Europe Explorer",
    "description": "Ontdek Kassel in Hessen: Bergpark Wilhelmshöhe met Hercules, het erfgoed van de gebroeders Grimm en documenta.",
    "kicker": "Waar sprookjes, kunst en monumentale landschappen samenkomen",
    "lead": "Kassel verenigt het monumentale Bergpark Wilhelmshöhe, het erfgoed van de gebroeders Grimm en een levendige hedendaagse kunstscene. Hercules bekroont de heuvel boven de stad; musea, geschiedenis en documenta geven het culturele centrum kleur.",
    "support": "Ontdek Hercules, de historische binnenstad en culturele plekken van Kassel op de Europe Explorer-kaart.",
    "cta": "Ontdek Kassel",
    "storyTitle": "Van middeleeuws Chassalla tot internationale kunststad",
    "story": "De oudste schriftelijke bewijzen van Kassel dateren uit 913, toen koning Koenraad I twee documenten opstelde in de nederzetting die toen Chassalla heette. Later werd de stad residentie van de landgraven van Hessen; hun representatieve ambities zijn zichtbaar in het indrukwekkende Bergpark Wilhelmshöhe. Door de eeuwen heen ontstond op de helling een monumentaal landschap met watervallen en een achthoekig gebouw, bekroond door het standbeeld van Hercules. Sinds 2013 staat het park op de UNESCO-Werelderfgoedlijst. Kassel is ook verbonden met de gebroeders Grimm, die hier ongeveer dertig jaar woonden en werkten, en met documenta, de internationale tentoonstelling voor hedendaagse kunst die Arnold Bode in 1955 oprichtte. Historisch erfgoed, uitgestrekte groene gebieden en moderne cultuur geven de stad haar bijzondere karakter.",
    "factLabel": "Wist je dat?",
    "fact": "De oudste schriftelijke bewijzen van Kassel zijn twee documenten van 18 februari 913.",
    "imageAlt": "Het monumentale standbeeld van Hercules boven op Bergpark Wilhelmshöhe in Kassel",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'DE',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null
 if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const countryName={cs:'Německo',de:'Deutschland',en:'Germany',es:'Alemania',fr:'Allemagne',it:'Germania',nl:'Duitsland'}[lang]
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Kassel',containedInPlace:{'@type':'AdministrativeArea',name:'Hesse, Germany'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:countryName,item:SITE+'/'+lang+'/places/germany'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/germany/hessen'},{'@type':'ListItem',position:3,name:'Kassel',item:canonical}]}]
 const relatedHtml=await destinationDiscoveryHtml(lang,'de-kassel')
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1500px;margin:auto;padding:0 24px}.topbar{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid #293849}.brand{font:800 22px Manrope,sans-serif;color:#f2b544;text-decoration:none;letter-spacing:-.04em}.nav{display:flex;gap:8px;flex-wrap:wrap}.nav a{color:#b8c5d2;text-decoration:none;padding:7px 9px;font:500 12px 'DM Mono',monospace}.nav a.active{color:#f2b544}.crumb{font:12px 'DM Mono',monospace;color:#93a5b8;margin:26px 0 18px}.crumb a{color:#f2b544;text-decoration:none}.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding:16px 0 36px}.eyebrow{font:12px 'DM Mono',monospace;color:#f2b544;text-transform:uppercase;letter-spacing:.1em}.kicker{font:600 16px Manrope,sans-serif;color:#b8c5d2;margin:14px 0}.hero h1{font:800 clamp(38px,6vw,72px)/1.02 Manrope,sans-serif;letter-spacing:-.055em;margin:10px 0 18px}.lead{font-size:18px;line-height:1.6;color:#d4dde6;max-width:680px}.support{font-size:14px;line-height:1.6;color:#9eafc0;margin:20px 0}.cta{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:14px 22px;border-radius:8px;background:#f2b544;color:#172434;font-weight:700;text-decoration:none}.photo{width:100%;height:auto;display:block;border-radius:12px;border:1px solid #344456}.story{max-width:850px;padding:34px 0 48px;border-top:1px solid #293849}.story h2,.related h2{font:700 28px Manrope,sans-serif;color:#f2b544}.story p{font-size:17px;line-height:1.8;color:#d4dde6}.fact{margin:24px 0;padding:20px 24px;border-left:3px solid #f2b544;background:#17283a}.fact h3{margin:0 0 8px;color:#f2b544;font:600 14px 'DM Mono',monospace}.fact p{margin:0;color:#d4dde6;line-height:1.65}.footer{border-top:1px solid #293849;padding:24px 0;color:#8294a8;font-size:12px}.footer a{color:#f2b544}@media(max-width:800px){.hero{grid-template-columns:1fr;gap:24px;padding-top:0}.hero h1{font-size:42px}.lead{font-size:16px}.photo{order:2}.topbar{align-items:flex-start;gap:12px;flex-direction:column}.shell{padding:0 18px}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER</a><nav class="nav" aria-label="Language">${languageLinks}</nav></header>
<nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/germany">${escapeHtml(countryName)}</a> / <a href="/${lang}/places/germany/hessen">${escapeHtml(REGION[lang])}</a> / Kassel</nav>
<main><section class="hero"><div><div class="eyebrow">${escapeHtml(countryName)} · ${escapeHtml(REGION[lang])}</div><p class="kicker">${escapeHtml(t.kicker)}</p><h1>Kassel</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} ↗</a></div><img class="photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" width="1181" height="799" fetchpriority="high"></section>
<section class="story"><h2>${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><aside class="fact"><h3>${escapeHtml(t.factLabel)}</h3><p>${escapeHtml(t.fact)}</p></aside></section>${relatedHtml}</main>
<footer class="footer">Europe Explorer · <a href="/">${escapeHtml(t.back)}</a> · <a href="${PHOTO.filePage}">Photo: ${escapeHtml(PHOTO.author)}</a> · <a href="${PHOTO.licenseUrl}">${escapeHtml(PHOTO.license)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}})
}
