import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/zabok'
const DESTINATION_ID='hr-zabok'
const CENTER={lat:'46.0260',lon:'15.9090',zoom:'15'}
const COUNTRY_PATH='/places/croatia/krapinsko-zagorska-zupanija'
const REGION_PATH='/places/croatia/krapinsko-zagorska-zupanija'
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Zabok%20station.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Zabok%20station.jpg","author":"Dorianbezak","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4160,"height":3120}
const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Krapinsko-zagorska županija",
    "title": "Zabok – kulturní město a železniční křižovatka Zagorje | Europe Explorer",
    "description": "Objevte Zabok v chorvatském Zagorje: historický kostel sv. Heleny, zámek Gjalski, industriální dědictví a živou kulturní scénu.",
    "kicker": "Město, kde se zagorské dědictví potkává s moderním životem",
    "lead": "Zabok leží v srdci chorvatského Zagorje a vyrostl na křižovatce cest i železnice. Historické kostely, zámecké areály a přetvořená industriální místa připomínají jeho proměnu z někdejšího šlechtického panství v živé regionální centrum.",
    "support": "Prozkoumejte Zabok, jeho kulturní památky i okolní Zagorje na interaktivní mapě Europe Explorer.",
    "cta": "Prozkoumat Zabok na mapě",
    "storyTitle": "Od středověkého panství k modernímu centru Zagorje",
    "story": "Zabok se v písemných pramenech poprvé objevuje roku 1335, kdy král Karel I. daroval zdejší panství Petru, synu Nuzlinovu. Název se pravděpodobně vztahuje k poloze u ohybu řeky Krapinice. Po staletí zde vznikaly menší šlechtické statky a kaple; dnešní farní kostel sv. Heleny Křížové začal roku 1782 budovat Sigismund Vojković-Vojkffy a dokončen byl roku 1805. Význam Zaboku zásadně změnila železnice v 19. století: nádraží se stalo důležitým dopravním uzlem a podpořilo obchod i průmysl. Ve 20. století se město rozvíjelo kolem textilního závodu ZIVT, jehož areál dnes dostává nové využití v podobě City Parku a centra městské kultury reGenerator. Zámeček Gjalski připomíná spisovatele Ksavera Šandora Gjalského a místní šlechtickou tradici. Zabok tak propojuje architekturu, industriální paměť, kulturní dění a snadný přístup k zeleným kopcům a památkám širšího Zagorje.",
    "factLabel": "Věděli jste?",
    "fact": "Zabok získal oficiální status města v roce 1993; jeho jméno se v dochovaných dokumentech objevuje už roku 1335.",
    "imageAlt": "Zabok, kostel sv. Heleny a kulturní dědictví města"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Gespanschaft Zabok-Zagorje",
    "title": "Zabok – Kulturstadt und Verkehrsknotenpunkt des Zagorje | Europe Explorer",
    "description": "Entdecken Sie Zabok im kroatischen Zagorje mit der Kirche St. Helena, Schloss Gjalski, Industriekultur und lebendiger Kulturszene.",
    "kicker": "Wo das Erbe des Zagorje auf modernes Stadtleben trifft",
    "lead": "Zabok liegt im Herzen des kroatischen Zagorje und entwickelte sich an einer Kreuzung von Straßen und Bahnlinien. Historische Kirchen, Schlossanlagen und neu genutzte Industrieorte erzählen vom Wandel eines einstigen Adelssitzes zu einem lebendigen regionalen Zentrum.",
    "support": "Entdecken Sie Zabok, sein Kulturerbe und das umliegende Zagorje auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Zabok auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Besitz zum modernen Zentrum des Zagorje",
    "story": "Zabok wird erstmals 1335 urkundlich erwähnt, als König Karl I. das Gut an Petar, den Sohn Nuzlins, übertrug. Der Name hängt vermutlich mit der Lage an einer Flussbiegung der Krapinica zusammen. Über Jahrhunderte entstanden kleinere Adelsgüter und Kapellen; die heutige Pfarrkirche der heiligen Helena begann Sigismund Vojković-Vojkffy 1782 zu errichten und sie wurde 1805 vollendet. Die Eisenbahn veränderte Zabok im 19. Jahrhundert grundlegend: Der Bahnhof wurde zu einem wichtigen Verkehrsknoten und förderte Handel und Industrie. Im 20. Jahrhundert prägte die Textilfabrik ZIVT die Stadt; ihr Gelände erhält heute neue Nutzungen als City Park und Kulturzentrum reGenerator. Das Schloss Gjalski erinnert an den Schriftsteller Ksaver Šandor Gjalski und die lokale Adelstradition. Zabok verbindet so Architektur, industrielle Erinnerung, Kulturleben und den Zugang zu den grünen Hügeln und Sehenswürdigkeiten des weiteren Zagorje.",
    "factLabel": "Schon gewusst?",
    "fact": "Zabok erhielt 1993 offiziell den Stadtstatus; in erhaltenen Urkunden wird der Ort bereits 1335 erwähnt.",
    "imageAlt": "Zabok, die Helena-Kirche und das Kulturerbe der Stadt"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Zabok-Zagorje County",
    "title": "Zabok – cultural town and railway crossroads of Zagorje | Europe Explorer",
    "description": "Discover Zabok in Croatian Zagorje: St Helena’s Church, Gjalski Castle, industrial heritage and a lively cultural scene.",
    "kicker": "Where Zagorje heritage meets contemporary town life",
    "lead": "Zabok sits in the heart of Croatian Zagorje and grew around a crossroads of roads and railways. Historic churches, manor grounds and reimagined industrial spaces reveal its transformation from an old noble estate into a lively regional centre.",
    "support": "Explore Zabok, its heritage and the surrounding Zagorje region on the interactive Europe Explorer map.",
    "cta": "Explore Zabok on the map",
    "storyTitle": "From a medieval estate to a modern Zagorje centre",
    "story": "Zabok first appears in written records in 1335, when King Charles I granted the estate to Petar, son of Nuzlin. Its name is thought to relate to its position by a bend in the Krapinica River. Small noble estates and chapels developed here over the centuries; the present parish church of St Helena was begun in 1782 by Sigismund Vojković-Vojkffy and completed in 1805. The railway transformed Zabok in the 19th century, turning its station into an important transport junction and supporting trade and industry. In the 20th century, the textile factory ZIVT shaped the town’s growth. Its former complex is now being adapted for new uses, including City Park and the reGenerator urban culture centre. Gjalski Castle recalls writer Ksaver Šandor Gjalski and the area’s noble past. Zabok brings together architecture, industrial memory, cultural activity and easy access to the green hills and attractions of wider Zagorje.",
    "factLabel": "Did you know?",
    "fact": "Zabok officially became a town in 1993, although its name appears in surviving documents as early as 1335.",
    "imageAlt": "Zabok, St Helena’s Church and the town’s heritage"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Condado de Zabok-Zagorje",
    "title": "Zabok – ciudad cultural y cruce ferroviario de Zagorje | Europe Explorer",
    "description": "Descubre Zabok, en el Zagorje croata: la iglesia de Santa Elena, el castillo Gjalski, el patrimonio industrial y una animada vida cultural.",
    "kicker": "Donde el patrimonio de Zagorje se encuentra con la vida urbana actual",
    "lead": "Zabok se encuentra en el corazón del Zagorje croata y creció en un cruce de caminos y ferrocarriles. Iglesias históricas, antiguas fincas y espacios industriales renovados cuentan su transformación de señorío en un activo centro regional.",
    "support": "Explora Zabok, su patrimonio y la región de Zagorje en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Zabok en el mapa",
    "storyTitle": "De propiedad medieval a centro moderno de Zagorje",
    "story": "Zabok aparece por primera vez en documentos escritos en 1335, cuando el rey Carlos I concedió la propiedad a Petar, hijo de Nuzlin. Se cree que el nombre está relacionado con su ubicación junto a una curva del río Krapinica. A lo largo de los siglos surgieron pequeñas propiedades nobles y capillas; la actual iglesia parroquial de Santa Elena fue iniciada en 1782 por Sigismund Vojković-Vojkffy y terminada en 1805. El ferrocarril transformó Zabok en el siglo XIX: la estación se convirtió en un importante nudo de transporte que impulsó el comercio y la industria. En el siglo XX, la fábrica textil ZIVT marcó el desarrollo urbano. Su antiguo complejo se reutiliza hoy para nuevos espacios, como City Park y el centro de cultura urbana reGenerator. El castillo Gjalski recuerda al escritor Ksaver Šandor Gjalski y a la tradición aristocrática local. Zabok combina arquitectura, memoria industrial, actividad cultural y acceso a las verdes colinas y atractivos del Zagorje.",
    "factLabel": "¿Sabías que…?",
    "fact": "Zabok obtuvo oficialmente el estatus de ciudad en 1993, aunque su nombre aparece en documentos conservados desde 1335.",
    "imageAlt": "Zabok, la iglesia de Santa Elena y el patrimonio de la ciudad"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Comitat de Zabok-Zagorje",
    "title": "Zabok – ville culturelle et carrefour ferroviaire du Zagorje | Europe Explorer",
    "description": "Découvrez Zabok dans le Zagorje croate : l’église Sainte-Hélène, le château Gjalski, le patrimoine industriel et une scène culturelle vivante.",
    "kicker": "Là où le patrimoine du Zagorje rencontre la vie urbaine contemporaine",
    "lead": "Zabok se situe au cœur du Zagorje croate et s’est développé à un carrefour routier et ferroviaire. Églises historiques, domaines et anciens sites industriels reconvertis racontent sa transformation d’un domaine seigneurial en centre régional dynamique.",
    "support": "Explorez Zabok, son patrimoine et le Zagorje environnant sur la carte interactive Europe Explorer.",
    "cta": "Explorer Zabok sur la carte",
    "storyTitle": "D’un domaine médiéval à un centre moderne du Zagorje",
    "story": "Zabok apparaît pour la première fois dans les documents écrits en 1335, lorsque le roi Charles Ier accorda le domaine à Petar, fils de Nuzlin. Son nom serait lié à sa position près d’un méandre de la Krapinica. Au fil des siècles, de petits domaines nobles et des chapelles s’y développèrent ; l’église paroissiale actuelle de Sainte-Hélène fut commencée en 1782 par Sigismund Vojković-Vojkffy et achevée en 1805. Le chemin de fer transforma Zabok au XIXe siècle : la gare devint un important carrefour de transport favorisant le commerce et l’industrie. Au XXe siècle, l’usine textile ZIVT marqua l’expansion de la ville. Son ancien site est aujourd’hui reconverti, notamment en City Park et en centre culturel urbain reGenerator. Le château Gjalski rappelle l’écrivain Ksaver Šandor Gjalski et l’histoire aristocratique locale. Zabok associe architecture, mémoire industrielle, vie culturelle et accès facile aux collines verdoyantes et aux sites du Zagorje.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Zabok a officiellement obtenu le statut de ville en 1993, mais son nom figure dans des documents conservés dès 1335.",
    "imageAlt": "Zabok, l’église Sainte-Hélène et le patrimoine de la ville"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Contea di Zabok-Zagorje",
    "title": "Zabok – città culturale e nodo ferroviario dello Zagorje | Europe Explorer",
    "description": "Scoprite Zabok nello Zagorje croato: la chiesa di Sant’Elena, il castello Gjalski, il patrimonio industriale e una vivace scena culturale.",
    "kicker": "Dove il patrimonio dello Zagorje incontra la vita urbana contemporanea",
    "lead": "Zabok si trova nel cuore dello Zagorje croato ed è cresciuta all’incrocio di strade e ferrovie. Chiese storiche, tenute signorili e spazi industriali riconvertiti raccontano la trasformazione da antico possedimento nobiliare a vivace centro regionale.",
    "support": "Esplorate Zabok, il suo patrimonio e lo Zagorje circostante sulla mappa interattiva Europe Explorer.",
    "cta": "Esplora Zabok sulla mappa",
    "storyTitle": "Da possedimento medievale a moderno centro dello Zagorje",
    "story": "Zabok compare per la prima volta nei documenti scritti nel 1335, quando il re Carlo I concesse la proprietà a Petar, figlio di Nuzlin. Il nome è probabilmente legato alla posizione presso una curva del fiume Krapinica. Nei secoli sorsero piccoli possedimenti nobiliari e cappelle; l’attuale chiesa parrocchiale di Sant’Elena fu iniziata nel 1782 da Sigismund Vojković-Vojkffy e completata nel 1805. La ferrovia trasformò Zabok nel XIX secolo: la stazione divenne un importante nodo di trasporto che favorì commercio e industria. Nel XX secolo la fabbrica tessile ZIVT contribuì a plasmare la città. Il suo ex complesso viene oggi riutilizzato per nuove funzioni, tra cui City Park e il centro di cultura urbana reGenerator. Il castello Gjalski ricorda lo scrittore Ksaver Šandor Gjalski e la tradizione nobiliare locale. Zabok unisce architettura, memoria industriale, attività culturali e accesso alle verdi colline e alle attrazioni dello Zagorje.",
    "factLabel": "Lo sapevate?",
    "fact": "Zabok ottenne ufficialmente lo status di città nel 1993, ma il suo nome compare in documenti conservati già dal 1335.",
    "imageAlt": "Zabok, la chiesa di Sant’Elena e il patrimonio cittadino"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Zabok-Zagorje County",
    "title": "Zabok – culturele stad en spoorwegknooppunt van Zagorje | Europe Explorer",
    "description": "Ontdek Zabok in het Kroatische Zagorje: de Sint-Helenakerk, kasteel Gjalski, industrieel erfgoed en een levendige culturele scene.",
    "kicker": "Waar het erfgoed van Zagorje samenkomt met modern stadsleven",
    "lead": "Zabok ligt in het hart van het Kroatische Zagorje en groeide rond een kruispunt van wegen en spoorlijnen. Historische kerken, landgoederen en vernieuwde industriële plekken vertellen hoe een oud adellijk bezit uitgroeide tot een levendig regionaal centrum.",
    "support": "Verken Zabok, het erfgoed en het omliggende Zagorje op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Zabok op de kaart",
    "storyTitle": "Van middeleeuws landgoed tot modern centrum van Zagorje",
    "story": "Zabok wordt voor het eerst genoemd in geschreven documenten uit 1335, toen koning Karel I het landgoed schonk aan Petar, zoon van Nuzlin. De naam houdt waarschijnlijk verband met de ligging bij een bocht van de Krapinica. Door de eeuwen heen ontstonden kleine adellijke landgoederen en kapellen; de huidige parochiekerk van Sint-Helena werd in 1782 begonnen door Sigismund Vojković-Vojkffy en in 1805 voltooid. De spoorweg veranderde Zabok in de 19e eeuw ingrijpend: het station werd een belangrijk vervoersknooppunt en stimuleerde handel en industrie. In de 20e eeuw bepaalde textielfabriek ZIVT de groei van de stad. Het voormalige complex krijgt nu nieuwe functies, waaronder City Park en het stedelijke cultuurcentrum reGenerator. Kasteel Gjalski herinnert aan schrijver Ksaver Šandor Gjalski en de plaatselijke adellijke geschiedenis. Zabok verbindt architectuur, industrieel geheugen, cultuur en gemakkelijke toegang tot de groene heuvels en bezienswaardigheden van Zagorje.",
    "factLabel": "Wist u dat?",
    "fact": "Zabok kreeg in 1993 officieel de stadsstatus, hoewel de naam al in documenten uit 1335 voorkomt.",
    "imageAlt": "Zabok, de Sint-Helenakerk en het erfgoed van de stad"
  }
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():'en';const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join(''),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Zabok',containedInPlace:{'@type':'AdministrativeArea',name:'Zabok-Zagorje County'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Zabok',item:canonical}]}];const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Zabok</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-art{width:100%;min-height:290px;position:relative;border:1px solid #304658;border-radius:4px;background:radial-gradient(circle at 50% 40%,#31536b,#142334 65%);overflow:hidden}.hero-art:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 28px,#b1c1c51c 29px 30px),repeating-linear-gradient(90deg,transparent 0 28px,#b1c1c51c 29px 30px);transform:rotate(-8deg) scale(1.2)}.art-orbit{position:absolute;left:8%;top:30%;width:84%;height:42%;border:1px solid #e3a35c77;border-radius:50%;transform:rotate(-25deg)}.art-orbit.two{transform:rotate(35deg);border-color:#8fa9b755}.art-dot{position:absolute;left:48%;top:44%;width:12px;height:12px;background:#f2a65a;border-radius:50%;box-shadow:0 0 0 8px #f2a65a22}.art-caption{position:absolute;bottom:18px;left:18px;color:#e3ad72;font:10px 'DM Mono',monospace;letter-spacing:1px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.hero-art{min-height:220px;order:2}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
.hero-media{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Zabok</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
