import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/trossingen'
const DESTINATION_ID='de-trossingen'
const CENTER={lat:'48.0742',lon:'8.6373',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/HOHNER_in_Trossingen.JPG?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:HOHNER_in_Trossingen.JPG","author":"Gabriel Rinaldi","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Trossingen – hudební město, Hohner a muzeum harmonik | Europe Explorer",
    "description": "Objevte Trossingen, hudební město na Baaru s tradicí Hohner, Německým muzeem harmonik, hudební vysokou školou a železničními zajímavostmi.",
    "kicker": "Bádensko-Württembersko · hudební město na Baaru",
    "lead": "Trossingen je město, kde se průmyslová historie proměnila v hudební identitu. Odkaz firmy Hohner, muzeum harmonik a státní hudební vysoká škola tvoří jedinečný kulturní příběh na náhorní plošině Baar.",
    "support": "Prozkoumejte historické Hohnerovo areálové centrum, kulturní místa i okolní krajinu na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Trossingen na mapě",
    "storyTitle": "Město, kde se hudba stala součástí identity",
    "story": "Trossingen leží na náhorní plošině Baar mezi Černým lesem a Švábskou Albou a jeho jméno je neoddělitelně spojeno s hudbou. Roku 1857 zde Matthias Hohner založil podnik na výrobu harmonik; z malé dílny vyrostla značka, jejíž nástroje se rozšířily po celém světě. V historickém Hohnerově areálu dnes sídlí Německé muzeum harmonik, které představuje více než 25 000 nástrojů, katalogů a dokumentů a vypráví příběh řemesla, průmyslu i hudební kultury. Trossingen však není jen muzeem minulosti: sídlí zde státní hudební vysoká škola a další instituce zaměřené na vzdělávání, koncerty a mladé hudebníky. Kulturní život využívá i bývalé průmyslové budovy, například Kesselhaus. Město nabízí také železniční muzeum, historické Trossinger Bähnle a Auberlehaus s paleontologickými exponáty. Trossingen propojuje tvůrčí tradici, živou kulturu a klidnou krajinu Baaru.",
    "factLabel": "Věděli jste?",
    "fact": "Německé muzeum harmonik v Trossingenu uchovává více než 25 000 nástrojů, katalogů a dalších dokumentů.",
    "imageAlt": "Historický areál firmy Hohner, spojený s hudební tradicí Trossingenu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Trossingen – Musikstadt, Hohner und Deutsches Harmonikamuseum | Europe Explorer",
    "description": "Entdecke Trossingen auf der Baar: Hohner-Tradition, Deutsches Harmonikamuseum, Musikhochschule und Eisenbahngeschichte.",
    "kicker": "Baden-Württemberg · Musikstadt auf der Baar",
    "lead": "Trossingen ist eine Stadt, in der Industriegeschichte zur musikalischen Identität wurde. Das Erbe von Hohner, das Harmonikamuseum und die staatliche Musikhochschule prägen ihren besonderen Kulturcharakter auf der Baar.",
    "support": "Entdecke das historische Hohner-Areal, kulturelle Orte und die Landschaft der Baar auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Trossingen auf der Karte entdecken",
    "storyTitle": "Eine Stadt, in der Musik zur Identität wurde",
    "story": "Trossingen liegt auf der Baar zwischen Schwarzwald und Schwäbischer Alb und ist eng mit der Musik verbunden. 1857 gründete Matthias Hohner hier eine Werkstatt zur Herstellung von Harmonikas. Aus dem kleinen Betrieb entwickelte sich eine Marke, deren Instrumente weltweit Verbreitung fanden. Auf dem historischen Hohner-Areal erzählt heute das Deutsche Harmonikamuseum diese Geschichte: Mehr als 25.000 Instrumente, Kataloge und Dokumente zeigen Handwerk, Industrie und Musikkultur über Generationen hinweg. Trossingen ist jedoch kein Ort, der nur von seiner Vergangenheit lebt. Die staatliche Musikhochschule und weitere Einrichtungen für musikalische Bildung, Nachwuchsförderung und Veranstaltungen machen die Stadt zu einem aktiven Kulturstandort. Auch ehemalige Industriebauten wie das Kesselhaus dienen heute Konzerten und Bühnenprogrammen. Dazu kommen das Eisenbahnmuseum, das historische Trossinger Bähnle und das Auberlehaus mit paläontologischen Funden. So verbindet Trossingen musikalisches Erbe, lebendige Kultur und die ruhige Landschaft der Baar zu einem eigenständigen Stadtbild.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Deutsche Harmonikamuseum in Trossingen bewahrt mehr als 25.000 Instrumente, Kataloge und weitere Dokumente.",
    "imageAlt": "Historisches Hohner-Areal als Zeugnis der musikalischen Tradition Trossingens",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Trossingen – music town, Hohner heritage and harmonica museum | Europe Explorer",
    "description": "Explore Trossingen on the Baar plateau: Hohner’s musical legacy, the German Harmonica Museum, music university and railway heritage.",
    "kicker": "Baden-Württemberg · music town on the Baar",
    "lead": "Trossingen is a town where industrial history became a musical identity. Hohner’s legacy, the German Harmonica Museum and the state music university shape a distinctive cultural story on the Baar plateau.",
    "support": "Explore the historic Hohner site, cultural landmarks and surrounding Baar landscape on the Europe Explorer interactive map.",
    "cta": "Discover Trossingen on the map",
    "storyTitle": "A town where music became part of its identity",
    "story": "Trossingen lies on the Baar plateau between the Black Forest and the Swabian Jura, and its story is inseparable from music. In 1857 Matthias Hohner established a harmonica workshop here; the small business grew into a company whose instruments reached audiences around the world. Today the historic Hohner site houses the German Harmonica Museum, with more than 25,000 instruments, catalogues and documents telling the story of craftsmanship, manufacturing and musical culture across generations. Trossingen is not simply a museum town, however. Its state music university and other institutions for education, performance and young musicians keep music firmly in the present. Former industrial buildings, including the Kesselhaus, have found new life as venues for concerts and cultural events. Visitors can also discover the railway museum, the historic Trossinger Bähnle and Auberlehaus, known for its palaeontological exhibits. Trossingen brings together a remarkable musical heritage, an active cultural scene and the open, peaceful landscapes of the Baar plateau.",
    "factLabel": "Did you know?",
    "fact": "The German Harmonica Museum in Trossingen holds more than 25,000 instruments, catalogues and related documents.",
    "imageAlt": "Historic Hohner site reflecting Trossingen’s musical and industrial heritage",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Trossingen – ciudad musical, Hohner y Museo de la Armónica | Europe Explorer",
    "description": "Descubre Trossingen, en la meseta de Baar: tradición Hohner, Museo Alemán de la Armónica, universidad de música y patrimonio ferroviario.",
    "kicker": "Baden-Wurtemberg · ciudad musical en la meseta de Baar",
    "lead": "Trossingen es una ciudad donde la historia industrial se convirtió en identidad musical. El legado de Hohner, el Museo Alemán de la Armónica y la universidad estatal de música definen su singular carácter cultural.",
    "support": "Explora el histórico recinto Hohner, los espacios culturales y el paisaje de Baar en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Trossingen en el mapa",
    "storyTitle": "Una ciudad donde la música forma parte de su identidad",
    "story": "Trossingen se encuentra en la meseta de Baar, entre la Selva Negra y la Jura de Suabia, y su historia está estrechamente ligada a la música. En 1857 Matthias Hohner fundó aquí un taller de armónicas; aquel pequeño negocio se convirtió en una empresa cuyos instrumentos llegaron a todo el mundo. Hoy, el histórico recinto Hohner alberga el Museo Alemán de la Armónica, con más de 25.000 instrumentos, catálogos y documentos que narran la artesanía, la industria y la cultura musical de varias generaciones. Sin embargo, Trossingen no vive únicamente de su pasado. La universidad estatal de música y otras instituciones de formación, conciertos y apoyo a jóvenes músicos mantienen viva la actividad cultural. Antiguos edificios industriales, como el Kesselhaus, se utilizan ahora para eventos y actuaciones. También se pueden visitar el museo ferroviario, el histórico Trossinger Bähnle y el Auberlehaus, conocido por sus piezas paleontológicas. Trossingen reúne un patrimonio musical singular, una cultura activa y los paisajes tranquilos de la meseta de Baar.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo Alemán de la Armónica de Trossingen conserva más de 25.000 instrumentos, catálogos y documentos relacionados.",
    "imageAlt": "Histórico recinto Hohner, símbolo de la tradición musical e industrial de Trossingen",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Trossingen – ville musicale, héritage Hohner et musée de l’harmonica | Europe Explorer",
    "description": "Découvrez Trossingen sur le plateau de Baar : tradition Hohner, musée allemand de l’harmonica, université de musique et patrimoine ferroviaire.",
    "kicker": "Bade-Wurtemberg · ville musicale sur le plateau de Baar",
    "lead": "Trossingen est une ville où l’histoire industrielle est devenue une identité musicale. L’héritage Hohner, le musée allemand de l’harmonica et l’université publique de musique façonnent son caractère culturel unique.",
    "support": "Explorez l’ancien site Hohner, les lieux culturels et les paysages du Baar sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Trossingen sur la carte",
    "storyTitle": "Une ville où la musique est devenue une identité",
    "story": "Trossingen se situe sur le plateau de Baar, entre la Forêt-Noire et le Jura souabe, et son histoire est indissociable de la musique. En 1857, Matthias Hohner y fonda un atelier d’harmonicas ; cette petite entreprise devint une marque dont les instruments se diffusèrent dans le monde entier. Aujourd’hui, l’ancien site Hohner abrite le musée allemand de l’harmonica, qui rassemble plus de 25 000 instruments, catalogues et documents retraçant l’artisanat, l’industrie et la culture musicale au fil des générations. Trossingen ne se contente pourtant pas de conserver le passé. Son université publique de musique et d’autres institutions consacrées à la formation, aux concerts et aux jeunes artistes entretiennent une vie culturelle dynamique. D’anciens bâtiments industriels, comme le Kesselhaus, accueillent désormais spectacles et événements. On peut aussi découvrir le musée ferroviaire, le train historique Trossinger Bähnle et l’Auberlehaus, réputé pour ses collections paléontologiques. Trossingen associe un patrimoine musical rare, une culture vivante et les paysages paisibles du plateau de Baar.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le musée allemand de l’harmonica à Trossingen conserve plus de 25 000 instruments, catalogues et documents associés.",
    "imageAlt": "Ancien site Hohner, témoin de l’héritage musical et industriel de Trossingen",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Trossingen – città della musica, Hohner e Museo dell’armonica | Europe Explorer",
    "description": "Scopri Trossingen sull’altopiano della Baar: tradizione Hohner, Museo tedesco dell’armonica, università musicale e storia ferroviaria.",
    "kicker": "Baden-Württemberg · città della musica sulla Baar",
    "lead": "Trossingen è una città in cui la storia industriale è diventata identità musicale. L’eredità Hohner, il Museo tedesco dell’armonica e l’università statale di musica ne definiscono il carattere culturale.",
    "support": "Esplora lo storico complesso Hohner, i luoghi culturali e il paesaggio della Baar sulla mappa interattiva Europe Explorer.",
    "cta": "Scopri Trossingen sulla mappa",
    "storyTitle": "Una città in cui la musica è diventata identità",
    "story": "Trossingen sorge sull’altopiano della Baar, tra la Foresta Nera e il Giura Svevo, e la sua storia è legata indissolubilmente alla musica. Nel 1857 Matthias Hohner fondò qui un laboratorio di armoniche; da quella piccola attività nacque un’azienda i cui strumenti si diffusero in tutto il mondo. Oggi lo storico complesso Hohner ospita il Museo tedesco dell’armonica, con oltre 25.000 strumenti, cataloghi e documenti che raccontano artigianato, industria e cultura musicale attraverso le generazioni. Trossingen, però, non vive soltanto di memoria. L’università statale di musica e altre istituzioni dedicate alla formazione, ai concerti e ai giovani talenti mantengono viva la scena culturale. Ex edifici industriali, come il Kesselhaus, sono diventati spazi per spettacoli ed eventi. Si possono inoltre visitare il museo ferroviario, il treno storico Trossinger Bähnle e l’Auberlehaus, noto per le sue collezioni paleontologiche. Trossingen unisce un patrimonio musicale speciale, una cultura attiva e i paesaggi tranquilli dell’altopiano della Baar.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo tedesco dell’armonica di Trossingen conserva oltre 25.000 strumenti, cataloghi e documenti dedicati.",
    "imageAlt": "Storico complesso Hohner, testimonianza della tradizione musicale e industriale di Trossingen",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Trossingen – muziekstad, Hohner-erfgoed en harmon museum | Europe Explorer",
    "description": "Ontdek Trossingen op de Baar: Hohner-traditie, het Duitse Harmonicamuseum, muziekacademie en spoorwegerfgoed.",
    "kicker": "Baden-Württemberg · muziekstad op de Baar",
    "lead": "Trossingen is een stad waar industriële geschiedenis uitgroeide tot een muzikale identiteit. Het erfgoed van Hohner, het Duitse Harmonicamuseum en de staatsmuziekhogeschool bepalen haar bijzondere culturele karakter.",
    "support": "Verken het historische Hohner-terrein, culturele locaties en het landschap van de Baar op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Trossingen op de kaart",
    "storyTitle": "Een stad waar muziek deel werd van de identiteit",
    "story": "Trossingen ligt op het plateau van de Baar, tussen het Zwarte Woud en de Schwäbische Alb, en zijn geschiedenis is nauw verbonden met muziek. In 1857 richtte Matthias Hohner hier een werkplaats voor mondharmonica’s op. Het kleine bedrijf groeide uit tot een merk waarvan de instrumenten wereldwijd bekend werden. Tegenwoordig huisvest het historische Hohner-terrein het Duitse Harmonicamuseum, met meer dan 25.000 instrumenten, catalogi en documenten over vakmanschap, industrie en muziekcultuur door de generaties heen. Trossingen leeft echter niet alleen van het verleden. De staatsmuziekhogeschool en andere instellingen voor opleiding, concerten en jong talent houden de culturele scene levendig. Voormalige industriële gebouwen, zoals het Kesselhaus, bieden nu ruimte aan optredens en evenementen. Ook het spoorwegmuseum, het historische Trossinger Bähnle en het Auberlehaus met paleontologische collecties zijn een bezoek waard. Trossingen verenigt een bijzonder muzikaal erfgoed, actieve cultuur en de rustige landschappen van het Baarplateau.",
    "factLabel": "Wist je dat?",
    "fact": "Het Duitse Harmonicamuseum in Trossingen bewaart meer dan 25.000 instrumenten, catalogi en verwante documenten.",
    "imageAlt": "Historisch Hohner-terrein als getuige van Trossingens muzikale en industriële erfgoed",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Trossingen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Trossingen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Trossingen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Trossingen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3156" height="4765" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
