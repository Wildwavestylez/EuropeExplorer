import {destinationDiscoveryHtml} from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/austria/spielberg'
const DESTINATION_ID='at-spielberg'
const CENTER={lat:'47.21972',lon:'14.76472',zoom:'15'}
const CITY={lat:47.216667,lon:14.783333}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/austria'
const REGION_PATH='/places/austria/steiermark'
const PHOTO={"src":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Luftaufnahme_%28c%29Red_Bull_Ring.jpg/960px-Luftaufnahme_%28c%29Red_Bull_Ring.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Luftaufnahme_(c)Red_Bull_Ring.jpg","author":"Vanessa Machelett","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":960,"height":640}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
const LANGS={
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Spielberg – město Red Bull Ringu v srdci Murtalu | Europe Explorer",
    "description": "Poznejte Spielberg ve Štýrsku: domov Red Bull Ringu, historického zámku z roku 1570 a starých sídel v krajině Aichfeldu.",
    "kicker": "Město, kde se historie Murtalu potkává s motorsportem",
    "lead": "Spielberg je mnohem víc než slavný závodní okruh. V zelené krajině horního Murtalu se tu potkávají staré štýrské osady, zámek, kulturní život a světová motoristická scéna.",
    "support": "Prozkoumejte Red Bull Ring, centrum Spielbergu i okolní krajinu Murtalu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Spielberg na mapě",
    "storyTitle": "Od starých osad k závodnímu okruhu",
    "factLabel": "Věděli jste?",
    "fact": "Österreichring byl otevřen roku 1969 a první Velká cena Rakouska Formule 1 se tu konala v roce 1970.",
    "imageAlt": "Letecký pohled na závodní okruh Red Bull Ring ve Spielbergu.",
    "story": "Spielberg leží v horním Murtalu, v krajině Aichfeldu, kde se staré sídelní dějiny setkávají s moderní motoristickou scénou. Oblasti Lind a Ingering jsou písemně doloženy už mezi lety 860 a 890 a patří k nejstarším sídelním místům Horního Štýrska. Jméno města však nepřipomíná žádný vrchol: pochází od zámku Spielberg, postaveného roku 1570, který dal název někdejšímu panství i dnešní obci. Ta se roku 1986 stala tržním městečkem a 1. října 2009 získala městský status. Světovou známost jí přinesl Österreichring, otevřený roku 1969; první rakouská Velká cena Formule 1 se tu jela v roce 1970. Po přestavbě byl okruh roku 2011 znovu otevřen jako Red Bull Ring. Dnešní Spielberg tak spojuje historické osady, kulturní život a sportovní události zasazené do zelené krajiny Murtalu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Spielberg – Heimat des Red Bull Ring im Herzen des Murtals | Europe Explorer",
    "description": "Entdecken Sie Spielberg in der Steiermark: den Red Bull Ring, Schloss Spielberg und die alten Siedlungsorte im Aichfeld.",
    "kicker": "Eine Stadt zwischen Motorsport und steirischer Geschichte",
    "lead": "Spielberg ist weit mehr als eine berühmte Rennstrecke. Im grünen oberen Murtal treffen alte Siedlungsorte, ein historisches Schloss, Kultur und internationaler Motorsport aufeinander.",
    "support": "Entdecken Sie den Red Bull Ring, das Zentrum von Spielberg und die Landschaft des Murtals auf der Europe-Explorer-Karte.",
    "cta": "Spielberg auf der Karte entdecken",
    "storyTitle": "Von alten Siedlungen zur Rennstrecke",
    "factLabel": "Schon gewusst?",
    "fact": "Der Österreichring wurde 1969 eröffnet; 1970 fand hier der erste Große Preis von Österreich in der Formel 1 statt.",
    "imageAlt": "Luftaufnahme des Red Bull Ring in Spielberg.",
    "story": "Spielberg liegt im oberen Murtal, im Aichfeld, wo frühe Siedlungsgeschichte auf Motorsport trifft. Lind und Ingering sind zwischen 860 und 890 erstmals urkundlich erwähnt und zählen zu den ältesten Siedlungsräumen der Obersteiermark. Der Stadtname stammt von Schloss Spielberg, das 1570 errichtet wurde und zunächst der Herrschaft, später der Gemeinde den Namen gab. 1986 wurde Spielberg zur Marktgemeinde, am 1. Oktober 2009 zur Stadtgemeinde. Internationale Bekanntheit brachte der Österreichring: Er wurde 1969 eröffnet, 1970 fand hier der erste Große Preis von Österreich in der Formel 1 statt. Nach einem Umbau wurde die Strecke 2011 als Red Bull Ring neu eröffnet. So verbindet Spielberg historische Siedlungsorte, Kultur und große Sportereignisse mit der grünen Landschaft des Murtals."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Spielberg – home of the Red Bull Ring in the Murtal | Europe Explorer",
    "description": "Explore Spielberg in Styria: the Red Bull Ring, Schloss Spielberg and the historic settlements of the Aichfeld valley.",
    "kicker": "A Styrian town where history meets motorsport",
    "lead": "Spielberg is more than a world-famous racing circuit. In the green Upper Murtal, historic settlements, a centuries-old castle, cultural life and international motorsport share the same landscape.",
    "support": "Explore the Red Bull Ring, Spielberg’s town centre and the surrounding Murtal landscape on the Europe Explorer map.",
    "cta": "Explore Spielberg on the map",
    "storyTitle": "From early settlements to a racing landmark",
    "factLabel": "Did you know?",
    "fact": "The Österreichring opened in 1969 and hosted the first Formula One Austrian Grand Prix in 1970.",
    "imageAlt": "Aerial view of the Red Bull Ring motor racing circuit in Spielberg.",
    "story": "Spielberg lies in the Upper Murtal, within the Aichfeld, where early settlement history meets motorsport. Lind and Ingering are documented between 860 and 890 and rank among Upper Styria’s oldest settled areas. The town takes its name from Schloss Spielberg, built in 1570 and once the centre of the estate. Spielberg became a market town in 1986 and received town status on 1 October 2009. Its international profile grew around the Österreichring, opened in 1969; the first Formula One Austrian Grand Prix followed there in 1970. After redevelopment, the circuit reopened as the Red Bull Ring in 2011. Today the town brings together historic settlements, cultural life and major sporting events in the green landscape of the Murtal valley."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Spielberg – hogar del Red Bull Ring en el valle del Murtal | Europe Explorer",
    "description": "Descubre Spielberg, en Estiria: el Red Bull Ring, el castillo Schloss Spielberg y los antiguos asentamientos de Aichfeld.",
    "kicker": "Una ciudad estiria entre la historia y el motor",
    "lead": "Spielberg es mucho más que un circuito famoso en todo el mundo. En el verde valle alto del Murtal conviven antiguos asentamientos, un castillo histórico, vida cultural y grandes citas del automovilismo.",
    "support": "Explora el Red Bull Ring, el centro de Spielberg y el paisaje del Murtal en el mapa de Europe Explorer.",
    "cta": "Explorar Spielberg en el mapa",
    "storyTitle": "De los antiguos asentamientos al circuito",
    "factLabel": "¿Sabías que…?",
    "fact": "El Österreichring abrió en 1969 y acogió el primer Gran Premio de Austria de Fórmula 1 en 1970.",
    "imageAlt": "Vista aérea del circuito Red Bull Ring en Spielberg.",
    "story": "Spielberg se encuentra en el alto valle del Murtal, en Aichfeld, donde la historia de antiguos asentamientos convive con el automovilismo. Lind e Ingering aparecen documentados entre 860 y 890 y figuran entre los núcleos habitados más antiguos de la Alta Estiria. El nombre procede de Schloss Spielberg, un castillo construido en 1570 que dio nombre al señorío y después al municipio. Spielberg fue municipio de mercado desde 1986 y obtuvo el título de ciudad el 1 de octubre de 2009. Su fama internacional llegó con el Österreichring, inaugurado en 1969; en 1970 acogió el primer Gran Premio de Austria de Fórmula 1. Tras una remodelación, el circuito reabrió como Red Bull Ring en 2011. Hoy Spielberg une historia local, cultura y grandes citas deportivas en el paisaje verde del Murtal."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Spielberg – berceau du Red Bull Ring au cœur de la Murtal | Europe Explorer",
    "description": "Découvrez Spielberg en Styrie : le Red Bull Ring, le château de Schloss Spielberg et les anciens villages de l’Aichfeld.",
    "kicker": "Une ville styrienne entre histoire et sport automobile",
    "lead": "Spielberg ne se résume pas à son circuit mondialement connu. Dans la haute vallée verdoyante de la Murtal se rencontrent anciens lieux de peuplement, château historique, vie culturelle et sport automobile.",
    "support": "Explorez le Red Bull Ring, le centre de Spielberg et les paysages de la Murtal sur la carte Europe Explorer.",
    "cta": "Explorer Spielberg sur la carte",
    "storyTitle": "Des premiers villages au circuit légendaire",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’Österreichring a ouvert en 1969 et accueilli le premier Grand Prix d’Autriche de Formule 1 en 1970.",
    "imageAlt": "Vue aérienne du circuit automobile Red Bull Ring à Spielberg.",
    "story": "Spielberg se situe dans la haute vallée de la Murtal, au cœur de l’Aichfeld, où les anciens peuplements rencontrent le sport automobile. Lind et Ingering sont attestés entre 860 et 890 et comptent parmi les plus anciens sites habités de Haute-Styrie. Le nom vient du château de Schloss Spielberg, construit en 1570, qui donna son nom à la seigneurie puis à la commune. Spielberg devint une commune de marché en 1986, puis une ville le 1er octobre 2009. Sa renommée internationale est liée à l’Österreichring, inauguré en 1969 ; le premier Grand Prix d’Autriche de Formule 1 s’y déroula en 1970. Après transformation, le circuit rouvrit en 2011 sous le nom de Red Bull Ring. Spielberg associe ainsi histoire locale, vie culturelle et grands événements sportifs dans le paysage verdoyant de la Murtal."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Spielberg – la città del Red Bull Ring nel cuore della Murtal | Europe Explorer",
    "description": "Scopri Spielberg in Stiria: il Red Bull Ring, il castello Schloss Spielberg e gli antichi insediamenti dell’Aichfeld.",
    "kicker": "Una città della Stiria tra storia e motori",
    "lead": "Spielberg è molto più di un circuito famoso nel mondo. Nell’Alta valle della Murtal, tra paesaggi verdi, convivono antichi insediamenti, un castello storico, cultura e grandi eventi motoristici.",
    "support": "Esplora il Red Bull Ring, il centro di Spielberg e il paesaggio della Murtal sulla mappa di Europe Explorer.",
    "cta": "Esplora Spielberg sulla mappa",
    "storyTitle": "Dagli antichi insediamenti al circuito",
    "factLabel": "Lo sapevate?",
    "fact": "L’Österreichring fu inaugurato nel 1969 e ospitò il primo Gran Premio d’Austria di Formula 1 nel 1970.",
    "imageAlt": "Veduta aerea del circuito automobilistico Red Bull Ring a Spielberg.",
    "story": "Spielberg si trova nell’Alta valle della Murtal, nell’Aichfeld, dove gli antichi insediamenti incontrano il mondo dei motori. Lind e Ingering sono documentate tra l’860 e l’890 e figurano tra i più antichi insediamenti dell’Alta Stiria. Il nome deriva dal castello Schloss Spielberg, costruito nel 1570, che diede il nome alla signoria e poi al comune. Nel 1986 Spielberg divenne comune di mercato e il 1º ottobre 2009 ottenne lo status di città. La notorietà internazionale arrivò con l’Österreichring, inaugurato nel 1969; nel 1970 vi si disputò il primo Gran Premio d’Austria di Formula 1. Dopo una ristrutturazione, il circuito riaprì nel 2011 come Red Bull Ring. Oggi Spielberg unisce storia locale, cultura e grandi eventi sportivi nel verde paesaggio della Murtal."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Spielberg – thuisbasis van de Red Bull Ring in het Murtal | Europe Explorer",
    "description": "Ontdek Spielberg in Stiermarken: de Red Bull Ring, Schloss Spielberg en de oude nederzettingen van het Aichfeld.",
    "kicker": "Een stad in Stiermarken waar geschiedenis en autosport samenkomen",
    "lead": "Spielberg is veel meer dan een wereldberoemd racecircuit. In het groene Oberes Murtal komen oude nederzettingen, een historisch kasteel, cultuur en internationale autosport samen.",
    "support": "Verken de Red Bull Ring, het centrum van Spielberg en het landschap van het Murtal op de kaart van Europe Explorer.",
    "cta": "Ontdek Spielberg op de kaart",
    "storyTitle": "Van oude nederzettingen tot racecircuit",
    "factLabel": "Wist je dat?",
    "fact": "De Österreichring opende in 1969 en organiseerde in 1970 de eerste Grand Prix van Oostenrijk in de Formule 1.",
    "imageAlt": "Luchtfoto van het racecircuit Red Bull Ring in Spielberg.",
    "story": "Spielberg ligt in het Oberes Murtal, in het Aichfeld, waar een lange bewoningsgeschiedenis samenkomt met autosport. Lind en Ingering worden tussen 860 en 890 genoemd en behoren tot de oudste nederzettingsgebieden van Opper-Stiermarken. De naam komt van Schloss Spielberg, een kasteel uit 1570 dat eerst het landgoed en later de gemeente zijn naam gaf. In 1986 werd Spielberg een Marktgemeinde; op 1 oktober 2009 kreeg het de status van stadsgemeente. De internationale bekendheid groeide rond de Österreichring, geopend in 1969. In 1970 vond hier de eerste Grand Prix van Oostenrijk in de Formule 1 plaats. Na een verbouwing heropende het circuit in 2011 als Red Bull Ring. Spielberg verbindt lokale geschiedenis, cultuur en grote sportevenementen met het groene landschap van het Murtal."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'AT',lat:CENTER.lat,lon:CENTER.lon,zoom:String(CENTER.zoom),lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Spielberg</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Spielberg',alternateName:['Spielberg bei Knittelfeld','Stadtgemeinde Spielberg'],containedInPlace:{'@type':'AdministrativeArea',name:t.region},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CITY.lat,longitude:CITY.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Spielberg',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Spielberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
