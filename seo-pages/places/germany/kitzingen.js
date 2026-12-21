import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/kitzingen'
const DESTINATION_ID='de-kitzingen'
const CENTER={lat:'49.7394',lon:'10.1611',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Alte_Mainbr%C3%BCcke_in_Kitzingen.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Alte_Mainbr%C3%BCcke_in_Kitzingen.jpg',author:'Anne Daemon',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}
const COUNTRY_PATH='/places/germany'
const REGION_PATH='/places/germany/unterfranken'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom+'&lang='+lang}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Dolní Franky",
    "country": "Německo",
    "title": "Kitzingen – starý most přes Mohan, renesanční radnice a vinařské město | Europe Explorer",
    "description": "Poznejte Kitzingen na Mohanu: Alte Mainbrücke, renesanční radnici, Marktturm, šikmou věž Falterturm a franskou vinařskou tradici.",
    "kicker": "Dolní Franky · historické vinařské město na Mohanu",
    "lead": "Kitzingen spojuje středověký most přes Mohan, hrázděné uličky a renesanční radnici s atmosférou franského vinařského města.",
    "support": "Projděte historické centrum, most, věže i nábřeží přímo na mapě Europe Exploreru.",
    "cta": "Objevit Kitzingen na mapě",
    "storyTitle": "Město, jehož siluetu rámuje Mohan a starý most",
    "story": "Kitzingen leží na Mohanu v Dolních Frankách, v srdci franské vinařské krajiny. Jeho příběh sahá k benediktinskému klášteru, který podle tradice založila Hadeloga kolem roku 745 a který je doložen roku 748. Osada se roku 1040 objevuje jako „villa Kitzingen“ a ve středověku se rozvíjela v tržní město. Starou Mainbrücke, poprvé písemně zmíněnou roku 1300, vybudovali sami měšťané; po staletí spojovala oba břehy a patří k charakteristickým obrazům města. Na náměstí stojí renesanční radnice z let 1561–1563 a 39 metrů vysoký Marktturm. Za starým centrem se zvedá Falterturm, věž někdejšího opevnění s nápadně nakloněnou střechou. Hrázděné domy, kostel sv. Jana a Kreuzkapelle od Balthasara Neumanna připomínají bohatství někdejšího vinařského a obchodního města.",
    "factLabel": "Věděli jste?",
    "fact": "Alte Mainbrücke je součástí městského znaku a patří mezi mosty na Mohanu se středověkými kořeny.",
    "alt": "Historický Alte Mainbrücke přes Mohan v Kitzingenu",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Unterfranken",
    "country": "Deutschland",
    "title": "Kitzingen – Alte Mainbrücke, Renaissance-Rathaus und Weintradition | Europe Explorer",
    "description": "Entdecke Kitzingen am Main mit Alter Mainbrücke, Renaissance-Rathaus, Marktturm, schiefem Falterturm und fränkischer Weinkultur.",
    "kicker": "Unterfranken · historische Weinhandelsstadt am Main",
    "lead": "Kitzingen verbindet eine mittelalterliche Mainbrücke, Fachwerkgassen und ein Renaissance-Rathaus mit dem besonderen Flair einer fränkischen Weinstadt.",
    "support": "Erkunde Altstadt, Brücke, Türme und Mainufer direkt auf der Europe-Explorer-Karte.",
    "cta": "Kitzingen auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen Mainufer und alter Brücke",
    "story": "Kitzingen liegt am Main in Unterfranken, mitten in der fränkischen Weinlandschaft. Seine Geschichte reicht bis zu einem Benediktinerkloster zurück, das Hadeloga der Überlieferung nach um 745 gründete und 748 erstmals urkundlich erwähnt wurde. Die Siedlung erscheint 1040 als „villa Kitzingen“ und entwickelte sich im Mittelalter zu einem bedeutenden Marktort. Die Alte Mainbrücke, erstmals 1300 schriftlich erwähnt, wurde von den Bürgern selbst errichtet; über Jahrhunderte verband sie die Ufer und prägt bis heute das Stadtbild. Am Marktplatz steht das Renaissance-Rathaus von 1561 bis 1563 neben dem 39 Meter hohen Marktturm. Am Rand der Altstadt erhebt sich der Falterturm, ein Wehrturm der einstigen Befestigung mit seiner auffällig schiefen Haube.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Alte Mainbrücke gehört zum Stadtwappen und zählt zu den Mainbrücken mit mittelalterlichen Ursprüngen.",
    "alt": "Historische Alte Mainbrücke über den Main in Kitzingen",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Lower Franconia",
    "country": "Germany",
    "title": "Kitzingen – Old Main Bridge, Renaissance town hall and wine heritage | Europe Explorer",
    "description": "Explore Kitzingen on the Main, with its Old Main Bridge, Renaissance town hall, Marktturm, leaning Falterturm and Franconian wine culture.",
    "kicker": "Lower Franconia · historic wine-trading town on the Main",
    "lead": "Kitzingen brings together a medieval river bridge, timber-framed lanes and a Renaissance town hall in the characterful setting of a Franconian wine town.",
    "support": "Explore the old town, bridge, towers and riverside directly on the Europe Explorer map.",
    "cta": "Explore Kitzingen on the map",
    "storyTitle": "A town shaped by the Main and its old bridge",
    "story": "Kitzingen stands on the Main in Lower Franconia, amid the vineyards of the Franconian wine country. Its story reaches back to a Benedictine monastery traditionally founded by Hadeloga around 745 and first recorded in 748. The settlement appears as “villa Kitzingen” in 1040 and grew into a medieval market town. The Old Main Bridge, first mentioned in writing in 1300, was built by the townspeople themselves; for centuries it connected the riverbanks and remains one of the city’s defining views. The market square is framed by a Renaissance town hall built in 1561–63 and the 39-metre Marktturm. Beyond the old centre rises the Falterturm, a surviving tower of the former fortifications with its distinctive leaning roof.",
    "factLabel": "Did you know?",
    "fact": "The Old Main Bridge appears in Kitzingen’s town emblem and has medieval origins.",
    "alt": "Historic Old Main Bridge crossing the Main in Kitzingen",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baja Franconia",
    "country": "Alemania",
    "title": "Kitzingen – puente antiguo sobre el Main, ayuntamiento renacentista y vino | Europe Explorer",
    "description": "Descubre Kitzingen junto al Main: puente antiguo, ayuntamiento renacentista, Marktturm, torre inclinada Falterturm y tradición vinícola francona.",
    "kicker": "Baja Franconia · ciudad histórica del comercio del vino junto al Main",
    "lead": "Kitzingen reúne un puente medieval sobre el río, callejuelas entramadas y un ayuntamiento renacentista en una ciudad de tradición vinícola francona.",
    "support": "Explora el casco antiguo, el puente, las torres y la ribera en el mapa de Europe Explorer.",
    "cta": "Descubrir Kitzingen en el mapa",
    "storyTitle": "Una ciudad entre el río Main y su puente histórico",
    "story": "Kitzingen se encuentra junto al Main, en Baja Franconia, entre los viñedos de la región vinícola de Franconia. Su historia se remonta a un monasterio benedictino que, según la tradición, fundó Hadeloga hacia 745 y que aparece documentado en 748. El asentamiento se menciona como «villa Kitzingen» en 1040 y durante la Edad Media creció como mercado. El Puente Viejo sobre el Main, citado por primera vez en 1300, fue construido por los propios vecinos; durante siglos unió ambas orillas y sigue siendo una imagen característica de la ciudad. En la plaza se alza el ayuntamiento renacentista de 1561–1563 junto a la torre Marktturm, de 39 metros. En el borde del casco antiguo destaca Falterturm, torre de las antiguas fortificaciones con su cubierta inclinada.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Puente Viejo forma parte del escudo de Kitzingen y tiene orígenes medievales.",
    "alt": "Puente histórico Alte Mainbrücke sobre el Main en Kitzingen",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Basse-Franconie",
    "country": "Allemagne",
    "title": "Kitzingen – vieux pont sur le Main, hôtel de ville Renaissance et vignobles | Europe Explorer",
    "description": "Découvrez Kitzingen sur le Main : vieux pont, hôtel de ville Renaissance, Marktturm, tour penchée Falterturm et culture viticole franconienne.",
    "kicker": "Basse-Franconie · ville historique du commerce du vin sur le Main",
    "lead": "Kitzingen associe un pont médiéval sur le fleuve, des ruelles à colombages et un hôtel de ville Renaissance au charme d’une cité viticole franconienne.",
    "support": "Explorez la vieille ville, le pont, les tours et les quais sur la carte Europe Explorer.",
    "cta": "Découvrir Kitzingen sur la carte",
    "storyTitle": "Une ville façonnée par le Main et son vieux pont",
    "story": "Kitzingen se situe sur le Main, en Basse-Franconie, au cœur des vignobles franconiens. Son histoire remonte à un monastère bénédictin que, selon la tradition, Hadeloga fonda vers 745 et qui est mentionné pour la première fois en 748. Le bourg apparaît sous le nom de « villa Kitzingen » en 1040 et devient au Moyen Âge une place de marché importante. Le Vieux Pont sur le Main, cité pour la première fois en 1300, fut construit par les habitants eux-mêmes ; pendant des siècles, il relia les deux rives et reste l’un des emblèmes de la ville. Sur la place se dresse l’hôtel de ville Renaissance de 1561–1563, près du Marktturm haut de 39 mètres. À la lisière du centre ancien se trouve le Falterturm, vestige des fortifications dont la toiture penchée est remarquable.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Vieux Pont figure dans les armoiries de Kitzingen et possède des origines médiévales.",
    "alt": "Vieux pont historique Alte Mainbrücke sur le Main à Kitzingen",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bassa Franconia",
    "country": "Germania",
    "title": "Kitzingen – antico ponte sul Meno, municipio rinascimentale e tradizione vinicola | Europe Explorer",
    "description": "Scopri Kitzingen sul Meno: antico ponte, municipio rinascimentale, Marktturm, torre inclinata Falterturm e cultura vinicola francone.",
    "kicker": "Bassa Franconia · città storica del commercio del vino sul Meno",
    "lead": "Kitzingen unisce un ponte medievale sul fiume, vicoli a graticcio e un municipio rinascimentale nel cuore della tradizione vinicola francone.",
    "support": "Esplora il centro storico, il ponte, le torri e il lungofiume sulla mappa Europe Explorer.",
    "cta": "Scopri Kitzingen sulla mappa",
    "storyTitle": "Una città tra il Meno e il suo antico ponte",
    "story": "Kitzingen sorge sul Meno, nella Bassa Franconia, tra i vigneti della regione vinicola francone. La sua storia risale a un monastero benedettino che, secondo la tradizione, Hadeloga fondò intorno al 745 e che è documentato per la prima volta nel 748. L’insediamento compare come “villa Kitzingen” nel 1040 e nel Medioevo si sviluppò come importante centro di mercato. L’antico ponte sul Meno, citato per la prima volta nel 1300, fu costruito dagli stessi cittadini; per secoli collegò le due rive e resta una delle immagini simbolo della città. Sulla piazza si affaccia il municipio rinascimentale del 1561–1563, accanto al Marktturm alto 39 metri. Ai margini del centro storico svetta il Falterturm, torre delle antiche fortificazioni con la caratteristica copertura inclinata.",
    "factLabel": "Lo sapevi?",
    "fact": "L’antico ponte sul Meno compare nello stemma cittadino e ha origini medievali.",
    "alt": "Storico ponte Alte Mainbrücke sul Meno a Kitzingen",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Neder-Franken",
    "country": "Duitsland",
    "title": "Kitzingen – oude Mainbrug, renaissance-stadhuis en wijntraditie | Europe Explorer",
    "description": "Ontdek Kitzingen aan de Main met de Alte Mainbrücke, het renaissance-stadhuis, Marktturm, scheve Falterturm en Frankische wijncultuur.",
    "kicker": "Neder-Franken · historische wijnhandelsstad aan de Main",
    "lead": "Kitzingen combineert een middeleeuwse rivierbrug, vakwerkstraatjes en een renaissance-stadhuis met de sfeer van een Frankische wijnstad.",
    "support": "Verken de oude stad, brug, torens en rivierpromenade rechtstreeks op de Europe Explorer-kaart.",
    "cta": "Ontdek Kitzingen op de kaart",
    "storyTitle": "Een stad gevormd door de Main en de oude brug",
    "story": "Kitzingen ligt aan de Main in Neder-Franken, midden in het Frankische wijnland. De geschiedenis gaat terug tot een benedictijnenklooster dat volgens de overlevering rond 745 door Hadeloga werd gesticht en in 748 voor het eerst schriftelijk wordt vermeld. De nederzetting verschijnt in 1040 als „villa Kitzingen” en groeide in de middeleeuwen uit tot een belangrijke marktplaats. De Alte Mainbrücke, voor het eerst genoemd in 1300, werd door de inwoners zelf gebouwd; eeuwenlang verbond zij beide oevers en blijft ze een herkenbaar stadsbeeld. Aan het marktplein staat het renaissance-stadhuis uit 1561–1563 naast de 39 meter hoge Marktturm. Aan de rand van de oude stad staat de Falterturm, een verdedigingstoren met een opvallend scheef dak.",
    "factLabel": "Wist je dat?",
    "fact": "De Alte Mainbrücke staat in het stadswapen van Kitzingen en heeft middeleeuwse oorsprong.",
    "alt": "Historische Alte Mainbrücke over de Main in Kitzingen",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequest({request}) {
 const url=new URL(request.url),lang=url.pathname.split('/')[1]
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404})
 const t=T[lang],canonical=SITE+'/'+lang+SLUG
 const alts=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'
 const languages=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('')
 const ld=[{'@context':'https://schema.org','@type':'City',name:'Kitzingen',description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Kitzingen',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script><style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#101c2b;color:#e9edf0;font:16px/1.6 system-ui,sans-serif}.shell{max-width:1500px;margin:auto}.topbar{padding:20px 5%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #293b4c}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:2px}.languages{display:flex;gap:8px;flex-wrap:wrap}.languages a{color:#9aabb7;text-decoration:none;font:11px monospace;padding:6px}.languages .active{color:#f2a65a}.hero{padding:44px 7%;background:linear-gradient(120deg,#142334,#20394d)}.crumb{color:#f2a65a;font:11px monospace;margin-bottom:20px}.crumb a{color:inherit}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:38px;align-items:center}.kicker{color:#9aabb7;font:11px monospace;text-transform:uppercase;letter-spacing:1px}.hero h1{font-size:clamp(42px,6vw,74px);line-height:1.05;margin:18px 0;color:#f4f1e9}.lead{font-size:20px;line-height:1.65}.map-support{color:#e3ad72;line-height:1.6}.cta{display:inline-block;margin-top:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;min-height:52px}.photo{display:block;width:100%;height:auto;max-height:none;object-fit:contain}.photo-credit{font-size:12px;color:#aab8c2;margin-top:8px}.photo-credit a{color:#e3ad72}.story{max-width:1000px;margin:auto;padding:55px 25px}.story h2{font-size:30px;color:#f4f1e9}.story p{line-height:1.9;color:#b9c6cf}.fact{margin-top:24px;padding:20px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f}.discovery{padding:35px 5%}.foot{padding:25px 5%;border-top:1px solid #293b4c;color:#81919d}.foot a{color:#c4d0d7}@media(max-width:800px){.hero{padding:32px 22px}.hero-grid{grid-template-columns:1fr;gap:22px}.cta{display:block;text-align:center}.story{padding:35px 22px}.topbar{flex-direction:column;gap:18px}.photo{width:100%}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languages}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> · <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> · <span aria-current="page">Kitzingen</span></nav><div class="hero-grid"><div><div class="kicker">${esc(t.kicker)}</div><h1>Kitzingen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><div><img class="hero-photo photo" src="${PHOTO.src}" alt="${esc(t.alt)}" width="600" height="800" fetchpriority="high"><p class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></p></div></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section><section class="discovery">${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
export async function onRequestGet({params}) { return onRequest({request:new Request('https://europe-explorer.org/'+params.lang+SLUG)}) }
