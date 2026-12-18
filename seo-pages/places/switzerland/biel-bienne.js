import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/switzerland/biel-bienne'
const DESTINATION_ID='ch-biel-bienne'
const CENTER={lat:47.1368,lon:7.2467,zoom:16}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY_PATH='/places/switzerland'
const REGION_PATH='/places/switzerland/kanton-bern'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Biel-Bienne.jpg?width=1600',filePage:'https://commons.wikimedia.org/wiki/File:Biel-Bienne.jpg',author:'Scientia90',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',width:4608,height:3456}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const LANGS={
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "region": "Kanton Bern",
    "title": "Biel/Bienne – dvojjazyčné město u Bielského jezera | Europe Explorer",
    "description": "Objevte Biel/Bienne: švýcarské dvojjazyčné město s historickým centrem, hodinářskou tradicí, moderní architekturou a promenádou u Bielského jezera.",
    "kicker": "Město, kde se němčina a francouzština potkávají u jezera",
    "lead": "Biel/Bienne spojuje zachované středověké uličky s moderním městským životem a klidnou jezerní krajinou. Je známé hodinářským průmyslem i každodenním soužitím německé a francouzské jazykové kultury.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum, nábřeží, hodinářské památky i okolní krajinu Jury a Seelandu.",
    "cta": "Prozkoumat Biel/Bienne na mapě",
    "storyTitle": "Dvě jazykové kultury, jedno město u jezera",
    "story": "Biel/Bienne leží na severovýchodním břehu Bielského jezera na rozhraní německy a francouzsky mluvícího Švýcarska. Obě jazykové tradice jsou součástí každodenního života města a jeho dvojí název je jejich přirozeným symbolem. Historické jádro překvapí úzkými uličkami, malebnými náměstími, cechovními domy a kašnami – kontrastuje tak s představou čistě průmyslového centra. Od 19. století se Biel rozvíjel jako významné hodinářské město; dodnes tu sídlí velké hodinářské značky a jejich příběh přibližují muzea v Cité du Temps. Modernější část města zase nabízí pozoruhodnou architekturu a kulturní instituce, například Kunsthaus Pasquart. U vody čeká Strandboden – rozlehlá promenáda a zelený prostor pro procházku či odpočinek s výhledem přes jezero. Biel/Bienne tak propojuje historii, inovace, dvě jazyky a přírodu v kompaktní městské destinaci.",
    "factLabel": "Věděli jste?",
    "fact": "Biel/Bienne je největším oficiálně dvojjazyčným městem Švýcarska. Němčina a francouzština tu mají rovnocenné postavení a obě se odrážejí v názvu i veřejném životě města.",
    "imageAlt": "Panoramatický pohled na Biel/Bienne, historické centrum a Bielské jezero",
    "back": "Zpět na průvodce Švýcarskem",
    "mapHeading": "Biel/Bienne na mapě Europe Exploreru",
    "mapText": "Prohlédněte si staré město a jezerní promenádu, objevte hodinářské dědictví a vydejte se dál do oblasti Jury a Tří jezer."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "region": "Kanton Bern",
    "title": "Biel/Bienne – zweisprachige Stadt am Bielersee | Europe Explorer",
    "description": "Entdecke Biel/Bienne: die zweisprachige Schweizer Stadt mit mittelalterlicher Altstadt, Uhrmachertradition, moderner Architektur und Uferpromenade am Bielersee.",
    "kicker": "Wo Deutsch und Französisch am See zusammenkommen",
    "lead": "Biel/Bienne verbindet erhaltene mittelalterliche Gassen mit modernem Stadtleben und einer ruhigen Seenlandschaft. Bekannt ist die Stadt für ihre Uhrenindustrie und das alltägliche Zusammenleben der deutsch- und französischsprachigen Kultur.",
    "support": "Entdecke auf der Europe-Explorer-Karte die Altstadt, das Seeufer, das Uhrmachererbe und die Landschaft des Jura und Seeland.",
    "cta": "Biel/Bienne auf der Karte entdecken",
    "storyTitle": "Zwei Sprachkulturen, eine Stadt am See",
    "story": "Biel/Bienne liegt am nordöstlichen Ufer des Bielersees, an der Sprachgrenze zwischen der deutsch- und französischsprachigen Schweiz. Beide Sprachtraditionen gehören zum Alltag der Stadt; der Doppelname ist ihr sichtbares Zeichen. Die historische Altstadt überrascht mit engen Gassen, hübschen Plätzen, Zunfthäusern und Brunnen – ein reizvoller Kontrast zum Bild einer reinen Industriestadt. Seit dem 19. Jahrhundert entwickelte sich Biel zu einem bedeutenden Zentrum der Uhrenindustrie. Noch heute sind große Uhrenmarken hier zu Hause, und die Museen in der Cité du Temps erzählen ihre Geschichte. Die modernere Stadt bietet bemerkenswerte Architektur und Kulturorte wie das Kunsthaus Pasquart. Am Wasser lädt der Strandboden als großzügige Uferpromenade und Grünfläche zum Spazieren und Verweilen mit Blick über den See ein. Biel/Bienne vereint Geschichte, Innovation, zwei Sprachen und Natur auf engem Raum.",
    "factLabel": "Schon gewusst?",
    "fact": "Biel/Bienne ist die größte offiziell zweisprachige Stadt der Schweiz. Deutsch und Französisch sind gleichberechtigt und prägen Namen und öffentliches Leben.",
    "imageAlt": "Panoramablick auf Biel/Bienne mit Altstadt und Bielersee",
    "back": "Zurück zum Schweiz-Reiseführer",
    "mapHeading": "Biel/Bienne auf der Europe-Explorer-Karte",
    "mapText": "Erkunde die Altstadt und die Uferpromenade, entdecke das Uhrmachererbe und fahre weiter in die Jura- und Drei-Seen-Region."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "region": "Canton of Bern",
    "title": "Biel/Bienne – Switzerland’s bilingual city on Lake Biel | Europe Explorer",
    "description": "Explore Biel/Bienne, Switzerland’s bilingual city with a medieval old town, watchmaking heritage, modern architecture and a lakeside promenade.",
    "kicker": "Where German and French meet beside the lake",
    "lead": "Biel/Bienne brings preserved medieval lanes together with modern urban life and a peaceful lakeside setting. It is known for watchmaking and the everyday coexistence of German- and French-speaking cultures.",
    "support": "Explore the old town, waterfront, watchmaking heritage and the Jura and Seeland landscapes around Biel/Bienne on the Europe Explorer map.",
    "cta": "Explore Biel/Bienne on the map",
    "storyTitle": "Two language cultures, one lakeside city",
    "story": "Biel/Bienne sits on the north-eastern shore of Lake Biel, at the boundary between German- and French-speaking Switzerland. Both language traditions are part of daily life, and the city’s double name is a natural symbol of that identity. Its historic core surprises visitors with narrow lanes, charming squares, guild houses and fountains—a contrast to the image of a purely industrial centre. From the nineteenth century, Biel developed into an important watchmaking city; major watch brands still have a presence here, and museums at Cité du Temps tell their story. The newer city offers notable architecture and cultural institutions such as Kunsthaus Pasquart. By the water, Strandboden is a spacious promenade and green place to walk or relax with views across the lake. Biel/Bienne brings history, innovation, two languages and nature together in a compact destination.",
    "factLabel": "Did you know?",
    "fact": "Biel/Bienne is Switzerland’s largest officially bilingual city. German and French have equal standing and shape its name and public life.",
    "imageAlt": "Panoramic view of Biel/Bienne, its historic centre and Lake Biel",
    "back": "Back to the Switzerland guide",
    "mapHeading": "Biel/Bienne on the Europe Explorer map",
    "mapText": "Explore the old town and lakeside promenade, discover the watchmaking heritage and continue into the Jura and Three-Lakes region."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "region": "Cantón de Berna",
    "title": "Biel/Bienne – ciudad bilingüe suiza junto al lago de Biel | Europe Explorer",
    "description": "Descubre Biel/Bienne, ciudad bilingüe suiza con casco medieval, tradición relojera, arquitectura moderna y paseo junto al lago de Biel.",
    "kicker": "Donde el alemán y el francés se encuentran junto al lago",
    "lead": "Biel/Bienne combina callejuelas medievales conservadas con vida urbana moderna y un tranquilo paisaje lacustre. Es conocida por la relojería y la convivencia cotidiana de las culturas germanófona y francófona.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, la orilla del lago, el patrimonio relojero y los paisajes del Jura y Seeland.",
    "cta": "Explorar Biel/Bienne en el mapa",
    "storyTitle": "Dos culturas lingüísticas, una ciudad junto al lago",
    "story": "Biel/Bienne se encuentra en la orilla nororiental del lago de Biel, en la frontera lingüística entre la Suiza germanófona y la francófona. Ambas tradiciones forman parte de la vida cotidiana y el doble nombre de la ciudad las representa. El centro histórico sorprende con callejuelas estrechas, plazas pintorescas, casas gremiales y fuentes, en contraste con la imagen de una ciudad puramente industrial. Desde el siglo XIX, Biel se convirtió en un importante centro relojero; grandes marcas siguen presentes y los museos de la Cité du Temps cuentan su historia. La parte moderna ofrece arquitectura destacada e instituciones culturales como Kunsthaus Pasquart. Junto al agua, Strandboden es un amplio paseo y espacio verde para caminar o descansar con vistas al lago. Biel/Bienne reúne historia, innovación, dos idiomas y naturaleza en un destino compacto.",
    "factLabel": "¿Sabías que…?",
    "fact": "Biel/Bienne es la mayor ciudad oficialmente bilingüe de Suiza. El alemán y el francés tienen el mismo estatus y se reflejan en el nombre y la vida pública.",
    "imageAlt": "Vista panorámica de Biel/Bienne, su centro histórico y el lago de Biel",
    "back": "Volver a la guía de Suiza",
    "mapHeading": "Biel/Bienne en el mapa de Europe Explorer",
    "mapText": "Descubre el casco antiguo y el paseo junto al lago, conoce el patrimonio relojero y continúa hacia la región del Jura y los Tres Lagos."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "region": "Canton de Berne",
    "title": "Biel/Bienne – ville bilingue au bord du lac de Bienne | Europe Explorer",
    "description": "Découvrez Biel/Bienne, ville suisse bilingue avec vieille ville médiévale, tradition horlogère, architecture moderne et promenade au bord du lac.",
    "kicker": "Là où l’allemand et le français se rencontrent au bord du lac",
    "lead": "Biel/Bienne associe des ruelles médiévales préservées à une vie urbaine moderne et à un paysage lacustre paisible. La ville est connue pour son industrie horlogère et la coexistence quotidienne des cultures germanophone et francophone.",
    "support": "Explorez sur la carte Europe Explorer la vieille ville, les rives, le patrimoine horloger et les paysages du Jura et du Seeland.",
    "cta": "Explorer Biel/Bienne sur la carte",
    "storyTitle": "Deux cultures linguistiques, une ville au bord du lac",
    "story": "Biel/Bienne se trouve sur la rive nord-est du lac de Bienne, à la frontière linguistique entre la Suisse germanophone et francophone. Les deux traditions font partie de la vie quotidienne et le double nom de la ville en est le symbole naturel. Le cœur historique surprend par ses ruelles étroites, ses places pittoresques, ses maisons de corporations et ses fontaines, en contraste avec l’image d’une ville purement industrielle. Dès le XIXe siècle, Biel est devenue un centre important de l’horlogerie ; de grandes marques y sont encore présentes et les musées de la Cité du Temps racontent cette histoire. La ville plus récente offre une architecture remarquable et des institutions culturelles comme le Kunsthaus Pasquart. Au bord de l’eau, Strandboden est une vaste promenade et un espace vert pour se balader ou se détendre avec vue sur le lac. Biel/Bienne réunit histoire, innovation, deux langues et nature dans une destination compacte.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Biel/Bienne est la plus grande ville officiellement bilingue de Suisse. L’allemand et le français y ont le même statut et façonnent son nom et sa vie publique.",
    "imageAlt": "Vue panoramique de Biel/Bienne, de son centre historique et du lac de Bienne",
    "back": "Retour au guide de la Suisse",
    "mapHeading": "Biel/Bienne sur la carte Europe Explorer",
    "mapText": "Découvrez la vieille ville et la promenade lacustre, explorez le patrimoine horloger et poursuivez vers le Jura et la région des Trois-Lacs."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "region": "Cantone di Berna",
    "title": "Biel/Bienne – città bilingue svizzera sul lago di Bienne | Europe Explorer",
    "description": "Scopri Biel/Bienne, città svizzera bilingue con centro medievale, tradizione orologiera, architettura moderna e passeggiata sul lago di Bienne.",
    "kicker": "Dove tedesco e francese si incontrano sul lago",
    "lead": "Biel/Bienne unisce vicoli medievali conservati, vita urbana moderna e un tranquillo paesaggio lacustre. È famosa per l’orologeria e per la convivenza quotidiana delle culture germanofona e francofona.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, il lungolago, il patrimonio orologiero e i paesaggi del Giura e del Seeland.",
    "cta": "Esplora Biel/Bienne sulla mappa",
    "storyTitle": "Due culture linguistiche, una città sul lago",
    "story": "Biel/Bienne si trova sulla sponda nord-orientale del lago di Bienne, al confine linguistico tra la Svizzera tedesca e quella francese. Entrambe le tradizioni fanno parte della vita quotidiana e il doppio nome della città ne è il simbolo. Il centro storico sorprende con vicoli stretti, piazze pittoresche, case delle corporazioni e fontane, in contrasto con l’immagine di una città esclusivamente industriale. Dal XIX secolo Biel è diventata un importante centro dell’orologeria; grandi marchi sono ancora presenti e i musei della Cité du Temps ne raccontano la storia. La parte moderna offre architetture notevoli e istituzioni culturali come il Kunsthaus Pasquart. Sull’acqua, Strandboden è un’ampia passeggiata e area verde dove camminare o rilassarsi con vista sul lago. Biel/Bienne riunisce storia, innovazione, due lingue e natura in una destinazione compatta.",
    "factLabel": "Lo sapevi?",
    "fact": "Biel/Bienne è la più grande città ufficialmente bilingue della Svizzera. Tedesco e francese hanno pari status e caratterizzano il nome e la vita pubblica.",
    "imageAlt": "Vista panoramica di Biel/Bienne, del centro storico e del lago di Bienne",
    "back": "Torna alla guida della Svizzera",
    "mapHeading": "Biel/Bienne sulla mappa Europe Explorer",
    "mapText": "Esplora il centro storico e il lungolago, scopri il patrimonio orologiero e prosegui verso il Giura e la regione dei Tre Laghi."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "region": "Kanton Bern",
    "title": "Biel/Bienne – tweetalige Zwitserse stad aan het Bielermeer | Europe Explorer",
    "description": "Ontdek Biel/Bienne, de tweetalige Zwitserse stad met middeleeuwse oude binnenstad, horlogetraditie, moderne architectuur en promenade aan het meer.",
    "kicker": "Waar Duits en Frans elkaar ontmoeten aan het meer",
    "lead": "Biel/Bienne combineert bewaard gebleven middeleeuwse straatjes met modern stadsleven en een rustig landschap aan het meer. De stad staat bekend om de horloge-industrie en het dagelijkse samenspel van de Duitstalige en Franstalige cultuur.",
    "support": "Ontdek op de Europe Explorer-kaart de oude binnenstad, de oever, het horlogeerfgoed en de landschappen van Jura en Seeland.",
    "cta": "Ontdek Biel/Bienne op de kaart",
    "storyTitle": "Twee taalculturen, één stad aan het meer",
    "story": "Biel/Bienne ligt aan de noordoostelijke oever van het Bielermeer, op de taalgrens tussen Duitstalig en Franstalig Zwitserland. Beide tradities maken deel uit van het dagelijks leven en de dubbele stadsnaam is daarvan het natuurlijke symbool. De historische kern verrast met smalle straatjes, schilderachtige pleinen, gildehuizen en fonteinen – een contrast met het beeld van een puur industriële stad. Sinds de negentiende eeuw ontwikkelde Biel zich tot een belangrijk centrum van de horloge-industrie; grote merken zijn er nog steeds gevestigd en de musea in Cité du Temps vertellen hun verhaal. De modernere stad biedt opvallende architectuur en culturele instellingen zoals Kunsthaus Pasquart. Aan het water is Strandboden een ruime promenade en groene plek om te wandelen of te ontspannen met uitzicht over het meer. Biel/Bienne brengt geschiedenis, innovatie, twee talen en natuur samen in een compacte bestemming.",
    "factLabel": "Wist je dat?",
    "fact": "Biel/Bienne is de grootste officieel tweetalige stad van Zwitserland. Duits en Frans hebben dezelfde status en bepalen mede de naam en het openbare leven.",
    "imageAlt": "Panoramisch uitzicht op Biel/Bienne, de historische binnenstad en het Bielermeer",
    "back": "Terug naar de Zwitserlandgids",
    "mapHeading": "Biel/Bienne op de Europe Explorer-kaart",
    "mapText": "Verken de oude binnenstad en de promenade, ontdek het horlogeerfgoed en reis verder naar Jura en de Drie-Merenregio."
  }
}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumbItems=[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Biel/Bienne',item:canonical}]
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Biel/Bienne',alternateName:['Bienne','Biel/Bienneersee-Stadt'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:CENTER.lat,longitude:CENTER.lon}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbItems}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script>
<style>
:root{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:72px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:1.5px}.brand span{color:#f2a65a}.languages{display:flex;gap:4px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:11px monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:clamp(42px,7vw,85px) clamp(24px,8vw,130px);background:radial-gradient(ellipse at 78% 45%,#20394d 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,.8fr);gap:clamp(28px,5vw,70px);align-items:center}.copy{max-width:900px}.breadcrumb,.kicker{font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb{color:#f2a65a}.breadcrumb a{color:inherit;text-decoration:none}.kicker{margin-top:24px;color:#9aabb7}.hero h1{font:600 clamp(40px,6vw,72px)/1.08 system-ui,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:17px 0 20px}.lead{color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.hero-photo{margin:0}.hero-photo img{display:block;width:100%;height:auto;border-radius:5px}.hero-photo figcaption{font-size:11px;color:#93a5b1;line-height:1.5;margin-top:9px}.hero-photo a{color:inherit}.content{padding:48px clamp(24px,8vw,130px) 74px}.story{max-width:950px}.section-heading{font-size:clamp(22px,3vw,31px);color:#f0eee8;margin:0 0 13px}.story p{font-size:16px;line-height:1.85;color:#c3cdd3}.fact{margin-top:26px;padding:18px 22px;border-left:2px solid #f2a65a;background:#142437;color:#d4b28b;font-size:14px;line-height:1.7}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font-size:23px;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px monospace;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:720px){.hero-grid{grid-template-columns:1fr}.hero-photo{order:2}.copy{order:1}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:40px 22px}.cta{width:100%;min-width:0}.content{padding:36px 22px 52px}.foot{flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span>/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="hero-grid"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)}</a> › <a href="/${lang}${REGION_PATH}">${esc(t.region)}</a> › <span aria-current="page">Biel/Bienne</span></nav><div class="kicker">${esc(t.kicker)}</div><h1>Biel/Bienne</h1><p class="lead">${esc(t.lead)}</p><p class="support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=CH&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-photo"><img src="${PHOTO.src}" alt="${esc(t.imageAlt)}" loading="eager" decoding="async" width="${PHOTO.width}" height="${PHOTO.height}"><figcaption><a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">© ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a> · Wikimedia Commons</figcaption></figure></div></section><section class="content"><article class="story"><h2 class="section-heading">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article><section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${esc(t.mapHeading)}</h2><p>${esc(t.mapText)}</p></section></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
