import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/ueberlingen'
const DESTINATION_ID='de-ueberlingen'
const CENTER={lat:'47.76735',lon:'9.16276',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Überlingen_-_Altstadt_-_Ansicht_vom_Garten_des_Städtischen_Museums.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Überlingen_-_Altstadt_-_Ansicht_vom_Garten_des_Städtischen_Museums.jpg","author":"Roman Eisele","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Überlingen – historické město, zahrady a Bodamské jezero | Europe Explorer",
    "description": "Objevte Überlingen: gotický Münster sv. Mikuláše, středověké hradby, historickou radnici, zahrady a dlouhou promenádu u Bodamského jezera.",
    "kicker": "Bádensko-Württembersko · Bodamské jezero",
    "lead": "Bývalé svobodné říšské město spojuje gotické památky, středověké hradby, zahrady a živou promenádu na severním břehu Bodamského jezera.",
    "support": "Prozkoumejte Münster, historické centrum, městské hradby i jezerní promenádu na mapě Europe Exploreru.",
    "cta": "Objevit Überlingen na mapě",
    "storyTitle": "Říšské město mezi hradbami a jezerem",
    "factLabel": "Věděli jste?",
    "fact": "Überlingen získalo tržní právo kolem roku 1180 a později se stalo svobodným říšským městem.",
    "imageAlt": "Historické centrum Überlingenu s gotickým Münsterem sv. Mikuláše, pohled ze zahrady městského muzea",
    "back": "Zpět na Německo",
    "story": "Überlingen se připomíná už roku 773, kdy se v listině objevuje pod jménem Iburinga jako franský správní bod spojený s klášterem sv. Gallena. Kolem roku 1180 získalo tržní právo a díky poloze na severním břehu Bodamského jezera se rozvinulo v přístavní a obchodní město. Později se stalo svobodným říšským městem, jehož prosperitu dodnes vyprávějí patricijské domy, radnice s pozdně gotickým sálem a Greth, někdejší obchodní a obilní dům. Dominantou je pětilodní gotický Münster sv. Mikuláše, budovaný od roku 1350 a dokončený v 16. století; jeho monumentální oltář vytvořil Jörg Zürn se svou dílnou. Středověké hradby, věže a zelené příkopy lemují staré město, zatímco promenáda otevírá výhled na jezero. Stadtgarten a další zahrady připomínají tradici lázeňského města."
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Überlingen – historische Reichsstadt und Gartenstadt am Bodensee | Europe Explorer",
    "description": "Entdecke Überlingen mit dem gotischen Münster St. Nikolaus, mittelalterlichen Stadtmauern, Gärten und der langen Bodensee-Promenade.",
    "kicker": "Baden-Württemberg · Bodensee",
    "lead": "Die ehemalige Freie Reichsstadt verbindet gotische Baukunst, mittelalterliche Befestigungen, Gärten und eine lebendige Uferpromenade am Bodensee.",
    "support": "Entdecke Münster, Altstadt, Stadtmauern und Seepromenade auf der Europe-Explorer-Karte.",
    "cta": "Überlingen auf der Karte entdecken",
    "storyTitle": "Reichsstadt zwischen Mauern und See",
    "factLabel": "Schon gewusst?",
    "fact": "Überlingen erhielt um 1180 das Marktrecht und wurde später Freie Reichsstadt.",
    "imageAlt": "Historische Altstadt von Überlingen mit dem gotischen Münster St. Nikolaus, Blick aus dem Museumsgarten",
    "back": "Zurück zu Deutschland",
    "story": "Überlingen erscheint bereits 773 unter dem Namen Iburinga in einer Urkunde als fränkischer Verwaltungssitz im Zusammenhang mit dem Kloster St. Gallen. Um 1180 erhielt der Ort das Marktrecht und entwickelte sich dank seiner Lage am Nordufer des Bodensees zu einem Handels- und Hafenplatz. Wahrzeichen ist das fünfschiffige gotische Münster St. Nikolaus, dessen Bau 1350 begann und im 16. Jahrhundert vollendet wurde. Der monumentale Hochaltar entstand 1613 bis 1616 in der Werkstatt des Bildhauers Jörg Zürn. Mittelalterliche Mauern, Wehrtürme und begrünte Stadtgräben umschließen die Altstadt, während die Uferpromenade den Blick über den See öffnet. Stadtgarten und weitere Anlagen erinnern an Überlingens Kurtradition und ergänzen die historische Kulisse um viel Grün."
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Überlingen – historic lakeside town and garden city | Europe Explorer",
    "description": "Discover Überlingen’s Gothic Minster of St Nicholas, medieval walls, historic old town, gardens and Lake Constance promenade.",
    "kicker": "Baden-Württemberg · Lake Constance",
    "lead": "This former Free Imperial City blends Gothic landmarks, medieval fortifications, leafy gardens and a lively waterfront on Lake Constance.",
    "support": "Explore the Minster, old town, historic walls and lakeside promenade on the Europe Explorer map.",
    "cta": "Explore Überlingen on the map",
    "storyTitle": "An imperial town between walls and water",
    "factLabel": "Did you know?",
    "fact": "Überlingen received market rights around 1180 and later became a Free Imperial City.",
    "imageAlt": "Historic centre of Überlingen with the Gothic Minster of St Nicholas, viewed from the town museum garden",
    "back": "Back to Germany",
    "story": "Überlingen appears in a document as early as 773, under the name Iburinga, as a Frankish administrative settlement connected with the monastery of St Gall. Around 1180 it received market rights and grew into a trading and harbour town thanks to its position on the northern shore of Lake Constance. The landmark is the five-aisled Gothic Minster of St Nicholas, begun in 1350 and completed in the sixteenth century. Its monumental high altar was created by sculptor Jörg Zürn and his workshop between 1613 and 1616. Medieval walls, defensive towers and leafy moats frame the old town, while the lakeside promenade opens views across the water. Gardens and green spaces recall the town’s spa tradition and add a softer side to its historic character."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Überlingen – ciudad histórica y jardín junto al lago de Constanza | Europe Explorer",
    "description": "Descubre el Münster gótico de San Nicolás, las murallas medievales, el casco antiguo, los jardines y el paseo junto al lago de Constanza.",
    "kicker": "Baden-Wurtemberg · Lago de Constanza",
    "lead": "Esta antigua ciudad imperial libre combina arquitectura gótica, defensas medievales, jardines y un animado paseo junto al lago de Constanza.",
    "support": "Explora el Münster, el casco antiguo, las murallas y el paseo lacustre en el mapa de Europe Explorer.",
    "cta": "Explorar Überlingen en el mapa",
    "storyTitle": "Una ciudad imperial entre murallas y lago",
    "factLabel": "¿Sabías que…?",
    "fact": "Überlingen obtuvo derechos de mercado hacia 1180 y más tarde fue ciudad imperial libre.",
    "imageAlt": "Centro histórico de Überlingen con el Münster gótico de San Nicolás, visto desde el jardín del museo municipal",
    "back": "Volver a Alemania",
    "story": "Überlingen aparece ya en un documento de 773 con el nombre de Iburinga, como centro administrativo franco vinculado al monasterio de San Galo. Hacia 1180 obtuvo derechos de mercado y, gracias a su posición en la orilla norte del lago de Constanza, creció como puerto y lugar de comercio. Su emblema es la basílica gótica de cinco naves de San Nicolás, cuya construcción comenzó en 1350 y concluyó en el siglo XVI. El monumental retablo mayor fue creado por el escultor Jörg Zürn y su taller entre 1613 y 1616. Murallas medievales, torres defensivas y fosos verdes rodean el casco antiguo, mientras el paseo junto al lago abre vistas sobre el agua. Los jardines recuerdan la tradición termal y aportan un carácter verde a la ciudad histórica."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Überlingen – ville historique et jardins au bord du lac de Constance | Europe Explorer",
    "description": "Découvrez le Münster gothique Saint-Nicolas, les remparts médiévaux, la vieille ville, les jardins et la promenade du lac de Constance.",
    "kicker": "Bade-Wurtemberg · Lac de Constance",
    "lead": "Cette ancienne ville libre d’Empire réunit architecture gothique, fortifications médiévales, jardins et promenade animée au bord du lac de Constance.",
    "support": "Explorez le Münster, la vieille ville, les remparts et la promenade sur la carte Europe Explorer.",
    "cta": "Explorer Überlingen sur la carte",
    "storyTitle": "Une ville impériale entre remparts et lac",
    "factLabel": "Le saviez-vous ?",
    "fact": "Überlingen obtint le droit de marché vers 1180 avant de devenir une ville libre d’Empire.",
    "imageAlt": "Centre historique d’Überlingen et Münster gothique Saint-Nicolas, vus depuis le jardin du musée municipal",
    "back": "Retour en Allemagne",
    "story": "Überlingen est mentionnée dès 773 sous le nom d’Iburinga dans un document qui la présente comme un centre administratif franc lié à l’abbaye de Saint-Gall. Vers 1180, elle obtient le droit de marché et se développe en port et place commerciale grâce à sa situation sur la rive nord du lac de Constance. Son emblème est la basilique gothique à cinq nefs Saint-Nicolas, commencée en 1350 et achevée au XVIe siècle. Le monumental maître-autel fut réalisé par le sculpteur Jörg Zürn et son atelier entre 1613 et 1616. Remparts médiévaux, tours défensives et fossés verdoyants entourent la vieille ville, tandis que la promenade au bord du lac ouvre de belles perspectives sur l’eau. Les jardins rappellent la tradition thermale et ajoutent une note végétale au patrimoine urbain."
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Überlingen – città storica e giardini sul lago di Costanza | Europe Explorer",
    "description": "Scopri il Münster gotico di San Nicola, le mura medievali, il centro storico, i giardini e la passeggiata sul lago di Costanza.",
    "kicker": "Baden-Württemberg · Lago di Costanza",
    "lead": "Questa antica città libera dell’Impero unisce architettura gotica, fortificazioni medievali, giardini e una vivace passeggiata sul lago di Costanza.",
    "support": "Esplora il Münster, il centro storico, le mura e il lungolago sulla mappa Europe Explorer.",
    "cta": "Esplora Überlingen sulla mappa",
    "storyTitle": "Una città imperiale tra mura e lago",
    "factLabel": "Lo sapevi?",
    "fact": "Überlingen ottenne il diritto di mercato intorno al 1180 e in seguito divenne città libera dell’Impero.",
    "imageAlt": "Centro storico di Überlingen con il Münster gotico di San Nicola, visto dal giardino del museo cittadino",
    "back": "Torna in Germania",
    "story": "Überlingen compare già in un documento del 773 con il nome Iburinga, come centro amministrativo franco legato al monastero di San Gallo. Intorno al 1180 ottenne il diritto di mercato e, grazie alla posizione sulla riva settentrionale del lago di Costanza, si sviluppò come porto e centro commerciale. Il simbolo cittadino è il Münster gotico di San Nicola, basilica a cinque navate iniziata nel 1350 e completata nel XVI secolo. Il monumentale altare maggiore fu realizzato dallo scultore Jörg Zürn e dalla sua bottega tra il 1613 e il 1616. Mura medievali, torri difensive e fossati verdi racchiudono il centro storico, mentre la passeggiata sul lago apre lo sguardo sull’acqua. I giardini ricordano la tradizione termale e aggiungono un carattere verde al centro storico."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Überlingen – historische stad en tuinen aan de Bodensee | Europe Explorer",
    "description": "Ontdek de gotische Münster St. Nikolaus, middeleeuwse stadsmuren, de oude binnenstad, tuinen en de promenade langs de Bodensee.",
    "kicker": "Baden-Württemberg · Bodensee",
    "lead": "Deze voormalige Vrije Rijksstad combineert gotische architectuur, middeleeuwse vestingwerken, groene tuinen en een levendige promenade aan de Bodensee.",
    "support": "Verken de Münster, oude stad, stadsmuren en promenade op de Europe Explorer-kaart.",
    "cta": "Ontdek Überlingen op de kaart",
    "storyTitle": "Een rijksstad tussen muren en meer",
    "factLabel": "Wist je dat?",
    "fact": "Überlingen kreeg rond 1180 marktrechten en werd later een Vrije Rijksstad.",
    "imageAlt": "Historische binnenstad van Überlingen met de gotische Münster St. Nikolaus, gezien vanuit de museumtuin",
    "back": "Terug naar Duitsland",
    "story": "Überlingen wordt al in 773 genoemd in een oorkonde, onder de naam Iburinga, als Frankische bestuursplaats die verbonden was met het klooster Sankt Gallen. Rond 1180 kreeg de plaats marktrechten en groeide dankzij de ligging aan de noordelijke oever van de Bodensee uit tot handels- en havenstad. Het herkenningspunt is de vijfbeukige gotische Münster St. Nikolaus, waarvan de bouw in 1350 begon en in de zestiende eeuw werd voltooid. Het monumentale hoogaltaar werd tussen 1613 en 1616 gemaakt door beeldhouwer Jörg Zürn en zijn werkplaats. Middeleeuwse muren, verdedigingstorens en groene stadsgrachten omsluiten de oude stad, terwijl de promenade uitzicht over het meer biedt. Tuinen herinneren aan de kuurtraditie en geven het historische centrum een groene uitstraling."
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Überlingen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Überlingen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Überlingen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.story{padding-top:42px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE EXPLORER<span class="brand-light">/ PLACES</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Überlingen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="1200" fetchpriority="high"><figcaption class="photo-credit">Foto: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · ${esc(PHOTO.author)} · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}<footer class="foot"><span>EUROPE EXPLORER · DESTINATION GUIDE</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></main></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=3600'}})}
