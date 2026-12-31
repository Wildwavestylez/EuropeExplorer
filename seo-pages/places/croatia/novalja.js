import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/croatia/novalja',DESTINATION_ID='hr-novalja',CENTER={lat:'44.5565',lon:'14.8828',zoom:'16'},SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Novalja_Hafen.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Novalja_Hafen.jpg',author:'Palauenc05',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "title": "Novalja | Europe Explorer",
    "description": "Objevte Novalju na ostrově Pag: historické přístavní město, římský podzemní akvadukt Talijanova buža a pláž Zrće.",
    "kicker": "Přístavní město na severozápadním pobřeží ostrova Pag",
    "lead": "Novalja leží v široké zátoce na severozápadě ostrova Pag. Kromě přístavu a pláží nabízí starší městské jádro, archeologické stopy římského osídlení i krajinu kamenitého ostrova.",
    "support": "Na mapě najděte historické centrum Novalji, římský akvadukt Talijanova buža, zátoku Caska a pláž Zrće.",
    "cta": "Prozkoumat Novalju na mapě",
    "storyTitle": "Římský akvadukt, přístav a krajina ostrova Pag",
    "story": "Novalja je hlavním městským centrem severozápadní části ostrova Pag. Její přístavní poloha v chráněné zátoce dlouhodobě spojovala ostrovní osady s pevninou a okolními ostrovy. Výjimečnou památkou je Talijanova buža, zachovaný úsek římského podzemního akvaduktu vytesaného do skály, který přiváděl vodu do někdejšího sídla. Archeologické nálezy v okolí, zejména u zátoky Caska, připomínají starověké osídlení a proměny pobřeží. Dnešní Novalja spojuje každodenní život přístavního města s koupáním, lodními výlety a blízkými plážemi; známá Zrće leží východně od centra. Vnitrozemí ostrova pak ukazuje typickou kamenitou krajinu Pagu, suché zídky a středomořskou vegetaci.",
    "factLabel": "Věděli jste?",
    "fact": "Talijanova buža je římský podzemní akvadukt, který přiváděl vodu do starověké Novalji.",
    "imageAlt": "Přístav a nábřeží Novalji na ostrově Pag",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "title": "Novalja | Europe Explorer",
    "description": "Entdecken Sie Novalja auf der Insel Pag: Hafenstadt, römischer unterirdischer Aquädukt Talijanova buža und Strand Zrće.",
    "kicker": "Hafenstadt an der Nordwestküste der Insel Pag",
    "lead": "Novalja liegt an einer weiten Bucht im Nordwesten der Insel Pag. Neben Hafen und Stränden bietet sie einen älteren Stadtkern, archäologische Spuren der Römerzeit und die steinige Insellandschaft.",
    "support": "Entdecken Sie auf der Karte die Altstadt von Novalja, den römischen Aquädukt Talijanova buža, die Bucht Caska und den Strand Zrće.",
    "cta": "Novalja auf der Karte entdecken",
    "storyTitle": "Römischer Aquädukt, Hafen und die Landschaft von Pag",
    "story": "Novalja ist das wichtigste städtische Zentrum im Nordwesten der Insel Pag. Die Lage am geschützten Hafen verband die Insel seit Langem mit dem Festland und den Nachbarinseln. Ein außergewöhnliches Denkmal ist Talijanova buža, ein erhaltener Abschnitt eines römischen unterirdischen Aquädukts, der in den Fels gehauen wurde und die antike Siedlung mit Wasser versorgte. Archäologische Funde in der Umgebung, besonders an der Bucht Caska, erinnern an die antike Besiedlung und die Veränderungen der Küste. Heute verbindet Novalja den Alltag einer Hafenstadt mit Baden, Bootsausflügen und nahe gelegenen Stränden; der bekannte Strand Zrće liegt östlich des Zentrums. Im Inselinneren prägen Felslandschaften, Trockensteinmauern und mediterrane Vegetation das Bild.",
    "factLabel": "Schon gewusst?",
    "fact": "Talijanova buža ist ein römischer unterirdischer Aquädukt, der das antike Novalja mit Wasser versorgte.",
    "imageAlt": "Der Hafen und die Uferpromenade von Novalja auf der Insel Pag",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "title": "Novalja | Europe Explorer",
    "description": "Explore Novalja on Pag Island: a historic harbour town, the Roman underground aqueduct Talijanova buža and Zrće Beach.",
    "kicker": "Harbour town on the north-west coast of Pag Island",
    "lead": "Novalja sits beside a broad bay on the north-western side of Pag. Beyond its harbour and beaches, the town has an older centre, traces of Roman settlement and the island’s distinctive rocky landscape.",
    "support": "Find Novalja’s historic centre, the Roman aqueduct Talijanova buža, Caska Bay and Zrće Beach on the map.",
    "cta": "Explore Novalja on the map",
    "storyTitle": "A Roman aqueduct, a harbour and the landscapes of Pag",
    "story": "Novalja is the main urban centre in the north-west of Pag Island. Its sheltered harbour has long connected island communities with the mainland and neighbouring islands. One of its most remarkable remains is Talijanova buža, a surviving section of a Roman underground aqueduct cut through the rock to bring water to the ancient settlement. Archaeological finds nearby, especially around Caska Bay, point to earlier coastal communities and the changing shoreline. Modern Novalja combines the everyday rhythm of a working harbour town with swimming, boat trips and nearby beaches; the well-known Zrće beach lies east of the centre. Inland, Pag reveals its characteristic stony terrain, dry-stone walls and Mediterranean vegetation.",
    "factLabel": "Did you know?",
    "fact": "Talijanova buža is a Roman underground aqueduct that once supplied water to ancient Novalja.",
    "imageAlt": "The harbour and waterfront of Novalja on Pag Island",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "title": "Novalja | Europe Explorer",
    "description": "Descubre Novalja en la isla de Pag: ciudad portuaria histórica, acueducto romano subterráneo Talijanova buža y playa Zrće.",
    "kicker": "Ciudad portuaria en la costa noroeste de la isla de Pag",
    "lead": "Novalja se extiende junto a una amplia bahía en el noroeste de Pag. Además del puerto y las playas, conserva un núcleo urbano antiguo, huellas arqueológicas romanas y el paisaje rocoso característico de la isla.",
    "support": "Localiza en el mapa el centro histórico de Novalja, el acueducto romano Talijanova buža, la bahía de Caska y la playa Zrće.",
    "cta": "Explorar Novalja en el mapa",
    "storyTitle": "Un acueducto romano, un puerto y los paisajes de Pag",
    "story": "Novalja es el principal núcleo urbano del noroeste de la isla de Pag. Su puerto protegido ha conectado durante siglos las comunidades insulares con el continente y las islas vecinas. Uno de sus vestigios más singulares es Talijanova buža, un tramo conservado de un acueducto romano subterráneo excavado en la roca para llevar agua al asentamiento antiguo. Los hallazgos arqueológicos de los alrededores, especialmente en la bahía de Caska, recuerdan la ocupación antigua y los cambios de la costa. La Novalja actual combina la vida cotidiana de una ciudad portuaria con el baño, las excursiones en barco y las playas cercanas; la conocida playa Zrće se encuentra al este del centro. En el interior aparecen el terreno pedregoso, los muros de piedra seca y la vegetación mediterránea propios de Pag.",
    "factLabel": "¿Sabías que…?",
    "fact": "Talijanova buža es un acueducto romano subterráneo que abastecía de agua a la antigua Novalja.",
    "imageAlt": "El puerto y el paseo marítimo de Novalja en la isla de Pag",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "title": "Novalja | Europe Explorer",
    "description": "Découvrez Novalja sur l’île de Pag : ville portuaire historique, aqueduc romain souterrain Talijanova buža et plage de Zrće.",
    "kicker": "Ville portuaire sur la côte nord-ouest de l’île de Pag",
    "lead": "Novalja s’étend au bord d’une large baie au nord-ouest de Pag. Au-delà du port et des plages, elle possède un ancien centre-ville, des traces archéologiques romaines et les paysages rocheux caractéristiques de l’île.",
    "support": "Repérez sur la carte le centre historique de Novalja, l’aqueduc romain Talijanova buža, la baie de Caska et la plage de Zrće.",
    "cta": "Explorer Novalja sur la carte",
    "storyTitle": "Un aqueduc romain, un port et les paysages de Pag",
    "story": "Novalja est le principal centre urbain du nord-ouest de l’île de Pag. Son port abrité relie depuis longtemps les communautés insulaires au continent et aux îles voisines. L’un de ses vestiges les plus remarquables est Talijanova buža, une section conservée d’un aqueduc romain souterrain creusé dans la roche pour alimenter l’ancien établissement en eau. Les découvertes archéologiques des environs, notamment dans la baie de Caska, témoignent de l’occupation antique et de l’évolution du littoral. Aujourd’hui, Novalja associe la vie quotidienne d’une ville portuaire à la baignade, aux excursions en bateau et aux plages voisines ; la célèbre plage de Zrće se trouve à l’est du centre. À l’intérieur de l’île dominent les terrains pierreux, les murs en pierres sèches et la végétation méditerranéenne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Talijanova buža est un aqueduc romain souterrain qui alimentait en eau l’ancienne Novalja.",
    "imageAlt": "Le port et le front de mer de Novalja sur l’île de Pag",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "title": "Novalja | Europe Explorer",
    "description": "Scopri Novalja sull’isola di Pag: città portuale storica, acquedotto romano sotterraneo Talijanova buža e spiaggia di Zrće.",
    "kicker": "Città portuale sulla costa nord-occidentale dell’isola di Pag",
    "lead": "Novalja si affaccia su un’ampia baia nella parte nord-occidentale di Pag. Oltre al porto e alle spiagge, conserva un nucleo più antico, tracce archeologiche romane e il caratteristico paesaggio roccioso dell’isola.",
    "support": "Trova sulla mappa il centro storico di Novalja, l’acquedotto romano Talijanova buža, la baia di Caska e la spiaggia di Zrće.",
    "cta": "Esplora Novalja sulla mappa",
    "storyTitle": "Un acquedotto romano, un porto e i paesaggi di Pag",
    "story": "Novalja è il principale centro urbano della parte nord-occidentale dell’isola di Pag. Il suo porto riparato collega da secoli le comunità insulari alla terraferma e alle isole vicine. Una delle testimonianze più importanti è Talijanova buža, un tratto conservato di acquedotto romano sotterraneo scavato nella roccia per portare acqua all’antico insediamento. I reperti archeologici dei dintorni, soprattutto nella baia di Caska, ricordano la presenza antica e i cambiamenti della costa. La Novalja di oggi unisce la vita quotidiana di una città portuale a bagni, escursioni in barca e spiagge vicine; la nota spiaggia di Zrće si trova a est del centro. Nell’entroterra si incontrano il terreno pietroso, i muretti a secco e la vegetazione mediterranea tipici di Pag.",
    "factLabel": "Lo sapevi?",
    "fact": "Talijanova buža è un acquedotto romano sotterraneo che riforniva d’acqua l’antica Novalja.",
    "imageAlt": "Il porto e il lungomare di Novalja sull’isola di Pag",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "title": "Novalja | Europe Explorer",
    "description": "Ontdek Novalja op het eiland Pag: historische havenstad, het Romeinse ondergrondse aquaduct Talijanova buža en het strand Zrće.",
    "kicker": "Havenstad aan de noordwestkust van het eiland Pag",
    "lead": "Novalja ligt aan een brede baai in het noordwesten van Pag. Naast de haven en stranden heeft de stad een ouder centrum, archeologische sporen uit de Romeinse tijd en het kenmerkende rotsachtige landschap van het eiland.",
    "support": "Bekijk op de kaart het historische centrum van Novalja, het Romeinse aquaduct Talijanova buža, de baai van Caska en het strand Zrće.",
    "cta": "Ontdek Novalja op de kaart",
    "storyTitle": "Een Romeins aquaduct, een haven en het landschap van Pag",
    "story": "Novalja is het belangrijkste stedelijke centrum in het noordwesten van het eiland Pag. De beschutte haven verbindt eilandgemeenschappen al eeuwen met het vasteland en naburige eilanden. Een bijzonder overblijfsel is Talijanova buža, een bewaard deel van een Romeins ondergronds aquaduct dat in de rots werd uitgehouwen om de oude nederzetting van water te voorzien. Archeologische vondsten in de omgeving, vooral bij de baai van Caska, herinneren aan de oude bewoning en de veranderende kustlijn. Het huidige Novalja combineert het dagelijkse leven van een havenstad met zwemmen, boottochten en nabijgelegen stranden; het bekende strand Zrće ligt ten oosten van het centrum. In het binnenland bepalen rotsachtige grond, droge stenen muurtjes en mediterrane begroeiing het landschap.",
    "factLabel": "Wist je dat?",
    "fact": "Talijanova buža is een Romeins ondergronds aquaduct dat het oude Novalja van water voorzag.",
    "imageAlt": "De haven en boulevard van Novalja op het eiland Pag",
    "back": "Terug naar Europe Explorer"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a href="/'+l+SLUG+'" hreflang="'+l+'" lang="'+l+'"'+(l===lang?' aria-current="page" class="active"':'')+'>'+l.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City','name':'Novalja','alternateName':['Novalja'],'containedInPlace':{'@type':'AdministrativeArea','name':'Lika-Senj County, Croatia'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'description':t.description,'url':canonical,'image':PHOTO.src},{'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Novalja','item':canonical}]}];const breadcrumb='<div class="crumb"><div class="eyebrow">'+esc(t.country)+' · <span aria-current="page">Novalja</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Novalja</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5983" height="3832" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
