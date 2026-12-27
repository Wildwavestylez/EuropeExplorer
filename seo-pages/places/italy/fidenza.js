import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/fidenza',ID='it-fidenza',CENTER={lat:'44.8665',lon:'10.0575',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Duomo%20%28Fidenza%29%20-%20facciata%201%202022-07-18.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Duomo_(Fidenza)_-_facciata_1_2022-07-18.jpg","author":"Parma1983","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1280,"height":950}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "title": "Fidenza – románský dóm sv. Donnina na Via Francigena | Europe Explorer",
    "description": "Poznejte Fidenzu: románský dóm sv. Donnina, Antelamiho reliéfy, středověkou věž a historické centrum na Via Francigena.",
    "kicker": "FIDENZA · EMILIA-ROMAGNA",
    "lead": "Fidenza spojuje románské umění, poutnickou historii Via Francigena a živé historické centrum mezi Parmou a Piacenzou.",
    "support": "Na mapě najděte dóm sv. Donnina, Piazza Duomo, středověkou věž a historické náměstí Garibaldi.",
    "cta": "Prozkoumat Fidenzu na mapě",
    "storyTitle": "Dóm sv. Donnina: kamenný příběh poutníků na Via Francigena",
    "story": "Dominantou Fidenzy je románská katedrála sv. Donnina, budovaná od 12. století na místě spojeném s tradicí světcova mučednictví. Její fasáda je mimořádným souborem soch, reliéfů a vyprávěcích výjevů, které se pojí s Benedettem Antelamim a jeho dílnou. Dóm patří k významným zastávkám poutnické Via Francigena, historické cesty vedoucí do Říma. V okolí Piazza Duomo lze objevit pozůstatky římského mostu přes Stirone, středověkou věž někdejší brány San Donnino a nedalekou radnici s neogotickou fasádou. Město, dříve známé jako Borgo San Donnino, se vrátilo k názvu Fidenza roku 1927.",
    "factLabel": "Věděli jste?",
    "fact": "Fidenza se až do roku 1927 jmenovala Borgo San Donnino; její katedrála je jednou z důležitých zastávek Via Francigena.",
    "imageAlt": "Románská katedrála svatého Donnina ve Fidenze s bohatě zdobenou fasádou",
    "back": "Zpět do Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "title": "Fidenza – romanische Kathedrale San Donnino an der Via Francigena | Europe Explorer",
    "description": "Entdecken Sie Fidenza mit der romanischen Kathedrale San Donnino, Antelamis Reliefs, dem mittelalterlichen Turm und der Via Francigena.",
    "kicker": "FIDENZA · EMILIA-ROMAGNA",
    "lead": "Fidenza verbindet romanische Kunst, Pilgergeschichte der Via Francigena und eine lebendige Altstadt zwischen Parma und Piacenza.",
    "support": "Entdecken Sie auf der Karte den Dom San Donnino, die Piazza Duomo, den mittelalterlichen Turm und die Piazza Garibaldi.",
    "cta": "Fidenza auf der Karte entdecken",
    "storyTitle": "Dom San Donnino: steinerne Pilgergeschichten an der Via Francigena",
    "story": "Fidenzas Wahrzeichen ist die romanische Kathedrale San Donnino, die seit dem 12. Jahrhundert an einem Ort errichtet wurde, der mit der Überlieferung des Märtyrers verbunden ist. Ihre Fassade bildet ein außergewöhnliches Ensemble aus Skulpturen, Reliefs und erzählenden Szenen, die Benedetto Antelami und seiner Werkstatt zugeschrieben werden. Der Dom ist eine bedeutende Station der Via Francigena, des historischen Pilgerwegs nach Rom. Rund um die Piazza Duomo finden sich Reste der römischen Brücke über den Stirone, der mittelalterliche Turm des einstigen Tores San Donnino und das Rathaus mit seiner neugotischen Fassade. Die Stadt hieß früher Borgo San Donnino und nahm 1927 wieder den Namen Fidenza an.",
    "factLabel": "Schon gewusst?",
    "fact": "Bis 1927 hieß Fidenza Borgo San Donnino; ihre Kathedrale ist ein wichtiger Halt an der Via Francigena.",
    "imageAlt": "Romanische Kathedrale San Donnino in Fidenza mit reich skulptierter Fassade",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "title": "Fidenza – Romanesque Cathedral of San Donnino on the Via Francigena | Europe Explorer",
    "description": "Discover Fidenza’s Romanesque Cathedral of San Donnino, Antelami’s reliefs, medieval tower and historic centre on the Via Francigena.",
    "kicker": "FIDENZA · EMILIA-ROMAGNA",
    "lead": "Fidenza brings together Romanesque art, the pilgrim heritage of the Via Francigena and a lively historic centre between Parma and Piacenza.",
    "support": "Find the Cathedral of San Donnino, Piazza Duomo, the medieval tower and Piazza Garibaldi on the map.",
    "cta": "Explore Fidenza on the map",
    "storyTitle": "Cathedral of San Donnino: stone-carved stories of pilgrims on the Via Francigena",
    "story": "Fidenza’s landmark is the Romanesque Cathedral of San Donnino, built from the 12th century at a site linked with the tradition of the saint’s martyrdom. Its façade is an extraordinary ensemble of sculpture, reliefs and narrative scenes associated with Benedetto Antelami and his workshop. The cathedral remains an important stop on the Via Francigena, the historic pilgrimage route leading to Rome. Around Piazza Duomo, visitors can find remains of the Roman bridge over the Stirone, the medieval tower of the former San Donnino gate and the town hall with its Neo-Gothic façade. Formerly known as Borgo San Donnino, the town returned to the name Fidenza in 1927.",
    "factLabel": "Did you know?",
    "fact": "Fidenza was known as Borgo San Donnino until 1927, and its cathedral is a major stop on the Via Francigena.",
    "imageAlt": "Romanesque Cathedral of San Donnino in Fidenza with its richly sculpted façade",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "title": "Fidenza – catedral románica de San Donnino en la Via Francigena | Europe Explorer",
    "description": "Descubre Fidenza: catedral románica de San Donnino, relieves de Antelami, torre medieval y centro histórico en la Via Francigena.",
    "kicker": "FIDENZA · EMILIA-ROMAGNA",
    "lead": "Fidenza reúne arte románico, historia de peregrinación de la Via Francigena y un animado centro histórico entre Parma y Piacenza.",
    "support": "Localiza en el mapa la catedral de San Donnino, Piazza Duomo, la torre medieval y Piazza Garibaldi.",
    "cta": "Explorar Fidenza en el mapa",
    "storyTitle": "Catedral de San Donnino: relatos de peregrinos tallados en piedra",
    "story": "El símbolo de Fidenza es la catedral románica de San Donnino, construida desde el siglo XII en un lugar vinculado a la tradición del martirio del santo. Su fachada reúne un extraordinario conjunto de esculturas, relieves y escenas narrativas asociadas a Benedetto Antelami y su taller. La catedral sigue siendo una etapa importante de la Via Francigena, la histórica ruta de peregrinación hacia Roma. Alrededor de Piazza Duomo se encuentran restos del puente romano sobre el Stirone, la torre medieval de la antigua puerta de San Donnino y el ayuntamiento con su fachada neogótica. La ciudad, llamada antiguamente Borgo San Donnino, recuperó el nombre Fidenza en 1927.",
    "factLabel": "¿Sabías que…?",
    "fact": "Fidenza se llamó Borgo San Donnino hasta 1927 y su catedral es una parada importante de la Via Francigena.",
    "imageAlt": "Catedral románica de San Donnino en Fidenza con su fachada ricamente esculpida",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Fidenza – cathédrale romane San Donnino sur la Via Francigena | Europe Explorer",
    "description": "Découvrez Fidenza : cathédrale romane San Donnino, reliefs d’Antelami, tour médiévale et centre historique sur la Via Francigena.",
    "kicker": "FIDENZA · ÉMILIE-ROMAGNE",
    "lead": "Fidenza réunit art roman, histoire des pèlerins de la Via Francigena et centre historique animé entre Parme et Plaisance.",
    "support": "Repérez sur la carte la cathédrale San Donnino, la Piazza Duomo, la tour médiévale et la Piazza Garibaldi.",
    "cta": "Explorer Fidenza sur la carte",
    "storyTitle": "Cathédrale San Donnino : les récits des pèlerins gravés dans la pierre",
    "story": "Le monument emblématique de Fidenza est la cathédrale romane San Donnino, construite à partir du XIIe siècle sur un site associé à la tradition du martyre du saint. Sa façade forme un ensemble exceptionnel de sculptures, de reliefs et de scènes narratives liés à Benedetto Antelami et à son atelier. La cathédrale reste une étape importante de la Via Francigena, l’ancienne route de pèlerinage vers Rome. Autour de la Piazza Duomo, on découvre les vestiges du pont romain sur le Stirone, la tour médiévale de l’ancienne porte San Donnino et l’hôtel de ville à façade néogothique. Autrefois appelée Borgo San Donnino, la ville a repris le nom de Fidenza en 1927.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fidenza s’appelait Borgo San Donnino jusqu’en 1927 ; sa cathédrale est une étape majeure de la Via Francigena.",
    "imageAlt": "Cathédrale romane San Donnino à Fidenza et sa façade richement sculptée",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Fidenza – Duomo romanico di San Donnino sulla Via Francigena | Europe Explorer",
    "description": "Scopri Fidenza: Duomo romanico di San Donnino, rilievi dell’Antelami, torre medievale e centro storico sulla Via Francigena.",
    "kicker": "FIDENZA · EMILIA-ROMAGNA",
    "lead": "Fidenza unisce arte romanica, storia dei pellegrini della Via Francigena e un vivace centro storico tra Parma e Piacenza.",
    "support": "Sulla mappa trova il Duomo di San Donnino, Piazza Duomo, la torre medievale e Piazza Garibaldi.",
    "cta": "Esplora Fidenza sulla mappa",
    "storyTitle": "Duomo di San Donnino: storie di pellegrini scolpite nella pietra",
    "story": "Il simbolo di Fidenza è il Duomo romanico di San Donnino, costruito a partire dal XII secolo in un luogo legato alla tradizione del martirio del santo. La facciata è uno straordinario insieme di sculture, rilievi e scene narrative associati a Benedetto Antelami e alla sua bottega. La cattedrale è ancora oggi una tappa importante della Via Francigena, l’antico itinerario di pellegrinaggio verso Roma. Intorno a Piazza Duomo si possono vedere i resti del ponte romano sullo Stirone, la torre medievale dell’antica porta di San Donnino e il municipio con la facciata neogotica. La città, un tempo chiamata Borgo San Donnino, riprese il nome Fidenza nel 1927.",
    "factLabel": "Lo sapevi?",
    "fact": "Fidenza si chiamò Borgo San Donnino fino al 1927 e il suo Duomo è una tappa importante della Via Francigena.",
    "imageAlt": "Duomo romanico di San Donnino a Fidenza con la facciata riccamente scolpita",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Fidenza – romaanse kathedraal San Donnino aan de Via Francigena | Europe Explorer",
    "description": "Ontdek Fidenza met de romaanse kathedraal San Donnino, reliëfs van Antelami, middeleeuwse toren en historische binnenstad aan de Via Francigena.",
    "kicker": "FIDENZA · EMILIA-ROMAGNA",
    "lead": "Fidenza combineert romaanse kunst, pelgrimsgeschiedenis van de Via Francigena en een levendige historische binnenstad tussen Parma en Piacenza.",
    "support": "Vind de kathedraal San Donnino, Piazza Duomo, de middeleeuwse toren en Piazza Garibaldi op de kaart.",
    "cta": "Ontdek Fidenza op de kaart",
    "storyTitle": "Kathedraal San Donnino: pelgrimsverhalen in steen",
    "story": "Het herkenningspunt van Fidenza is de romaanse kathedraal San Donnino, vanaf de 12e eeuw gebouwd op een plek die verbonden is met de overlevering van de marteldood van de heilige. De gevel vormt een uitzonderlijk geheel van beeldhouwwerk, reliëfs en verhalende scènes die worden toegeschreven aan Benedetto Antelami en zijn werkplaats. De kathedraal is nog altijd een belangrijke halte op de Via Francigena, de historische pelgrimsroute naar Rome. Rond Piazza Duomo liggen resten van de Romeinse brug over de Stirone, de middeleeuwse toren van de voormalige San Donnino-poort en het stadhuis met zijn neogotische gevel. De stad heette vroeger Borgo San Donnino en kreeg in 1927 de naam Fidenza terug.",
    "factLabel": "Wist je dat?",
    "fact": "Fidenza heette tot 1927 Borgo San Donnino; de kathedraal is een belangrijke halte op de Via Francigena.",
    "imageAlt": "Romaanse kathedraal San Donnino in Fidenza met rijk gebeeldhouwde gevel",
    "back": "Terug naar Europe Explorer"
  }
}
const SUPPORTED=Object.keys(T)
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],cityName=({cs:'Fidenza',de:'Fidenza',en:'Fidenza',es:'Fidenza',fr:'Fidenza',it:'Fidenza',nl:'Fidenza'})[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:cityName,containedInPlace:{'@type':'AdministrativeArea',name:'Province of Parma, Emilia-Romagna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:cityName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(cityName)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(cityName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
