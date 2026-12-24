import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org', SLUG='/places/germany/iserlohn', ID='de-iserlohn', CENTER={lat:'51.3743',lon:'7.6973',zoom:'16'}, LANGS=['cs','de','en','es','fr','it','nl'], PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Olpe-Danzturm%20Aussicht.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Olpe-Danzturm_Aussicht.jpg","author":"Dat doris","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}, REGION='/places/germany/nordrhein-westfalen', COUNTRY='/places/germany';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mapUrl=l=> '/?view=map&country=DE&lang='+l+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom;
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Olpe – historické město u Biggesee v jižním Sauerlandu | Europe Explorer",
    "description": "Objevte Olpe: staré město, kostel sv. Martina, zbytky hradeb s Hexenturmem, řemeslnou tradici Pannenklöpper a jezero Biggesee.",
    "kicker": "Historické město na břehu Biggesee",
    "lead": "Olpe propojuje středověké kořeny, tradiční kovovýrobu a zelenou krajinu Sauerlandu. Historické centrum s kostelem sv. Martina a zbytky městských hradeb leží jen pár kroků od vodní hladiny Biggesee.",
    "support": "Prozkoumejte staré město, Hexenturm, náměstí i břehy Biggesee na mapě Europe Exploreru.",
    "cta": "Prozkoumat Olpe na mapě",
    "storyTitle": "Od franského dvora k městu u jezera",
    "factLabel": "Věděli jste?",
    "fact": "Olpe získalo městská práva roku 1311 a jeho staré město se po ničivém požáru roku 1795 přestavovalo.",
    "imageAlt": "Historické centrum Olpe s kostelem sv. Martina a náměstím Kurkölner Platz",
    "story": "Olpe vyrostlo na místě franského královského dvora, kde se potok Olpe vlévá do Bigge. Už kolem roku 800 tu podle městského archivu stála kaple; první písemná zmínka pochází z roku 1220 a městská práva získalo roku 1311. Středověké město obklopovala hradba s branami a věžemi, z níž se zachovaly části u Hexenturmu a Engelsturmu. Velký požár roku 1795 zničil více než 250 domů a při obnově vznikla pravidelnější městská struktura. Na náměstí připomíná místní řemeslnou tradici Pannenklöpper, postava výrobce pánví. Olpe proslulo kovovýrobou a kovářstvím, ale jeho dnešní tvář určuje i voda: Biggesee, napuštěné roku 1965, přivádí promenády, výhledy a pěší trasy až k okraji centra. Město spojuje středověké kořeny, průmyslovou paměť a klid jižního Sauerlandu.",
    "back": "Zpět do Německa"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Olpe – historische Kreisstadt am Biggesee im südlichen Sauerland | Europe Explorer",
    "description": "Entdecken Sie Olpe mit Altstadt, St. Martinus, Hexenturm, Pannenklöpper-Handwerk und dem Biggesee direkt am Zentrum.",
    "kicker": "Historische Kreisstadt am Biggesee",
    "lead": "Olpe verbindet mittelalterliche Wurzeln, traditionelle Metallverarbeitung und die grüne Landschaft des Sauerlands. Die Altstadt mit St. Martinus und Resten der Stadtmauer liegt nur wenige Schritte vom Biggesee entfernt.",
    "support": "Entdecken Sie Altstadt, Hexenturm, Marktplatz und Seeufer auf der Europe Explorer-Karte.",
    "cta": "Olpe auf der Karte entdecken",
    "storyTitle": "Vom fränkischen Hof zur Stadt am See",
    "factLabel": "Schon gewusst?",
    "fact": "Olpe erhielt 1311 Stadtrechte. Nach dem verheerenden Stadtbrand von 1795 wurde das Zentrum neu geordnet.",
    "imageAlt": "Historisches Zentrum von Olpe mit St.-Martinus-Kirche und Kurkölner Platz",
    "story": "Olpe entstand auf einem fränkischen Königshof an der Mündung des Bachs Olpe in die Bigge. Um 800 soll hier eine Kapelle gestanden haben; erstmals urkundlich erwähnt wird der Ort 1220, Stadtrechte erhielt er 1311. Das mittelalterliche Städtchen war von Mauern, Toren und Türmen umgeben. Teile der Befestigung sind nahe Hexenturm und Engelsturm erhalten. Ein Stadtbrand vernichtete 1795 mehr als 250 Häuser; beim Wiederaufbau entstand ein regelmäßigerer Stadtplan. Auf dem Marktplatz erinnert der Pannenklöpper, die Figur eines Pfannenschmieds, an das Handwerk. Metallverarbeitung prägte Olpe lange. Heute gehört auch Wasser zum Stadtbild: Der 1965 aufgestaute Biggesee reicht nahe an die Innenstadt und bietet Spazierwege, Uferblicke und Erholungsräume. So treffen Geschichte, Industrieerbe und die ruhige Landschaft des südlichen Sauerlands aufeinander.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Olpe – historic town on Lake Biggesee in the southern Sauerland | Europe Explorer",
    "description": "Explore Olpe’s old town, St Martin’s Church, medieval wall remains, the Pannenklöpper craft statue and Lake Biggesee.",
    "kicker": "Historic town beside Lake Biggesee",
    "lead": "Olpe brings together medieval roots, traditional metalworking and the green landscapes of the Sauerland. Its old centre, St Martin’s Church and surviving town wall stand just a short walk from Lake Biggesee.",
    "support": "Explore the old town, Hexenturm, market square and lakeside on the Europe Explorer map.",
    "cta": "Explore Olpe on the map",
    "storyTitle": "From a Frankish estate to a lakeside town",
    "factLabel": "Did you know?",
    "fact": "Olpe received town rights in 1311. After a devastating fire in 1795, its centre was rebuilt with a more regular plan.",
    "imageAlt": "Olpe’s historic centre with St Martin’s Church and Kurkölner Platz",
    "story": "Olpe grew around a Frankish royal estate near the point where the Olpe stream meets the Bigge. A chapel is believed to have stood here around 800; the settlement was first recorded in 1220 and received town rights in 1311. Medieval Olpe was enclosed by walls, gates and towers, and fragments remain near the Hexenturm and Engelsturm. A major fire destroyed more than 250 houses in 1795, after which the town was rebuilt with a more regular street plan. On the market square, the Pannenklöpper statue recalls the local craft of making iron pans. Metalworking shaped Olpe for centuries. Today the Biggesee reservoir, filled in 1965, reaches close to the centre and offers walking paths, lakeside views and peaceful places to pause. Olpe brings together medieval origins, industrial heritage and the gentle landscapes of the southern Sauerland.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Olpe – ciudad histórica junto al lago Biggesee en el Sauerland | Europe Explorer",
    "description": "Descubre Olpe: casco antiguo, iglesia de San Martín, restos de murallas, tradición metalúrgica y lago Biggesee.",
    "kicker": "Ciudad histórica junto al lago Biggesee",
    "lead": "Olpe combina raíces medievales, tradición metalúrgica y los paisajes verdes del Sauerland. El centro histórico, la iglesia de San Martín y los restos de la muralla quedan a pocos pasos del lago Biggesee.",
    "support": "Explora el casco antiguo, Hexenturm, la plaza del mercado y la orilla del lago en el mapa de Europe Explorer.",
    "cta": "Explorar Olpe en el mapa",
    "storyTitle": "De finca franca a ciudad junto al lago",
    "factLabel": "¿Sabías que…?",
    "fact": "Olpe obtuvo derechos de ciudad en 1311. Tras el gran incendio de 1795, el centro se reconstruyó con un trazado más regular.",
    "imageAlt": "Centro histórico de Olpe con la iglesia de San Martín y Kurkölner Platz",
    "story": "Olpe nació en torno a una finca real franca, cerca de la confluencia del arroyo Olpe y el río Bigge. Se cree que hacia el año 800 ya existía una capilla; la localidad aparece por primera vez en documentos en 1220 y recibió derechos de ciudad en 1311. La ciudad medieval estaba rodeada de murallas, puertas y torres, y aún se conservan fragmentos junto al Hexenturm y el Engelsturm. Un incendio destruyó más de 250 casas en 1795; la reconstrucción dio paso a una estructura urbana más regular. En la plaza del mercado, la figura del Pannenklöpper recuerda el oficio de fabricar sartenes de hierro. La metalurgia marcó Olpe durante siglos. Hoy también define la ciudad el embalse Biggesee, llenado en 1965, que se acerca al centro y ofrece paseos, vistas de la orilla y rincones tranquilos. Olpe reúne raíces medievales, memoria industrial y el paisaje apacible del Sauerland meridional.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Olpe – ville historique au bord du lac Biggesee, dans le Sauerland | Europe Explorer",
    "description": "Découvrez Olpe, son centre ancien, l’église Saint-Martin, les vestiges des remparts, l’artisanat du métal et le lac Biggesee.",
    "kicker": "Ville historique au bord du lac Biggesee",
    "lead": "Olpe associe des origines médiévales, une tradition métallurgique et les paysages verdoyants du Sauerland. Le centre ancien, l’église Saint-Martin et les vestiges des remparts se trouvent à quelques pas du Biggesee.",
    "support": "Explorez la vieille ville, le Hexenturm, la place du marché et les rives du lac sur la carte Europe Explorer.",
    "cta": "Explorer Olpe sur la carte",
    "storyTitle": "Du domaine franc à la ville au bord du lac",
    "factLabel": "Le saviez-vous ?",
    "fact": "Olpe obtient ses droits de ville en 1311. Après l’incendie de 1795, le centre est reconstruit selon un plan plus régulier.",
    "imageAlt": "Centre historique d’Olpe avec l’église Saint-Martin et la place Kurkölner",
    "story": "Olpe s’est développée autour d’un domaine royal franc, près du confluent du ruisseau Olpe et de la Bigge. Une chapelle aurait existé ici vers l’an 800 ; la localité est mentionnée en 1220 et obtient ses droits de ville en 1311. La cité médiévale était entourée de remparts, de portes et de tours. Des vestiges subsistent près du Hexenturm et de l’Engelsturm. Un incendie détruit plus de 250 maisons en 1795 ; la reconstruction donne à la ville un plan plus régulier. Sur la place du marché, la statue du Pannenklöpper évoque le fabricant traditionnel de poêles en fer. La métallurgie a longtemps façonné l’économie locale. Aujourd’hui, le réservoir Biggesee, mis en eau en 1965, s’approche du centre et offre promenades, vues sur le rivage et espaces paisibles. Olpe associe origines médiévales, mémoire industrielle et douceur du Sauerland méridional.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Olpe – città storica sul lago Biggesee nel Sauerland meridionale | Europe Explorer",
    "description": "Scopri Olpe: centro storico, chiesa di San Martino, resti delle mura, tradizione metallurgica e lago Biggesee.",
    "kicker": "Città storica sulle rive del Biggesee",
    "lead": "Olpe unisce origini medievali, tradizione nella lavorazione dei metalli e paesaggi verdi del Sauerland. Il centro storico, la chiesa di San Martino e i resti delle mura sono a pochi passi dal lago Biggesee.",
    "support": "Esplora il centro storico, Hexenturm, la piazza del mercato e il lungolago sulla mappa Europe Explorer.",
    "cta": "Esplora Olpe sulla mappa",
    "storyTitle": "Da tenuta franca a città sul lago",
    "factLabel": "Lo sapevi?",
    "fact": "Olpe ottenne i diritti cittadini nel 1311. Dopo il devastante incendio del 1795, il centro fu ricostruito con un impianto più regolare.",
    "imageAlt": "Centro storico di Olpe con la chiesa di San Martino e Kurkölner Platz",
    "story": "Olpe nacque attorno a una tenuta reale franca, vicino alla confluenza del torrente Olpe con il fiume Bigge. Si ritiene che qui sorgesse una cappella intorno all’anno 800; il villaggio è citato nel 1220 e ottenne i diritti cittadini nel 1311. La città medievale era cinta da mura, porte e torri; alcuni resti sono visibili presso Hexenturm ed Engelsturm. Un incendio distrusse oltre 250 case nel 1795 e la ricostruzione diede alla città un impianto più regolare. Nella piazza del mercato, la statua del Pannenklöpper ricorda il mestiere di fabbricare padelle di ferro. La lavorazione dei metalli ha segnato Olpe per secoli. Oggi il bacino del Biggesee, riempito nel 1965, arriva vicino al centro e offre passeggiate, scorci lacustri e luoghi tranquilli. Olpe unisce radici medievali, memoria industriale e paesaggi rilassanti del Sauerland meridionale.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Olpe – historische stad aan de Biggesee in het zuidelijke Sauerland | Europe Explorer",
    "description": "Ontdek Olpe: de oude binnenstad, Sint-Martinuskerk, stadsmuurresten, metaaltraditie en het Biggesee-meer.",
    "kicker": "Historische stad aan het Biggesee",
    "lead": "Olpe verbindt middeleeuwse wortels, traditionele metaalbewerking en het groene landschap van het Sauerland. De oude binnenstad, de Sint-Martinuskerk en resten van de stadsmuur liggen op korte loopafstand van het Biggesee.",
    "support": "Verken de oude stad, Hexenturm, het marktplein en de oever van het meer op de Europe Explorer-kaart.",
    "cta": "Olpe op de kaart ontdekken",
    "storyTitle": "Van Frankisch domein tot stad aan het meer",
    "factLabel": "Wist je dat?",
    "fact": "Olpe kreeg stadsrechten in 1311. Na de grote brand van 1795 werd het centrum opnieuw en regelmatiger opgebouwd.",
    "imageAlt": "Historisch centrum van Olpe met de Sint-Martinuskerk en Kurkölner Platz",
    "story": "Olpe ontstond rond een Frankisch koninklijk domein, vlak bij de plek waar de beek Olpe in de Bigge stroomt. Rond 800 zou hier al een kapel hebben gestaan; de nederzetting wordt vermeld in 1220 en kreeg stadsrechten in 1311. Het middeleeuwse stadje was omringd door muren, poorten en torens. Resten zijn bewaard bij de Hexenturm en Engelsturm. Een stadsbrand verwoestte in 1795 meer dan 250 huizen; bij de herbouw ontstond een regelmatiger stratenplan. Op het marktplein herinnert het beeld van de Pannenklöpper aan het ambacht van ijzeren pannen maken. Metaalbewerking bepaalde Olpe eeuwenlang. Tegenwoordig hoort ook water bij het stadsbeeld: het Biggesee-stuwmeer, gevuld in 1965, reikt tot dicht bij het centrum en biedt wandelroutes, oeveruitzichten en rustige plekken. Zo komen middeleeuwse wortels, industrieel erfgoed en het landschap van het zuidelijke Sauerland samen.",
    "back": "Terug naar Duitsland"
  }
}

export async function onRequestGet({params}){const lang=LANGS.includes(params.lang)?params.lang:'en',t=T[lang],canonical=SITE+'/'+lang+SLUG,alts=LANGS.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join(''),links=LANGS.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join(''),jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Olpe','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION},{'@type':'ListItem','position':3,'name':'Olpe','item':canonical}]}]},breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION+'">'+esc(t.region)+'</a> · <span aria-current="page">Olpe</span></div></div>',discovery=await destinationDiscoveryHtml(lang,ID),html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${links}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Olpe</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="2592" height="3882" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · pro2 · CC0 1.0 · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file and licence</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
