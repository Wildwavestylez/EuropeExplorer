import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/marvejols'
const DESTINATION_ID='fr-marvejols'
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/4/43/Porte_de_Soubeyran_in_Marvejols_%282%29.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Porte_de_Soubeyran_in_Marvejols_%282%29.jpg","author":"Krzysztof Golik","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3627,"height":5441}
const CENTER={lat:'44.55378',lon:'3.29137',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=['Marvejols','Marvejols, Lozère','Marvejols, Occitanie','Marvejols, France']
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Marvejols – královské město Gévaudanu a brány do středověké Lozère | Europe Explorer",
    "description": "Poznejte Marvejols: tři opevněné brány, kolegiátní kostel Notre-Dame-de-la-Carce a příběh královského Gévaudanu.",
    "kicker": "Královské město mezi Aubracem a údolím Colagne",
    "lead": "Marvejols leží v údolí řeky Colagne pod vrchem Truc du Midi. Jeho úzké ulice dodnes střeží tři mohutné brány někdejšího opevnění.",
    "support": "Mapa vás provede historickým centrem, kolem bran Soubeyran, Chanelles a Théron i ke kolegiátnímu kostelu.",
    "cta": "Prozkoumat Marvejols na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Marvejols se stalo královským městem Gévaudanu roku 1307 za vlády Filipa IV. Sličného.",
    "storyTitle": "Tři brány a znovuzrození královského města",
    "story": "Marvejols se rozkládá v údolí Colagne pod vrchem Truc du Midi, na cestě mezi Aubracem a vnitrozemím Lozère. Roku 1307 se za Filipa IV. Sličného stalo královským městem a správním centrem Gévaudanu. Jeho poloha i význam přinesly bohatství, ale také neklid: během náboženských válek v šestnáctém století se město přiklonilo k protestantství a roku 1586 je oblehly katolické oddíly vévody de Joyeuse. Po zkáze nechal Jindřich IV. Marvejols od roku 1601 obnovit. Tři brány Soubeyran, Chanelles a Théron dodnes vymezují vstupy do starého jádra. Za nimi se skrývají úzké uličky, měšťanské domy a kolegiátní kostel Notre-Dame-de-la-Carce. Později město živila vlnařská výroba; její průmyslová minulost i socha Bête du Gévaudan připomínají, že Marvejols není jen kamennou kulisou, ale živým centrem kraje.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Marvejols – Königsstadt des Gévaudan mit mittelalterlichen Toren | Europe Explorer",
    "description": "Entdecken Sie Marvejols: drei Stadttore, die Stiftskirche Notre-Dame-de-la-Carce und die Geschichte des Gévaudan.",
    "kicker": "Königsstadt zwischen Aubrac und dem Colagne-Tal",
    "lead": "Marvejols liegt im Colagne-Tal unterhalb des Truc du Midi. Drei mächtige Tore markieren noch heute die Zugänge zur Altstadt.",
    "support": "Die Karte führt durch das historische Zentrum zu den Toren Soubeyran, Chanelles und Théron sowie zur Stiftskirche.",
    "cta": "Marvejols auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "1307 wurde Marvejols unter Philipp IV. dem Schönen zur Königsstadt des Gévaudan.",
    "storyTitle": "Drei Tore und die Wiedergeburt einer Königsstadt",
    "story": "Marvejols liegt im Tal der Colagne am Fuß des Truc du Midi, zwischen Aubrac und Lozère. 1307 machte Philipp IV. der Schöne den Ort zur Königsstadt und zum Verwaltungssitz des Gévaudan. Das brachte Wohlstand, aber auch Konflikte: Während der Religionskriege des 16. Jahrhunderts wurde die Stadt protestantisch. 1586 belagerten Truppen des Herzogs von Joyeuse Marvejols und verwüsteten es. Heinrich IV. ließ es ab 1601 wiederaufbauen. Die Tore Soubeyran, Chanelles und Théron markieren bis heute die Altstadt. Dahinter liegen enge Gassen, Bürgerhäuser und die Stiftskirche Notre-Dame-de-la-Carce. Später prägten Wollmanufakturen die Wirtschaft. Die Statue der Bête du Gévaudan erinnert daran, dass Marvejols mehr als ein mittelalterliches Denkmal ist: Es bleibt ein lebendiger Ort.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_GB",
    "region": "Occitanie",
    "country": "France",
    "title": "Marvejols – the royal town of Gévaudan and its medieval gates | Europe Explorer",
    "description": "Discover Marvejols: three fortified gates, Notre-Dame-de-la-Carce and the history of Gévaudan.",
    "kicker": "A royal town between Aubrac and the Colagne valley",
    "lead": "Marvejols stands in the Colagne valley below the Truc du Midi. Three imposing gates still mark the entrances to its old streets.",
    "support": "The map guides you through the old centre, past the Soubeyran, Chanelles and Théron gates and towards the collegiate church.",
    "cta": "Explore Marvejols on the map",
    "factLabel": "Did you know?",
    "fact": "Marvejols became a royal town and administrative centre of Gévaudan in 1307 under Philip IV the Fair.",
    "storyTitle": "Three gates and the rebirth of a royal town",
    "story": "Marvejols lies in the Colagne valley below the Truc du Midi, between the Aubrac uplands and Lozère. In 1307, Philip IV the Fair made it a royal town and the centre of Gévaudan. Its importance brought prosperity, but also conflict. During the Wars of Religion, the town sided with Protestantism; in 1586, troops under the Duke of Joyeuse besieged and devastated it. Henry IV ordered its reconstruction from 1601. Three fortified gates—Soubeyran, Chanelles and Théron—still mark the entrances to the old centre. Behind them are narrow streets, town houses and the collegiate church of Notre-Dame-de-la-Carce. Wool mills later shaped local industry, while a statue of the Beast of Gévaudan recalls a story woven into the region’s identity. Marvejols remains a living town with a layered past.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Marvejols – la ciudad real de Gévaudan y sus puertas medievales | Europe Explorer",
    "description": "Descubre Marvejols: tres puertas fortificadas, la colegiata de Notre-Dame-de-la-Carce y la historia de Gévaudan.",
    "kicker": "Ciudad real entre Aubrac y el valle del Colagne",
    "lead": "Marvejols se extiende por el valle del Colagne, bajo el Truc du Midi. Tres puertas monumentales siguen señalando la entrada al casco antiguo.",
    "support": "El mapa recorre el centro histórico y enlaza las puertas de Soubeyran, Chanelles y Théron con la colegiata.",
    "cta": "Explorar Marvejols en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Marvejols se convirtió en ciudad real y capital administrativa de Gévaudan en 1307, bajo Felipe IV el Hermoso.",
    "storyTitle": "Tres puertas y el renacimiento de una ciudad real",
    "story": "Marvejols ocupa el valle del Colagne, al pie del Truc du Midi, entre Aubrac y Lozère. En 1307, Felipe IV el Hermoso la convirtió en ciudad real y centro de Gévaudan. Su importancia trajo prosperidad, aunque también conflictos. Durante las guerras de Religión del siglo XVI, la ciudad se inclinó por el protestantismo; en 1586 fue sitiada por tropas del duque de Joyeuse. Enrique IV ordenó reconstruirla desde 1601. Tres puertas —Soubeyran, Chanelles y Théron— siguen marcando el casco antiguo. Tras ellas se suceden callejuelas, casas burguesas y la colegiata de Notre-Dame-de-la-Carce. Más tarde, las fábricas de lana impulsaron la economía. La estatua de la Bestia de Gévaudan recuerda que Marvejols no es un decorado medieval, sino una ciudad viva con historia propia.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Marvejols – la cité royale du Gévaudan et ses portes médiévales | Europe Explorer",
    "description": "Découvrez Marvejols : trois portes fortifiées, la collégiale Notre-Dame-de-la-Carce et l’histoire du Gévaudan.",
    "kicker": "Cité royale entre l’Aubrac et la vallée de la Colagne",
    "lead": "Marvejols s’étend dans la vallée de la Colagne, au pied du Truc du Midi. Trois portes imposantes marquent encore les accès de son cœur ancien.",
    "support": "La carte conduit dans le centre historique, des portes du Soubeyran, de Chanelles et du Théron jusqu’à la collégiale.",
    "cta": "Explorer Marvejols sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Marvejols devient ville royale et capitale administrative du Gévaudan en 1307, sous Philippe IV le Bel.",
    "storyTitle": "Trois portes et la renaissance d’une ville royale",
    "story": "Marvejols s’étend dans la vallée de la Colagne, au pied du Truc du Midi, entre l’Aubrac et la Lozère. En 1307, Philippe IV le Bel en fait une ville royale et le centre du Gévaudan. Cette importance apporte prospérité, mais aussi tensions. Pendant les guerres de Religion du XVIe siècle, la cité choisit le camp protestant ; en 1586, les troupes du duc de Joyeuse l’assiègent. Henri IV ordonne sa reconstruction à partir de 1601. Trois portes — Soubeyran, Chanelles et Théron — signalent encore les entrées de la vieille ville. Derrière elles se découvrent ruelles, maisons bourgeoises et collégiale Notre-Dame-de-la-Carce. Plus tard, les manufactures de laine marquent l’économie locale. La statue de la Bête du Gévaudan rappelle que Marvejols reste une cité vivante, à l’histoire singulière.",
    "back": "Retour en Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Marvejols – la città reale del Gévaudan e le sue porte medievali | Europe Explorer",
    "description": "Scopri Marvejols: tre porte fortificate, la collegiata di Notre-Dame-de-la-Carce e la storia del Gévaudan.",
    "kicker": "Città reale tra l’Aubrac e la valle della Colagne",
    "lead": "Marvejols sorge nella valle della Colagne, ai piedi del Truc du Midi. Tre porte imponenti segnano ancora gli accessi al centro storico.",
    "support": "La mappa attraversa il centro antico e collega le porte Soubeyran, Chanelles e Théron alla collegiata.",
    "cta": "Esplora Marvejols sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1307, sotto Filippo IV il Bello, Marvejols divenne città reale del Gévaudan.",
    "storyTitle": "Tre porte e la rinascita di una città reale",
    "story": "Marvejols si trova nella valle della Colagne, ai piedi del Truc du Midi, tra gli altipiani dell’Aubrac e la Lozère. Nel 1307 Filippo IV il Bello la rese città reale e centro del Gévaudan. La sua importanza portò prosperità, ma anche conflitti. Durante le guerre di Religione del XVI secolo la città si schierò con il protestantesimo; nel 1586 fu devastata dalle truppe del duca di Joyeuse. Enrico IV ne ordinò la ricostruzione dal 1601. Tre porte fortificate — Soubeyran, Chanelles e Théron — segnano ancora gli ingressi del centro antico. Al loro interno si susseguono vicoli stretti, dimore borghesi e la collegiata di Notre-Dame-de-la-Carce. Le manifatture della lana e la statua della Bestia del Gévaudan raccontano una città viva, non soltanto un frammento di storia medievale.",
    "back": "Torna in Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Marvejols – de koninklijke stad Gévaudan met middeleeuwse stadspoorten | Europe Explorer",
    "description": "Ontdek Marvejols: drie versterkte poorten, de collegiale kerk Notre-Dame-de-la-Carce en de geschiedenis van Gévaudan.",
    "kicker": "Koninklijke stad tussen Aubrac en het dal van de Colagne",
    "lead": "Marvejols ligt in het dal van de Colagne, onder de Truc du Midi. Drie indrukwekkende poorten markeren de toegang tot de oude stad.",
    "support": "De kaart voert door het historische centrum, langs de poorten Soubeyran, Chanelles en Théron en naar de collegiale kerk.",
    "cta": "Ontdek Marvejols op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Marvejols werd in 1307 onder Filips IV de Schone een koninklijke stad en bestuurscentrum van Gévaudan.",
    "storyTitle": "Drie poorten en de wedergeboorte van een koninklijke stad",
    "story": "Marvejols ligt in het dal van de Colagne, aan de voet van de Truc du Midi, tussen Aubrac en Lozère. In 1307 maakte Filips IV de Schone de plaats tot koninklijke stad en centrum van Gévaudan. Dat bracht welvaart, maar ook conflicten. Tijdens de godsdienstoorlogen in de zestiende eeuw koos de stad de protestantse zijde; in 1586 werd zij verwoest door troepen van de hertog van Joyeuse. Hendrik IV liet de stad vanaf 1601 herbouwen. Drie poorten — Soubeyran, Chanelles en Théron — markeren de oude binnenstad. Daarachter liggen smalle straatjes, burgerhuizen en de collegiale kerk Notre-Dame-de-la-Carce. Wolbedrijven vormden later een belangrijk deel van de economie. Het standbeeld van het Beest van Gévaudan toont dat Marvejols een levende stad is, niet alleen een middeleeuws decor.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
 const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
 const t=T[lang]
 const cityName='Marvejols'
 const canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
 const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
 const jsonLd={'@context':'https://schema.org','@graph':[
  {'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},
  {'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}
 ]}
 const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>'
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}"><figcaption class="photo-credit"><a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">© ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
