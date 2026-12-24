import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/guetersloh'
const DESTINATION_ID='de-guetersloh'
const CENTER={lat:'51.9032',lon:'8.3858',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/G%C3%BCtersloh_K%C3%B6nigstra%C3%9Fe_40.jpg',filePage:'https://commons.wikimedia.org/wiki/File:G%C3%BCtersloh_K%C3%B6nigstra%C3%9Fe_40.jpg',author:'Daniel Brockpähler',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}
const REGION_PATH='/places/germany/nordrhein-westfalen'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Gütersloh – historické hrázděné centrum a zelené město Ostwestfalenska | Europe Explorer",
    "description": "Objevte Gütersloh: Starý kostelní okrsek s hrázděnými domy, městský park a botanickou zahradu i průmyslovou historii Miele a Bertelsmann.",
    "kicker": "Vestfálské město, kde se historie potkává s průmyslem a zelení",
    "lead": "Gütersloh propojuje historický okruh hrázděných domů kolem Apostelkirche, moderní městský život a rozsáhlý park s botanickou zahradou. Jeho příběh sahá od malého heideovského sídla až k významnému centru Ostwestfalenska.",
    "support": "Prozkoumejte historické centrum, parky, muzea i další zajímavosti Güterslohu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Gütersloh na mapě",
    "storyTitle": "Od vesnického kostelního okrsku k městu průmyslu a zahrad",
    "factLabel": "Věděli jste?",
    "fact": "Gütersloh byl poprvé písemně zmíněn roku 1184; botanická zahrada ve Stadtparku vznikala od roku 1912.",
    "imageAlt": "Historický Alter Kirchplatz v Güterslohu s Apostelkirche a hrázděnými domy",
    "story": "Gütersloh se rozvíjel z malého sídla v západním Ostwestfalensku a písemně je doložen roku 1184. Jeho historické srdce tvoří Alter Kirchplatz, kde se kolem Apostelkirche zachoval charakteristický kruh hrázděných domů a někdejších sýpek zvaných Spieker. Jen pár kroků od starých fasád začíná současná pěší zóna a městský život. V 19. a 20. století město proměnila industrializace a růst společností Miele a Bertelsmann, jejichž jména jsou dodnes spjata s Güterslohem. Místní historii, průmysl i medicínu přibližuje Stadtmuseum, zatímco Stadtpark nabízí jiný rytmus: přibližně třicetihektarový zelený celek s botanickou zahradou, vodními prvky a klidnými cestami. Gütersloh tak není jen hospodářským centrem, ale i městem, kde lze během krátké procházky přejít od paměti řemesel a obchodu k zahradám a přírodě.",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Gütersloh – Fachwerk, Stadtpark und Industriegeschichte in Ostwestfalen | Europe Explorer",
    "description": "Entdecken Sie Gütersloh: den Alten Kirchplatz mit Fachwerkhäusern, Stadtpark und Botanischen Garten sowie die Industriegeschichte von Miele und Bertelsmann.",
    "kicker": "Westfälische Stadt zwischen Geschichte, Industrie und grünen Oasen",
    "lead": "Gütersloh verbindet den historischen Fachwerkhäuser-Ring am Alten Kirchplatz mit modernem Stadtleben und einem weitläufigen Park samt Botanischem Garten. Die Stadt entwickelte sich vom kleinen Heidedorf zu einem bedeutenden Zentrum Ostwestfalens.",
    "support": "Entdecken Sie Altstadt, Parks, Museen und weitere Sehenswürdigkeiten Güterslohs auf der Europe-Explorer-Karte.",
    "cta": "Gütersloh auf der Karte entdecken",
    "storyTitle": "Vom Kirchdorf zur Stadt der Industrie und Gärten",
    "factLabel": "Schon gewusst?",
    "fact": "Gütersloh wurde 1184 erstmals urkundlich erwähnt; der Botanische Garten im Stadtpark entstand ab 1912.",
    "imageAlt": "Historischer Alter Kirchplatz in Gütersloh mit Apostelkirche und Fachwerkhäusern",
    "story": "Gütersloh entwickelte sich aus einer kleinen Siedlung in Westostwestfalen und wurde 1184 erstmals urkundlich erwähnt. Das historische Herz bildet der Alte Kirchplatz: Rund um die Apostelkirche blieb ein charakteristischer Ring aus Fachwerkhäusern und früheren Speichern, den sogenannten Spiekern, erhalten. Nur wenige Schritte von den alten Fassaden entfernt beginnt die moderne Fußgängerzone. Im 19. und 20. Jahrhundert veränderten Industrialisierung und das Wachstum von Miele und Bertelsmann die Stadt; beide Namen sind bis heute eng mit Gütersloh verbunden. Das Stadtmuseum erzählt von Stadt-, Industrie- und Medizingeschichte. Einen ganz anderen Rhythmus bietet der Stadtpark: Gemeinsam mit dem Botanischen Garten bildet er eine rund 30 Hektar große grüne Anlage mit Wasser, vielfältigen Pflanzen und ruhigen Wegen. So zeigt Gütersloh auf kurzem Weg sowohl das Erbe von Handel und Handwerk als auch eine überraschend grüne Seite.",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Gütersloh – half-timbered heritage, gardens and industry in East Westphalia | Europe Explorer",
    "description": "Explore Gütersloh: the historic Alter Kirchplatz and timber-framed houses, Stadtpark and Botanical Garden, plus the industrial stories of Miele and Bertelsmann.",
    "kicker": "A Westphalian town where heritage, industry and green spaces meet",
    "lead": "Gütersloh brings together the half-timbered ring around the old church square, modern town life and a spacious park with a botanical garden. It grew from a small heathland settlement into a major centre of East Westphalia.",
    "support": "Explore Gütersloh’s historic centre, parks, museums and other highlights on the Europe Explorer map.",
    "cta": "Explore Gütersloh on the map",
    "storyTitle": "From a village church square to a town of industry and gardens",
    "factLabel": "Did you know?",
    "fact": "Gütersloh was first recorded in 1184; its Stadtpark Botanical Garden began taking shape in 1912.",
    "imageAlt": "Historic Alter Kirchplatz in Gütersloh with Apostelkirche and half-timbered houses",
    "story": "Gütersloh grew from a small settlement in western East Westphalia and was first mentioned in records in 1184. Its historic heart is the Alter Kirchplatz, where a distinctive ring of half-timbered houses and former storehouses known as Spieker surrounds the Apostelkirche. Just a few steps from these old façades, the modern pedestrian centre begins. Industrialisation and the growth of Miele and Bertelsmann transformed the town during the nineteenth and twentieth centuries, and both names remain closely associated with Gütersloh. The Stadtmuseum explores local, industrial and medical history. For a different pace, Stadtpark and its Botanical Garden form a green area of around 30 hectares, with water features, varied planting and peaceful paths. Gütersloh therefore offers a compact journey from the memory of trade and craftsmanship to gardens and nature, alongside its role as a thriving business centre.",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Gütersloh – casas entramadas, jardines e historia industrial | Europe Explorer",
    "description": "Descubre Gütersloh: la plaza histórica Alter Kirchplatz, sus casas entramadas, el parque y jardín botánico y la historia industrial de Miele y Bertelsmann.",
    "kicker": "Una ciudad de Westfalia entre patrimonio, industria y espacios verdes",
    "lead": "Gütersloh reúne las casas entramadas alrededor de la antigua plaza de la iglesia, la vida urbana moderna y un amplio parque con jardín botánico. De pequeño asentamiento en la landa pasó a ser un centro importante de Ostwestfalia.",
    "support": "Explora el centro histórico, los parques, los museos y otros lugares de Gütersloh en el mapa de Europe Explorer.",
    "cta": "Explorar Gütersloh en el mapa",
    "storyTitle": "De una plaza parroquial a una ciudad de industria y jardines",
    "factLabel": "¿Sabías que…?",
    "fact": "Gütersloh aparece documentada por primera vez en 1184; el jardín botánico del Stadtpark comenzó a desarrollarse en 1912.",
    "imageAlt": "La histórica Alter Kirchplatz de Gütersloh con la Apostelkirche y casas entramadas",
    "story": "Gütersloh surgió de un pequeño asentamiento en el oeste de Ostwestfalia y aparece documentada por primera vez en 1184. Su corazón histórico es Alter Kirchplatz, donde un anillo característico de casas entramadas y antiguos almacenes llamados Spieker rodea la Apostelkirche. A pocos pasos de estas fachadas antiguas comienza la moderna zona peatonal. La industrialización y el crecimiento de Miele y Bertelsmann transformaron la ciudad en los siglos XIX y XX; ambas empresas siguen ligadas a su identidad. El Stadtmuseum presenta la historia local, industrial y médica. Para cambiar de ritmo, el Stadtpark y su jardín botánico forman un espacio verde de unos 30 hectáreas, con agua, diversidad vegetal y senderos tranquilos. Gütersloh permite así pasar en poco tiempo del legado del comercio y los oficios a los jardines y la naturaleza, sin perder su carácter de centro económico dinámico.",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Gütersloh – maisons à colombages, jardins et histoire industrielle | Europe Explorer",
    "description": "Découvrez Gütersloh : la place historique Alter Kirchplatz, ses maisons à colombages, le parc et le jardin botanique, ainsi que l’histoire de Miele et Bertelsmann.",
    "kicker": "Une ville westphalienne entre patrimoine, industrie et espaces verts",
    "lead": "Gütersloh associe les maisons à colombages autour de l’ancienne place de l’église, une vie urbaine moderne et un vaste parc avec jardin botanique. Le petit village de lande est devenu un centre important de l’Ostwestfalen.",
    "support": "Explorez le centre historique, les parcs, les musées et les curiosités de Gütersloh sur la carte Europe Explorer.",
    "cta": "Explorer Gütersloh sur la carte",
    "storyTitle": "D’un village paroissial à une ville d’industrie et de jardins",
    "factLabel": "Le saviez-vous ?",
    "fact": "Gütersloh est mentionnée pour la première fois en 1184 ; le jardin botanique du Stadtpark a commencé à se développer en 1912.",
    "imageAlt": "Place historique Alter Kirchplatz à Gütersloh avec l’Apostelkirche et des maisons à colombages",
    "story": "Gütersloh s’est développée à partir d’un petit établissement de l’ouest de l’Ostwestfalen, mentionné pour la première fois en 1184. Son cœur historique est l’Alter Kirchplatz, où un cercle caractéristique de maisons à colombages et d’anciens greniers appelés Spieker entoure l’Apostelkirche. À quelques pas des façades anciennes commence la zone piétonne moderne. L’industrialisation et l’essor de Miele et Bertelsmann ont transformé la ville aux XIXe et XXe siècles ; ces deux noms restent étroitement liés à Gütersloh. Le Stadtmuseum retrace l’histoire locale, industrielle et médicale. Pour une autre ambiance, le Stadtpark et son jardin botanique forment un espace vert d’environ 30 hectares, ponctué d’eau, de plantes variées et de sentiers paisibles. Gütersloh offre ainsi un passage rapide du patrimoine commercial et artisanal aux jardins et à la nature, tout en restant un centre économique actif.",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Gütersloh – case a graticcio, giardini e storia industriale | Europe Explorer",
    "description": "Scopri Gütersloh: la storica Alter Kirchplatz, le case a graticcio, il parco e il giardino botanico e la storia industriale di Miele e Bertelsmann.",
    "kicker": "Una città westfaliana tra patrimonio, industria e verde",
    "lead": "Gütersloh unisce le case a graticcio attorno alla piazza della vecchia chiesa, la vita urbana moderna e un grande parco con giardino botanico. Da piccolo insediamento nella brughiera è diventata un importante centro dell’Ostwestfalen.",
    "support": "Esplora il centro storico, i parchi, i musei e le altre attrazioni di Gütersloh sulla mappa Europe Explorer.",
    "cta": "Esplora Gütersloh sulla mappa",
    "storyTitle": "Da un villaggio attorno alla chiesa a una città di industria e giardini",
    "factLabel": "Lo sapevi?",
    "fact": "Gütersloh è documentata per la prima volta nel 1184; il giardino botanico dello Stadtpark iniziò a svilupparsi nel 1912.",
    "imageAlt": "La storica Alter Kirchplatz di Gütersloh con l’Apostelkirche e case a graticcio",
    "story": "Gütersloh nacque da un piccolo insediamento nell’Ostwestfalen occidentale, citato per la prima volta nel 1184. Il suo cuore storico è l’Alter Kirchplatz, dove un caratteristico anello di case a graticcio e antichi magazzini chiamati Spieker circonda l’Apostelkirche. A pochi passi dalle facciate storiche inizia la moderna zona pedonale. L’industrializzazione e la crescita di Miele e Bertelsmann trasformarono la città nel XIX e XX secolo; entrambi i nomi restano legati alla sua identità. Lo Stadtmuseum racconta la storia locale, industriale e medica. Per cambiare ritmo, lo Stadtpark e il suo giardino botanico formano un’area verde di circa 30 ettari, con giochi d’acqua, varietà vegetale e sentieri tranquilli. Gütersloh permette così di passare in poco tempo dalla memoria del commercio e dell’artigianato ai giardini e alla natura, pur restando un dinamico centro economico.",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Gütersloh – vakwerk, tuinen en industriële geschiedenis in Oost-Westfalen | Europe Explorer",
    "description": "Ontdek Gütersloh: het historische Alter Kirchplatz met vakwerkhuizen, Stadtpark en botanische tuin, en het industriële verhaal van Miele en Bertelsmann.",
    "kicker": "Een Westfaalse stad waar erfgoed, industrie en groen samenkomen",
    "lead": "Gütersloh combineert de vakwerkhuizen rond het oude kerkplein met modern stadsleven en een ruim park met botanische tuin. Het groeide van een kleine nederzetting op de heide uit tot een belangrijk centrum van Oost-Westfalen.",
    "support": "Ontdek de historische binnenstad, parken, musea en andere hoogtepunten van Gütersloh op de Europe Explorer-kaart.",
    "cta": "Ontdek Gütersloh op de kaart",
    "storyTitle": "Van dorpskerkplein tot stad van industrie en tuinen",
    "factLabel": "Wist je dat?",
    "fact": "Gütersloh werd voor het eerst vermeld in 1184; de botanische tuin in het Stadtpark werd vanaf 1912 aangelegd.",
    "imageAlt": "Het historische Alter Kirchplatz in Gütersloh met de Apostelkirche en vakwerkhuizen",
    "story": "Gütersloh ontstond uit een kleine nederzetting in het westen van Oost-Westfalen en werd voor het eerst genoemd in 1184. Het historische hart is de Alter Kirchplatz, waar een karakteristieke kring van vakwerkhuizen en vroegere voorraadschuren, de zogenoemde Spieker, rond de Apostelkirche staat. Op enkele stappen van de oude gevels begint het moderne voetgangersgebied. Industrialisatie en de groei van Miele en Bertelsmann veranderden de stad in de negentiende en twintigste eeuw; beide namen zijn nog steeds nauw met Gütersloh verbonden. Het Stadtmuseum vertelt over lokale, industriële en medische geschiedenis. Voor een ander tempo vormen Stadtpark en de botanische tuin een groene ruimte van ongeveer 30 hectare, met waterpartijen, gevarieerde beplanting en rustige paden. Zo biedt Gütersloh een korte overgang van handels- en ambachtserfgoed naar tuinen en natuur, naast zijn rol als levendig economisch centrum.",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Gütersloh','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Gütersloh','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Gütersloh</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.foot{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Gütersloh</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="900" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Wikimedia Commons · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Original file</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
