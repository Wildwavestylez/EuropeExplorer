import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/oehringen'
const DESTINATION_ID='de-oehringen'
const CENTER={lat:'49.199899',lon:'9.502973',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/3/3d/Castle_of_Oehringen_%285%29.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Castle_of_Oehringen_(5).jpg","author":"Tournasol7 (Krzysztof Golik)","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Öhringen – historické sídlo Hohenlohe u římského Limesu | Europe Explorer",
    "description": "Objevte Öhringen: renesanční zámek, pozdně gotickou kolegiátní kostel, barokní Hofgarten a římské dědictví Limesu v Hohenlohe.",
    "kicker": "Bádensko-Württembersko · historické rezidenční město Hohenlohe",
    "lead": "Öhringen propojuje římské dědictví Limesu, knížecí zámek a půvabné historické centrum s barokní zahradou Hofgarten.",
    "support": "Prozkoumejte zámek, kolegiátní kostel sv. Petra a Pavla i historické náměstí na mapě Europe Exploreru.",
    "cta": "Objevit Öhringen na mapě",
    "storyTitle": "Od římské hranice k rezidenci Hohenlohe",
    "story": "Öhringen, největší město Hohenlohekreis, vyrůstalo na místě římského osídlení při hornogermánsko-raetském Limesu, dnes zapsaném na seznamu UNESCO. Jméno Oringowe se objevuje ve stiftovací listině z roku 1037, která připomíná zdejší významné kolegiátní centrum. V srdci města se setkávají renesanční zámek Hohenlohe, dnes radnice, a pozdně gotická Stiftskirche sv. Petra a Pavla s věžemi, kryptou i cenným oltářem. Za zámkem se rozprostírá Hofgarten, barokní zahrada založená od roku 1713, doplněná později anglickým parkem a divadelním souborem. Öhringen tak nabízí kompaktní historické jádro, v němž se stopy římské hranice, knížecí rezidence a živé současné město skládají do jednoho příběhu. Okolní Hohenlohe láká také k výletům podél Limesu a krajinou vinic.",
    "factLabel": "Věděli jste?",
    "fact": "Öhringen je v dochované stiftovací listině poprvé uvedeno jako „Oringowe“ roku 1037.",
    "imageAlt": "Renesanční zámek Öhringen zachycený z historického centra",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Öhringen – Hohenloher Residenzstadt am römischen Limes | Europe Explorer",
    "description": "Entdecke Öhringen mit Renaissance-Schloss, spätgotischer Stiftskirche, barockem Hofgarten und römischem Erbe am Limes.",
    "kicker": "Baden-Württemberg · historische Residenzstadt Hohenlohes",
    "lead": "Öhringen verbindet römisches Limes-Erbe, ein fürstliches Schloss und eine charmante Altstadt mit dem barocken Hofgarten.",
    "support": "Erkunde Schloss, Stiftskirche St. Peter und Paul und den historischen Marktplatz auf der Europe-Explorer-Karte.",
    "cta": "Öhringen auf der Karte entdecken",
    "storyTitle": "Vom römischen Grenzort zur Hohenloher Residenz",
    "story": "Öhringen, die größte Stadt des Hohenlohekreises, entstand an einem Ort römischer Besiedlung am Obergermanisch-Raetischen Limes, der heute zum UNESCO-Welterbe gehört. Der Name „Oringowe“ erscheint in der Stiftungsurkunde von 1037, die das bedeutende örtliche Chorherrenstift erwähnt. Im Herzen der Stadt treffen das Renaissance-Schloss der Hohenlohe, heute Rathaus, und die spätgotische Stiftskirche St. Peter und Paul mit ihren Türmen, der Krypta und einem kostbaren Altar aufeinander. Hinter dem Schloss liegt der Hofgarten, eine ab 1713 angelegte barocke Gartenanlage, die später um einen englischen Landschaftspark und das Hoftheater ergänzt wurde. So verbindet Öhringen auf engem Raum Spuren der römischen Grenze, einer fürstlichen Residenz und einer lebendigen Gegenwart. Die umliegende Hohenloher Landschaft lädt außerdem zu Ausflügen entlang des Limes und durch Weinberge ein.",
    "factLabel": "Schon gewusst?",
    "fact": "In der erhaltenen Stiftungsurkunde von 1037 wird Öhringen erstmals als „Oringowe“ genannt.",
    "imageAlt": "Renaissance-Schloss Öhringen, aufgenommen aus der historischen Innenstadt",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Öhringen – Hohenlohe’s historic residence town by the Roman Limes | Europe Explorer",
    "description": "Discover Öhringen’s Renaissance palace, late Gothic collegiate church, Baroque Hofgarten and Roman heritage along the Limes.",
    "kicker": "Baden-Württemberg · historic Hohenlohe residence town",
    "lead": "Öhringen brings together Roman Limes heritage, a princely palace and a welcoming historic centre framed by the Baroque Hofgarten.",
    "support": "Explore the palace, Collegiate Church of St Peter and St Paul, and historic market square on the Europe Explorer map.",
    "cta": "Discover Öhringen on the map",
    "storyTitle": "From Roman frontier to Hohenlohe residence",
    "story": "Öhringen, the largest town in the Hohenlohe district, grew on a site of Roman settlement along the Upper German–Raetian Limes, now a UNESCO World Heritage property. The name “Oringowe” appears in a foundation charter dated 1037, which records the importance of a local collegiate institution. At the heart of town, the Renaissance palace of the House of Hohenlohe—now the town hall—stands beside the late Gothic Collegiate Church of St Peter and St Paul, with its twin towers, crypt and remarkable altar. Behind the palace lies the Hofgarten, a Baroque garden begun in 1713 and later complemented by an English-style landscape park and a court theatre ensemble. Öhringen brings together Roman frontier history, the legacy of a princely residence and the rhythms of a lively modern town within a compact historic centre. The surrounding Hohenlohe countryside also invites excursions along the Limes and through vineyards.",
    "factLabel": "Did you know?",
    "fact": "Öhringen appears as “Oringowe” in a surviving foundation charter dated 1037.",
    "imageAlt": "Renaissance palace of Öhringen viewed from the historic town centre",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Öhringen – histórica residencia de Hohenlohe junto al Limes romano | Europe Explorer",
    "description": "Descubre el palacio renacentista, la colegiata tardogótica, el Hofgarten barroco y el legado romano de Öhringen.",
    "kicker": "Baden-Wurtemberg · histórica ciudad residencial de Hohenlohe",
    "lead": "Öhringen reúne el legado romano del Limes, un palacio principesco y un encantador casco histórico junto al jardín barroco Hofgarten.",
    "support": "Explora el palacio, la colegiata de San Pedro y San Pablo y la plaza histórica en el mapa de Europe Explorer.",
    "cta": "Explorar Öhringen en el mapa",
    "storyTitle": "De frontera romana a residencia de Hohenlohe",
    "story": "Öhringen, la ciudad más grande del distrito de Hohenlohe, se desarrolló sobre un asentamiento romano junto al Limes germánico-rético superior, hoy inscrito como Patrimonio Mundial de la UNESCO. El nombre «Oringowe» aparece en el documento fundacional de 1037, que menciona la importancia de su colegiata. En el corazón urbano se encuentran el palacio renacentista de la casa de Hohenlohe, hoy sede del ayuntamiento, y la iglesia colegiata tardogótica de San Pedro y San Pablo, con sus torres, cripta y valioso altar. Tras el palacio se extiende el Hofgarten, jardín barroco iniciado en 1713 y ampliado más tarde con un parque paisajístico inglés y el conjunto del teatro de corte. Öhringen reúne en un centro histórico compacto las huellas de la frontera romana, el legado de una residencia principesca y la vida de una ciudad actual. El paisaje de Hohenlohe invita también a recorrer el Limes y sus viñedos.",
    "factLabel": "¿Sabías que…?",
    "fact": "Öhringen aparece por primera vez como «Oringowe» en un documento fundacional conservado de 1037.",
    "imageAlt": "Palacio renacentista de Öhringen visto desde el centro histórico",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Öhringen – ancienne résidence de Hohenlohe près du limes romain | Europe Explorer",
    "description": "Découvrez le château Renaissance, la collégiale gothique tardive, le Hofgarten baroque et l’héritage romain d’Öhringen.",
    "kicker": "Bade-Wurtemberg · ville historique de résidence du Hohenlohe",
    "lead": "Öhringen associe l’héritage romain du limes, un château princier et un centre historique plein de charme autour du Hofgarten baroque.",
    "support": "Explorez le château, la collégiale Saint-Pierre-et-Saint-Paul et la place historique sur la carte Europe Explorer.",
    "cta": "Découvrir Öhringen sur la carte",
    "storyTitle": "De la frontière romaine à la résidence de Hohenlohe",
    "story": "Öhringen, la plus grande ville du district de Hohenlohe, s’est développée sur un site romain lié au limes de Germanie supérieure et de Rhétie, aujourd’hui inscrit au patrimoine mondial de l’UNESCO. Le nom « Oringowe » figure dans l’acte de fondation de 1037, qui témoigne de l’importance de son chapitre collégial. Au cœur de la ville se côtoient le château Renaissance des Hohenlohe, devenu hôtel de ville, et la collégiale gothique tardive Saint-Pierre-et-Saint-Paul, avec ses tours, sa crypte et son précieux retable. Derrière le château s’étend le Hofgarten, jardin baroque créé à partir de 1713, ensuite complété par un parc paysager à l’anglaise et un ensemble de théâtre de cour. Öhringen réunit dans un centre historique resserré les traces de la frontière romaine, l’héritage d’une résidence princière et la vie d’une ville contemporaine. Les paysages du Hohenlohe invitent aussi à parcourir le limes et les vignobles.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Öhringen apparaît sous le nom « Oringowe » dans un acte de fondation conservé datant de 1037.",
    "imageAlt": "Château Renaissance d’Öhringen vu depuis le centre historique",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Öhringen – storica residenza degli Hohenlohe presso il Limes romano | Europe Explorer",
    "description": "Scopri il castello rinascimentale, la collegiata tardogotica, l’Hofgarten barocco e le tracce romane di Öhringen.",
    "kicker": "Baden-Württemberg · storica città residenziale di Hohenlohe",
    "lead": "Öhringen intreccia l’eredità romana del Limes, un castello principesco e un centro storico suggestivo con il giardino barocco Hofgarten.",
    "support": "Esplora il castello, la collegiata dei Santi Pietro e Paolo e la piazza storica sulla mappa Europe Explorer.",
    "cta": "Scopri Öhringen sulla mappa",
    "storyTitle": "Da frontiera romana a residenza degli Hohenlohe",
    "story": "Öhringen, la città più grande del distretto di Hohenlohe, si sviluppò su un insediamento romano lungo il Limes germanico-retico superiore, oggi patrimonio mondiale UNESCO. Il nome «Oringowe» compare nell’atto di fondazione del 1037, che documenta l’importanza del locale capitolo collegiale. Nel cuore della città si fronteggiano il castello rinascimentale degli Hohenlohe, oggi municipio, e la collegiata tardogotica dei Santi Pietro e Paolo, con le sue torri, la cripta e un prezioso altare. Dietro il castello si apre l’Hofgarten, giardino barocco avviato dal 1713 e successivamente arricchito da un parco paesaggistico all’inglese e dal complesso del teatro di corte. In un centro storico raccolto, Öhringen intreccia le tracce della frontiera romana, l’eredità di una residenza principesca e la vita di una città contemporanea. Il paesaggio dell’Hohenlohe invita inoltre a esplorare il Limes e i vigneti.",
    "factLabel": "Lo sapevi?",
    "fact": "Öhringen è attestata per la prima volta come «Oringowe» in un documento fondativo conservato del 1037.",
    "imageAlt": "Castello rinascimentale di Öhringen visto dal centro storico",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Öhringen – historische residentiestad van Hohenlohe aan de Romeinse Limes | Europe Explorer",
    "description": "Ontdek het renaissancepaleis, de laatgotische kapittelkerk, de barokke Hofgarten en het Romeinse erfgoed van Öhringen.",
    "kicker": "Baden-Württemberg · historische residentiestad van Hohenlohe",
    "lead": "Öhringen verenigt Romeins Limes-erfgoed, een vorstelijk paleis en een sfeervol historisch centrum met de barokke Hofgarten.",
    "support": "Verken het paleis, de Stiftskirche van Sint-Petrus en Paulus en het historische marktplein op de Europe Explorer-kaart.",
    "cta": "Öhringen ontdekken op de kaart",
    "storyTitle": "Van Romeinse grensplaats tot Hohenlohe-residentie",
    "story": "Öhringen, de grootste stad van het district Hohenlohe, ontstond op een Romeinse nederzettingsplek langs de Opper-Germaans-Raetische Limes, tegenwoordig UNESCO-werelderfgoed. De naam ‘Oringowe’ staat in de stichtingsakte uit 1037, die het belang van het plaatselijke kapittel vermeldt. In het hart van de stad staan het renaissancepaleis van de Hohenlohe, nu het stadhuis, en de laatgotische Stiftskirche van Sint-Petrus en Paulus naast elkaar, met haar torens, crypte en waardevolle altaar. Achter het paleis ligt de Hofgarten, een barokke tuin die vanaf 1713 werd aangelegd en later werd uitgebreid met een Engels landschapspark en het hof theaterensemble. Öhringen brengt in een compact historisch centrum de sporen van de Romeinse grens, het erfgoed van een vorstelijke residentie en het leven van een moderne stad samen. Het omliggende Hohenlohe-landschap nodigt bovendien uit tot uitstapjes langs de Limes en door wijngaarden.",
    "factLabel": "Wist je dat?",
    "fact": "Öhringen wordt als ‘Oringowe’ voor het eerst genoemd in een bewaard gebleven stichtingsakte uit 1037.",
    "imageAlt": "Renaissancepaleis van Öhringen gezien vanuit het historische centrum",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Öhringen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Öhringen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Öhringen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Öhringen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5237" height="3741" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
