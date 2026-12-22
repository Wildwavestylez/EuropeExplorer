import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/donaueschingen'
const DESTINATION_ID='de-donaueschingen'
const CENTER={lat:'47.9520',lon:'8.5032',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Donaueschingen-Schloss-2003-gje.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Donaueschingen-Schloss-2003-gje.jpg","author":"Gerd Eichmann","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Donaueschingen – pramen Dunaje a knížecí rezidence | Europe Explorer",
    "description": "Objevte Donaueschingen, historické sídlo Fürstenbergů se symbolickým pramenem Dunaje, zámeckým parkem, kostelem sv. Jana a kulturní tradicí.",
    "kicker": "Bádensko-Württembersko · město u zrodu Dunaje",
    "lead": "Donaueschingen vypráví příběh řeky, která spojuje velkou část Evropy. U Fürstenberského zámku leží slavný symbolický pramen Dunaje, kolem nějž se rozvíjela knížecí rezidence, park i kulturní život města.",
    "support": "Prozkoumejte pramen Dunaje, zámek Fürstenbergů, kostel sv. Jana a historické centrum na mapě Europe Exploreru.",
    "cta": "Objevit Donaueschingen na mapě",
    "storyTitle": "Město, kde začíná příběh Dunaje",
    "factLabel": "Věděli jste?",
    "fact": "Město je písemně doloženo už roku 889 a městská práva získalo roku 1810.",
    "imageAlt": "Historický Fürstenberský zámek v Donaueschingenu",
    "back": "Zpět na Německo",
    "story": "Donaueschingen je známý jako symbolické místo zrodu Dunaje, ale jeho příběh je také příběhem šlechtické rezidence a krajiny Baar. Osada Eschingen se v písemných pramenech objevuje už roku 889; význam města výrazně vzrostl, když kníže Josef Vilém Ernst z Fürstenbergu roku 1723 přenesl svou rezidenci ze Stühlingenu právě sem. Donaueschingen se stal centrem knížectví Fürstenbergů a městská práva získal až roku 1810. V zámeckém parku mezi kostelem svatého Jana a zámkem leží slavná Donauquelle, uměle upravený krasový pramen. Jeho dnešní kamenné ohrazení vzniklo roku 1875 a sousoší Matky Baar od Adolfa Heera z roku 1895 představuje krajinu, která ukazuje mladé Dunaji cestu k moři. Skutečné spojení řek nastává o kus dál, kde se Brigach setkává s Bregem. Město tak spojuje geografickou symboliku, knížecí historii, parkové promenády, secesní architekturu i současnou kulturní scénu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Donaueschingen – Donauquelle und fürstliche Residenz | Europe Explorer",
    "description": "Entdecke Donaueschingen, die historische Fürstenberg-Residenz mit der symbolischen Donauquelle, Schlosspark, Stadtkirche St. Johann und Kulturtradition.",
    "kicker": "Baden-Württemberg · Stadt am Ursprung der Donau",
    "lead": "Donaueschingen erzählt die Geschichte eines Flusses, der weite Teile Europas verbindet. Bei Schloss Fürstenberg liegt die berühmte symbolische Donauquelle, um die sich Residenz, Park und kulturelles Leben entwickelten.",
    "support": "Entdecke Donauquelle, Fürstenbergisches Schloss, Stadtkirche St. Johann und Altstadt auf der Europe-Explorer-Karte.",
    "cta": "Donaueschingen auf der Karte entdecken",
    "storyTitle": "Eine Stadt am Anfang der Donaugeschichte",
    "factLabel": "Schon gewusst?",
    "fact": "Eschingen wurde bereits 889 urkundlich erwähnt; Stadtrechte erhielt Donaueschingen 1810.",
    "imageAlt": "Historisches Fürstenbergisches Schloss in Donaueschingen",
    "back": "Zurück nach Deutschland",
    "story": "Donaueschingen gilt als symbolischer Ursprung der Donau, erzählt aber ebenso die Geschichte einer fürstlichen Residenz und der Baarlandschaft. Der Ort Eschingen ist bereits 889 schriftlich belegt; seine Bedeutung wuchs, als Fürst Josef Wilhelm Ernst zu Fürstenberg 1723 seine Residenz von Stühlingen hierher verlegte. Donaueschingen wurde zum Zentrum des Fürstentums Fürstenberg, Stadtrechte erhielt es jedoch erst 1810. Im Schlosspark zwischen der Stadtkirche St. Johann und dem Schloss liegt die berühmte Donauquelle, eine kunstvoll gefasste Karstquelle. Ihre heutige steinerne Einfassung entstand 1875; die Skulpturengruppe Mutter Baar von Adolf Heer aus dem Jahr 1895 zeigt die Landschaft, die der jungen Donau den Weg zum Meer weist. Die eigentliche Vereinigung der Flüsse findet etwas weiter östlich statt, wo Brigach und Breg zusammenkommen. So verbindet die Stadt geografische Symbolik mit fürstlicher Geschichte, Parkspaziergängen, Jugendstilarchitektur und einem lebendigen Kulturleben. Wer hier beginnt, folgt nicht nur einer Quelle, sondern einer europäischen Flussgeschichte."
  },
  "en": {
    "locale": "en_GB",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Donaueschingen – the Danube’s symbolic source and princely town | Europe Explorer",
    "description": "Discover Donaueschingen, the historic Fürstenberg residence with the symbolic Danube spring, palace park, St John’s Church and a rich cultural tradition.",
    "kicker": "Baden-Württemberg · a town at the Danube’s beginning",
    "lead": "Donaueschingen tells the story of a river that links much of Europe. Beside Fürstenberg Palace lies the celebrated symbolic source of the Danube, around which a princely residence, parkland and cultural life took shape.",
    "support": "Explore the Danube spring, Fürstenberg Palace, St John’s Church and the historic centre on the Europe Explorer map.",
    "cta": "Discover Donaueschingen on the map",
    "storyTitle": "A town at the start of the Danube story",
    "factLabel": "Did you know?",
    "fact": "The settlement was recorded as Eschingen in 889; Donaueschingen gained town rights in 1810.",
    "imageAlt": "Historic Fürstenberg Palace in Donaueschingen",
    "back": "Back to Germany",
    "story": "Donaueschingen is celebrated as the symbolic starting point of the Danube, yet its story is also one of a princely residence set in the Baar landscape. Eschingen appears in written records as early as 889; the town’s importance grew when Prince Joseph Wilhelm Ernst of Fürstenberg moved his residence here from Stühlingen in 1723. Donaueschingen became the centre of the Fürstenberg principality, although formal town rights followed only in 1810. In the palace park, between St John’s Church and the castle, stands the famous Donauquelle, an elegantly enclosed karst spring. Its present stone basin dates from 1875, while Adolf Heer’s 1895 sculpture group, Mother Baar, depicts the landscape guiding the young Danube towards the sea. The actual meeting of the rivers lies farther east, where the Brigach joins the Breg. The town therefore brings together geographical symbolism, aristocratic history, leafy park walks, Art Nouveau streets and a lively cultural scene. A visit here is less about a grand river spectacle than discovering how a modest spring became part of a continent-wide story."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Donaueschingen – el origen simbólico del Danubio y ciudad principesca | Europe Explorer",
    "description": "Descubre Donaueschingen, antigua residencia de los Fürstenberg con la fuente simbólica del Danubio, parque del palacio, iglesia de San Juan y cultura.",
    "kicker": "Baden-Wurtemberg · ciudad al comienzo del Danubio",
    "lead": "Donaueschingen cuenta la historia de un río que conecta gran parte de Europa. Junto al palacio de Fürstenberg se encuentra la célebre fuente simbólica del Danubio, alrededor de la cual crecieron la residencia, el parque y la vida cultural.",
    "support": "Explora la fuente del Danubio, el palacio Fürstenberg, la iglesia de San Juan y el centro histórico en el mapa de Europe Explorer.",
    "cta": "Descubrir Donaueschingen en el mapa",
    "storyTitle": "Una ciudad al comienzo de la historia del Danubio",
    "factLabel": "¿Sabías que…?",
    "fact": "Eschingen aparece documentada en 889 y Donaueschingen obtuvo derechos de ciudad en 1810.",
    "imageAlt": "Palacio histórico de Fürstenberg en Donaueschingen",
    "back": "Volver a Alemania",
    "story": "Donaueschingen es conocido como el origen simbólico del Danubio, pero su historia también habla de una residencia principesca en el paisaje de Baar. El asentamiento de Eschingen aparece en documentos desde 889; su importancia aumentó cuando el príncipe Josef Wilhelm Ernst de Fürstenberg trasladó aquí su residencia desde Stühlingen en 1723. Donaueschingen se convirtió en centro del principado de Fürstenberg, aunque no obtuvo derechos urbanos hasta 1810. En el parque del palacio, entre la iglesia de San Juan y el castillo, se encuentra la famosa Donauquelle, una fuente kárstica elegantemente enmarcada. Su actual recinto de piedra data de 1875; el conjunto escultórico Madre Baar, obra de Adolf Heer de 1895, representa el paisaje que guía al joven Danubio hacia el mar. La unión real de los ríos se produce más al este, donde confluyen Brigach y Breg. Así, la ciudad combina simbolismo geográfico, historia aristocrática, paseos por jardines, arquitectura modernista y una activa vida cultural. Aquí no se descubre un gran espectáculo fluvial, sino cómo una fuente modesta llegó a formar parte de la historia de todo un continente."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Donaueschingen – source symbolique du Danube et résidence princière | Europe Explorer",
    "description": "Découvrez Donaueschingen, ancienne résidence des Fürstenberg avec la source symbolique du Danube, le parc du château, l’église Saint-Jean et sa culture.",
    "kicker": "Bade-Wurtemberg · une ville aux débuts du Danube",
    "lead": "Donaueschingen raconte l’histoire d’un fleuve qui relie une grande partie de l’Europe. Près du château des Fürstenberg se trouve la célèbre source symbolique du Danube, autour de laquelle se sont développés résidence, parc et vie culturelle.",
    "support": "Explorez la source du Danube, le château des Fürstenberg, l’église Saint-Jean et le centre historique sur la carte Europe Explorer.",
    "cta": "Découvrir Donaueschingen sur la carte",
    "storyTitle": "Une ville au début de l’histoire du Danube",
    "factLabel": "Le saviez-vous ?",
    "fact": "Eschingen est attestée dès 889 et Donaueschingen obtint le statut de ville en 1810.",
    "imageAlt": "Château historique des Fürstenberg à Donaueschingen",
    "back": "Retour en Allemagne",
    "story": "Donaueschingen est célèbre comme origine symbolique du Danube, mais son histoire est aussi celle d’une résidence princière dans le paysage de la Baar. Le village d’Eschingen apparaît dans les documents dès 889 ; son importance grandit lorsque le prince Josef Wilhelm Ernst de Fürstenberg transféra sa résidence de Stühlingen à Donaueschingen en 1723. La ville devint le centre de la principauté de Fürstenberg, mais ne reçut ses droits urbains qu’en 1810. Dans le parc du château, entre l’église Saint-Jean et le palais, se trouve la Donauquelle, source karstique élégamment aménagée. Son bassin de pierre actuel date de 1875 ; le groupe sculpté Mère Baar, réalisé par Adolf Heer en 1895, représente le paysage guidant le jeune Danube vers la mer. La véritable réunion des cours d’eau se produit plus à l’est, là où la Brigach rejoint la Breg. La ville associe ainsi symbole géographique, histoire aristocratique, promenades dans les jardins, architecture Art nouveau et vie culturelle dynamique. On y découvre moins un grand spectacle fluvial que la manière dont une source discrète est devenue un élément du récit européen."
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Donaueschingen – la sorgente simbolica del Danubio e città principesca | Europe Explorer",
    "description": "Scopri Donaueschingen, antica residenza dei Fürstenberg con la sorgente simbolica del Danubio, il parco del castello, la chiesa di San Giovanni e la cultura.",
    "kicker": "Baden-Württemberg · città all’inizio del Danubio",
    "lead": "Donaueschingen racconta la storia di un fiume che collega gran parte dell’Europa. Accanto al castello dei Fürstenberg si trova la celebre sorgente simbolica del Danubio, attorno alla quale si svilupparono residenza, parco e vita culturale.",
    "support": "Esplora la sorgente del Danubio, il castello Fürstenberg, la chiesa di San Giovanni e il centro storico sulla mappa Europe Explorer.",
    "cta": "Scopri Donaueschingen sulla mappa",
    "storyTitle": "Una città all’inizio della storia del Danubio",
    "factLabel": "Lo sapevi?",
    "fact": "Eschingen è documentata nell’889; Donaueschingen ottenne i diritti di città nel 1810.",
    "imageAlt": "Storico castello dei Fürstenberg a Donaueschingen",
    "back": "Torna in Germania",
    "story": "Donaueschingen è celebre come origine simbolica del Danubio, ma la sua storia è anche quella di una residenza principesca nel paesaggio della Baar. L’insediamento di Eschingen compare nei documenti già nell’889; la sua importanza crebbe quando il principe Josef Wilhelm Ernst von Fürstenberg trasferì qui la residenza da Stühlingen nel 1723. Donaueschingen divenne il centro del principato Fürstenberg, ma ricevette i diritti cittadini soltanto nel 1810. Nel parco del castello, tra la chiesa di San Giovanni e il palazzo, si trova la famosa Donauquelle, una sorgente carsica elegantemente racchiusa. L’attuale vasca in pietra risale al 1875; il gruppo scultoreo Madre Baar, realizzato da Adolf Heer nel 1895, rappresenta il paesaggio che indica al giovane Danubio la strada verso il mare. La confluenza reale dei fiumi si trova più a est, dove Brigach e Breg si uniscono. La città combina così simbolismo geografico, storia aristocratica, passeggiate nel parco, architettura liberty e una vivace scena culturale. Qui si scopre come una piccola sorgente sia diventata parte di una storia europea."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Donaueschingen – symbolische Donaubron en vorstelijke residentie | Europe Explorer",
    "description": "Ontdek Donaueschingen, de historische Fürstenberg-residentie met de symbolische Donaubron, kasteelpark, Sint-Janskerk en culturele traditie.",
    "kicker": "Baden-Württemberg · stad aan het begin van de Donau",
    "lead": "Donaueschingen vertelt het verhaal van een rivier die een groot deel van Europa verbindt. Naast het Fürstenberg-paleis ligt de beroemde symbolische Donaubron, waaromheen een vorstelijke residentie, park en cultureel leven ontstonden.",
    "support": "Verken de Donaubron, het Fürstenberg-paleis, de Sint-Janskerk en het historische centrum op de Europe Explorer-kaart.",
    "cta": "Ontdek Donaueschingen op de kaart",
    "storyTitle": "Een stad aan het begin van het Donauverhaal",
    "factLabel": "Wist je dat?",
    "fact": "Eschingen werd al in 889 vermeld; Donaueschingen kreeg stadsrechten in 1810.",
    "imageAlt": "Historisch Fürstenberg-paleis in Donaueschingen",
    "back": "Terug naar Duitsland",
    "story": "Donaueschingen staat bekend als de symbolische oorsprong van de Donau, maar vertelt ook het verhaal van een vorstelijke residentie in het landschap van de Baar. De nederzetting Eschingen wordt al in 889 schriftelijk genoemd; haar betekenis groeide toen prins Josef Wilhelm Ernst von Fürstenberg in 1723 zijn residentie van Stühlingen hierheen verplaatste. Donaueschingen werd het centrum van het Fürstenbergse vorstendom, maar kreeg pas in 1810 stadsrechten. In het kasteelpark, tussen de Sint-Janskerk en het paleis, ligt de beroemde Donauquelle, een fraai omheinde karstbron. Het huidige stenen bassin dateert uit 1875; de beeldengroep Moeder Baar van Adolf Heer uit 1895 verbeeldt het landschap dat de jonge Donau naar de zee wijst. De echte samenkomst van de rivieren ligt verder oostelijk, waar Brigach en Breg samenvloeien. Zo verenigt de stad geografische symboliek, adellijke geschiedenis, wandelingen door het park, jugendstilarchitectuur en een levendige cultuur. Hier ontdek je hoe een bescheiden bron deel werd van een Europees verhaal."
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Donaueschingen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Donaueschingen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Donaueschingen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Donaueschingen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3156" height="4765" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
