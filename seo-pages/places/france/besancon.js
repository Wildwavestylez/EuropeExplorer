import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/besancon'
const DESTINATION_ID='fr-besancon'
const CENTER={"lat":"47.2378","lon":"6.0241","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Citadelle_de_Besan%C3%A7on_2025_-_26.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Citadelle_de_Besan%C3%A7on_2025_-_26.jpg","author":"Chatsam","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":6000,"height":4000}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Besançon","Besancon, France","Besançon, Doubs","Besançon, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Besançon – Vaubanova citadela a město v meandru Doubsu | Europe Explorer",
    "description": "Objevte citadelu UNESCO, historické centrum, astronomické hodiny a tradici francouzského hodinářství.",
    "kicker": "Město obklopené řekou a pevnostmi",
    "lead": "Besançon se rozkládá v širokém meandru Doubsu, nad nímž se zvedá Vaubanova citadela zapsaná na seznamu UNESCO.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Besançon na mapě",
    "storyTitle": "Příběh města a jeho dědictví",
    "story": "Město navazuje na galské Vesontio, které si Římané cenili pro obrannou polohu v ohybu řeky. Středověké Besançon se rozvíjelo jako svobodné císařské město a po připojení k Francii v 17. století získalo nové opevnění. Vauban přeměnil citadelu na jednu z nejvýraznějších pevností své doby; dokončena byla roku 1684 a dnes je součástí světového dědictví UNESCO. Historické centrum obepíná Doubs a ukrývá renesanční paláce, katedrálu Saint-Jean s astronomickými hodinami i rodný dům Victora Huga. Od 18. století město proslulo hodinářstvím a přesnou mechanikou.",
    "factLabel": "Věděli jste?",
    "fact": "Vaubanovu citadelu dokončili v roce 1684; do světového dědictví UNESCO byla zařazena roku 2008.",
    "imageAlt": "Vaubanova citadela nad historickým centrem Besançonu",
    "photoCredit": "Photo: Chatsam · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Besançon – Vaubans Zitadelle und die Stadt in der Doubs-Schleife | Europe Explorer",
    "description": "Entdecken Sie die UNESCO-Zitadelle, die Altstadt, die astronomische Uhr und die französische Uhrmachertradition.",
    "kicker": "Eine Stadt zwischen Fluss und Festungsmauern",
    "lead": "Besançon liegt in einer weiten Schleife des Doubs, über der sich Vaubans UNESCO-Zitadelle erhebt.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Besançon auf der Karte",
    "storyTitle": "Geschichte und kulturelles Erbe",
    "story": "Die Stadt geht auf das gallische Vesontio zurück, dessen Lage in einer Flussschleife schon die Römer schätzten. Im Mittelalter entwickelte sich Besançon zu einer freien Reichsstadt; nach der Eingliederung in Frankreich im 17. Jahrhundert erhielt es neue Befestigungen. Vauban verwandelte die Zitadelle in eine der eindrucksvollsten Festungen seiner Zeit. Sie wurde 1684 fertiggestellt und gehört heute zum UNESCO-Welterbe. Die Altstadt bewahrt Renaissancepaläste, die Kathedrale Saint-Jean mit ihrer astronomischen Uhr und das Geburtshaus von Victor Hugo. Seit dem 18. Jahrhundert ist Besançon zudem für Uhrmacherei und Feinmechanik bekannt.",
    "factLabel": "Schon gewusst?",
    "fact": "Vaubans Zitadelle wurde 1684 fertiggestellt und 2008 in das UNESCO-Welterbe aufgenommen.",
    "imageAlt": "Vaubans Zitadelle über der historischen Altstadt von Besançon",
    "photoCredit": "Photo: Chatsam · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Besançon – Vauban’s citadel and a city in the Doubs river loop | Europe Explorer",
    "description": "Discover the UNESCO-listed citadel, the old town, its astronomical clock and a long watchmaking tradition.",
    "kicker": "A city wrapped by river and ramparts",
    "lead": "Besançon occupies a broad loop of the Doubs, with Vauban’s UNESCO-listed citadel rising above the historic centre.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Besançon on the map",
    "storyTitle": "A town shaped by its history",
    "story": "The city grew from Gallic Vesontio, whose defensive position in a bend of the river impressed the Romans. Medieval Besançon became a free imperial city; after its incorporation into France in the seventeenth century, new fortifications reshaped the skyline. Vauban transformed the citadel into one of the great fortresses of his age. Completed in 1684, it is now part of the UNESCO World Heritage network. The old town preserves Renaissance mansions, Saint-Jean Cathedral with its astronomical clock, and the birthplace of Victor Hugo. From the eighteenth century onward, Besançon also became a centre of French watchmaking and precision engineering.",
    "factLabel": "Did you know?",
    "fact": "Vauban’s citadel was completed in 1684 and inscribed on the UNESCO World Heritage List in 2008.",
    "imageAlt": "Vauban’s citadel overlooking the historic centre of Besançon",
    "photoCredit": "Photo: Chatsam · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Besançon – la ciudadela de Vauban y el meandro del Doubs | Europe Explorer",
    "description": "Descubre la ciudadela UNESCO, el casco antiguo, el reloj astronómico y la tradición relojera francesa.",
    "kicker": "Una ciudad entre el río y las murallas",
    "lead": "Besançon ocupa un amplio meandro del Doubs, sobre el que se alza la ciudadela de Vauban, Patrimonio Mundial de la UNESCO.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Besançon en el mapa",
    "storyTitle": "Una ciudad marcada por su historia",
    "story": "La ciudad tiene su origen en la población gala de Vesontio, cuya posición defensiva en una curva del río impresionó a los romanos. En la Edad Media Besançon fue una ciudad imperial libre y, tras su incorporación a Francia en el siglo XVII, recibió nuevas fortificaciones. Vauban transformó la ciudadela en una de las grandes fortalezas de su época. Terminada en 1684, hoy forma parte del Patrimonio Mundial de la UNESCO. El casco antiguo conserva palacios renacentistas, la catedral de Saint-Jean con su reloj astronómico y la casa natal de Victor Hugo. Desde el siglo XVIII Besançon también destacó por la relojería y la mecánica de precisión.",
    "factLabel": "¿Sabías que…?",
    "fact": "La ciudadela de Vauban se terminó en 1684 y entró en la lista UNESCO en 2008.",
    "imageAlt": "La ciudadela de Vauban sobre el centro histórico de Besançon",
    "photoCredit": "Photo: Chatsam · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Besançon – la citadelle de Vauban et la boucle du Doubs | Europe Explorer",
    "description": "Découvrez la citadelle classée à l’UNESCO, le centre ancien, l’horloge astronomique et la tradition horlogère.",
    "kicker": "Une ville entre rivière et remparts",
    "lead": "Besançon s’inscrit dans une large boucle du Doubs, dominée par la citadelle de Vauban inscrite au patrimoine mondial.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Besançon sur la carte",
    "storyTitle": "Une ville façonnée par son histoire",
    "story": "La ville prolonge l’antique Vesontio gauloise, dont la position défensive dans un méandre du Doubs séduisit les Romains. Au Moyen Âge, Besançon devient une ville libre d’Empire ; son rattachement à la France au XVIIe siècle entraîne de nouveaux travaux défensifs. Vauban transforme la citadelle en l’une des grandes forteresses de son temps. Achevée en 1684, elle appartient aujourd’hui au patrimoine mondial de l’UNESCO. Le centre ancien conserve des hôtels Renaissance, la cathédrale Saint-Jean et son horloge astronomique, ainsi que la maison natale de Victor Hugo. Besançon devient aussi un centre majeur de l’horlogerie et de la mécanique de précision.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La citadelle de Vauban est achevée en 1684 et inscrite à l’UNESCO en 2008.",
    "imageAlt": "La citadelle de Vauban dominant le centre historique de Besançon",
    "photoCredit": "Photo: Chatsam · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Besançon – la cittadella di Vauban e l’ansa del Doubs | Europe Explorer",
    "description": "Scopri la cittadella UNESCO, il centro storico, l’orologio astronomico e la tradizione orologiera francese.",
    "kicker": "Una città tra fiume e bastioni",
    "lead": "Besançon si sviluppa in un’ampia ansa del Doubs, dominata dalla cittadella di Vauban iscritta nel patrimonio UNESCO.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Besançon sulla mappa",
    "storyTitle": "Una città plasmata dalla sua storia",
    "story": "La città deriva dall’insediamento gallico di Vesontio, la cui posizione difensiva in un’ansa del fiume colpì i Romani. Nel Medioevo Besançon divenne una città libera imperiale e, dopo l’annessione alla Francia nel XVII secolo, fu dotata di nuove fortificazioni. Vauban trasformò la cittadella in una delle fortezze più importanti del suo tempo. Completata nel 1684, oggi fa parte del patrimonio mondiale UNESCO. Il centro storico conserva palazzi rinascimentali, la cattedrale di Saint-Jean con il suo orologio astronomico e la casa natale di Victor Hugo. Dal XVIII secolo Besançon è anche un centro della tradizione orologiera.",
    "factLabel": "Lo sapevi?",
    "fact": "La cittadella di Vauban fu completata nel 1684 e iscritta all’UNESCO nel 2008.",
    "imageAlt": "La cittadella di Vauban sopra il centro storico di Besançon",
    "photoCredit": "Photo: Chatsam · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Besançon – de citadel van Vauban en de lus van de Doubs | Europe Explorer",
    "description": "Ontdek de UNESCO-citadel, de oude stad, de astronomische klok en de Franse horlogemakerstraditie.",
    "kicker": "Een stad tussen rivier en vestingmuren",
    "lead": "Besançon ligt in een brede bocht van de Doubs, met de UNESCO-citadel van Vauban hoog boven het historische centrum.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Besançon op de kaart",
    "storyTitle": "Een stad gevormd door haar geschiedenis",
    "story": "De stad gaat terug op het Gallische Vesontio, waarvan de verdedigbare ligging in een rivierbocht al indruk maakte op de Romeinen. In de middeleeuwen werd Besançon een vrije rijksstad; na de aansluiting bij Frankrijk in de zeventiende eeuw kwamen er nieuwe verdedigingswerken. Vauban maakte van de citadel een indrukwekkende vesting. Ze werd in 1684 voltooid en behoort nu tot het UNESCO-werelderfgoed. De oude stad bewaart renaissancepaleizen, de kathedraal Saint-Jean met haar astronomische klok en het geboortehuis van Victor Hugo. Vanaf de achttiende eeuw werd Besançon ook bekend om horlogemakerij en precisietechniek.",
    "factLabel": "Wist je dat?",
    "fact": "De citadel van Vauban werd voltooid in 1684 en in 2008 op de UNESCO-lijst geplaatst.",
    "imageAlt": "De citadel van Vauban boven het historische centrum van Besançon",
    "photoCredit": "Photo: Chatsam · CC BY-SA 4.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    }
  }
}

const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
