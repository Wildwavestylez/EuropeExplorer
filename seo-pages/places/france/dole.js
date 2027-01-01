import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/dole'
const DESTINATION_ID='fr-dole'
const CENTER={"lat":"47.0923","lon":"5.492","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Dole_-_Basilique_40.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Dole_-_Basilique_40.jpg","author":"Christophe.Finot","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3025,"height":2177}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Dole","Dole, France","Dole, Jura","Dole, Bourgogne-Franche-Comté"]
const T=const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Dole – město kamene a vody, rodiště Louise Pasteura | Europe Explorer",
    "description": "Objevte gotickou kolegiátu Notre-Dame, kanál koželuhů, historické centrum a rodný dům Louise Pasteura.",
    "kicker": "Bývalé hlavní město Burgundského hrabství",
    "lead": "Dole se rozvíjelo nad řekou Doubs jako obchodní a správní centrum Franche-Comté; jeho panorama dodnes ovládá věž kolegiátního kostela.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Dole na mapě",
    "storyTitle": "Od burgundského parlamentu k Pasteurovi",
    "story": "Dole vyrostlo u pevnosti nad řekou Doubs a ve středověku se stalo významným centrem Burgundského hrabství. Od 15. století zde sídlil parlament i univerzita a město si udrželo postavení regionální metropole až do francouzského dobytí roku 1674. Jeho renesanční podobu připomíná kolegiátní kostel Notre-Dame, budovaný v 16. století po zničení města za Ludvíka XI. Vysoká věž dominuje střechám starého města a nedaleký Canal des Tanneurs protéká někdejší čtvrtí koželuhů, která dala Dole přezdívku „malé Benátky Jury“. V domě na jeho břehu se 27. prosince 1822 narodil Louis Pasteur; dnes je zde muzeum věnované jeho životu a vědecké práci. Historické uličky propojuje trasa Chat Perché, inspirovaná spisovatelem Marcelem Aymém, který v Dole prožil dětství.",
    "factLabel": "Věděli jste?",
    "fact": "Dole zůstalo hlavním městem Franche-Comté až do roku 1674, kdy město dobyla vojska Ludvíka XIV.",
    "photoCredit": "Photo: Christophe.Finot · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Kolegiátní kostel Notre-Dame nad historickým centrem Dole"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Dole – Stadt aus Stein und Wasser, Geburtsort von Louis Pasteur | Europe Explorer",
    "description": "Entdecken Sie die gotische Stiftskirche Notre-Dame, den Gerberkanal, die Altstadt und das Geburtshaus von Louis Pasteur.",
    "kicker": "Einstige Hauptstadt der Freigrafschaft Burgund",
    "lead": "Dole entwickelte sich über dem Doubs zu einem Handels- und Verwaltungszentrum der Franche-Comté; bis heute prägt der Kirchturm die Silhouette.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Dole auf der Karte",
    "storyTitle": "Vom burgundischen Parlament zu Pasteur",
    "story": "Dole entstand bei einer Festung über dem Doubs und wurde im Mittelalter zu einem bedeutenden Zentrum der Freigrafschaft Burgund. Seit dem 15. Jahrhundert beherbergte die Stadt Parlament und Universität und blieb bis zur französischen Eroberung 1674 eine regionale Hauptstadt. Die Renaissancegeschichte zeigt sich an der Stiftskirche Notre-Dame, die im 16. Jahrhundert nach der Zerstörung der Stadt unter Ludwig XI. errichtet wurde. Ihr hoher Turm überragt die Dächer der Altstadt. Der nahe Canal des Tanneurs führt durch das ehemalige Gerberviertel, das Dole den Beinamen „Klein-Venedig des Jura“ eingebracht hat. In einem Haus am Kanal wurde am 27. Dezember 1822 Louis Pasteur geboren; heute erzählt dort ein Museum von seinem Leben und seiner wissenschaftlichen Arbeit. Der Rundweg Chat Perché, benannt nach einer Figur des in Dole aufgewachsenen Schriftstellers Marcel Aymé, verbindet die Gassen und Sehenswürdigkeiten.",
    "factLabel": "Schon gewusst?",
    "fact": "Dole blieb bis 1674 Hauptstadt der Franche-Comté, als die Truppen Ludwigs XIV. die Stadt einnahmen.",
    "photoCredit": "Photo: Christophe.Finot · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "Die Stiftskirche Notre-Dame über der historischen Altstadt von Dole"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Dole – a town of stone and water, birthplace of Louis Pasteur | Europe Explorer",
    "description": "Discover the Gothic collegiate church of Notre-Dame, the Tanners’ Canal, the old town and Louis Pasteur’s birthplace.",
    "kicker": "Former capital of the County of Burgundy",
    "lead": "Dole grew above the Doubs as a commercial and administrative centre of Franche-Comté, its skyline still defined by the church tower.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Dole on the map",
    "storyTitle": "From Burgundian capital to Pasteur",
    "story": "Dole developed beside a fortress above the Doubs and became an important centre of the County of Burgundy in the Middle Ages. From the fifteenth century it housed the regional parliament and a university, retaining its status as a capital until French forces captured it in 1674. Its Renaissance heritage is embodied by the collegiate church of Notre-Dame, built in the sixteenth century after the town was devastated under Louis XI. The tall tower still rises above the old roofs. Nearby, the Canal des Tanneurs winds through the former tanners’ quarter, giving Dole its nickname, the “little Venice of the Jura”. Louis Pasteur was born in a house beside the canal on 27 December 1822; it is now a museum exploring his life and scientific work. The Chat Perché walking route, inspired by writer Marcel Aymé’s childhood in Dole, links the historic lanes and landmarks.",
    "factLabel": "Did you know?",
    "fact": "Dole remained the capital of Franche-Comté until 1674, when it was taken by the forces of Louis XIV.",
    "photoCredit": "Photo: Christophe.Finot · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "The collegiate church of Notre-Dame above the historic centre of Dole"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Dole – ciudad de piedra y agua, cuna de Louis Pasteur | Europe Explorer",
    "description": "Descubre la colegiata gótica de Notre-Dame, el Canal de los Curtidores, el casco antiguo y la casa natal de Louis Pasteur.",
    "kicker": "Antigua capital del Condado de Borgoña",
    "lead": "Dole creció sobre el río Doubs como centro comercial y administrativo del Franco Condado; la torre de la colegiata sigue dominando su perfil.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Dole en el mapa",
    "storyTitle": "De capital borgoñona a la ciudad de Pasteur",
    "story": "Dole nació junto a una fortaleza sobre el río Doubs y se convirtió en un centro importante del Condado de Borgoña durante la Edad Media. Desde el siglo XV albergó el parlamento regional y una universidad, y mantuvo su condición de capital hasta que las tropas francesas la conquistaron en 1674. Su legado renacentista se aprecia en la colegiata de Notre-Dame, construida en el siglo XVI después de la destrucción de la ciudad bajo Luis XI. Su alta torre sobresale sobre los tejados del casco antiguo. Cerca, el Canal des Tanneurs atraviesa el antiguo barrio de curtidores, que dio a Dole el apodo de «pequeña Venecia del Jura». Louis Pasteur nació en una casa junto al canal el 27 de diciembre de 1822; hoy es un museo dedicado a su vida y su trabajo científico. La ruta a pie Chat Perché, inspirada en el escritor Marcel Aymé, que pasó su infancia en Dole, conecta las calles y monumentos históricos.",
    "factLabel": "¿Sabías que…?",
    "fact": "Dole fue capital del Franco Condado hasta 1674, cuando la conquistaron las tropas de Luis XIV.",
    "photoCredit": "Photo: Christophe.Finot · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La colegiata de Notre-Dame sobre el centro histórico de Dole"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Dole – ville de pierre et d’eau, ville natale de Louis Pasteur | Europe Explorer",
    "description": "Découvrez la collégiale gothique Notre-Dame, le canal des Tanneurs, le centre ancien et la maison natale de Louis Pasteur.",
    "kicker": "Ancienne capitale du comté de Bourgogne",
    "lead": "Dole s’est développée au-dessus du Doubs comme centre commercial et administratif de la Franche-Comté ; le clocher domine toujours son paysage urbain.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Dole sur la carte",
    "storyTitle": "De capitale comtale à la ville de Pasteur",
    "story": "Dole s’est développée au pied d’une forteresse dominant le Doubs et devient au Moyen Âge un centre majeur du comté de Bourgogne. À partir du XVe siècle, elle accueille le Parlement et une université, et conserve son rang de capitale régionale jusqu’à sa prise par les troupes françaises en 1674. Son héritage de la Renaissance s’incarne dans la collégiale Notre-Dame, édifiée au XVIe siècle après les destructions subies sous Louis XI. Son haut clocher domine encore les toits de la vieille ville. À proximité, le canal des Tanneurs traverse l’ancien quartier des tanneurs, à l’origine du surnom de « petite Venise jurassienne ». Louis Pasteur naît dans une maison au bord du canal le 27 décembre 1822 ; celle-ci abrite aujourd’hui un musée consacré à sa vie et à ses travaux scientifiques. Le circuit du Chat Perché, clin d’œil à l’écrivain Marcel Aymé qui a grandi à Dole, relie les ruelles et les monuments du centre.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Dole reste capitale de la Franche-Comté jusqu’en 1674, année de sa prise par les troupes de Louis XIV.",
    "photoCredit": "Photo: Christophe.Finot · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La collégiale Notre-Dame domine le centre historique de Dole"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Dole – città di pietra e d’acqua, città natale di Louis Pasteur | Europe Explorer",
    "description": "Scopri la collegiata gotica di Notre-Dame, il Canal des Tanneurs, il centro storico e la casa natale di Louis Pasteur.",
    "kicker": "Antica capitale della Contea di Borgogna",
    "lead": "Dole si sviluppò sopra il Doubs come centro commerciale e amministrativo della Franca Contea; il campanile domina ancora il profilo urbano.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Dole sulla mappa",
    "storyTitle": "Da capitale della contea alla città di Pasteur",
    "story": "Dole nacque accanto a una fortezza sopra il fiume Doubs e nel Medioevo divenne un centro importante della Contea di Borgogna. Dal XV secolo ospitò il Parlamento e un’università, mantenendo il ruolo di capitale regionale fino alla conquista francese del 1674. Il patrimonio rinascimentale è rappresentato dalla collegiata di Notre-Dame, costruita nel XVI secolo dopo le distruzioni subite sotto Luigi XI. La sua alta torre domina ancora i tetti del centro antico. Poco lontano, il Canal des Tanneurs attraversa l’antico quartiere dei conciatori, da cui deriva il soprannome di “piccola Venezia del Giura”. Louis Pasteur nacque in una casa lungo il canale il 27 dicembre 1822; oggi ospita un museo dedicato alla sua vita e al suo lavoro scientifico. Il percorso a piedi Chat Perché, ispirato allo scrittore Marcel Aymé che trascorse a Dole parte dell’infanzia, collega vicoli e monumenti storici.",
    "factLabel": "Lo sapevi?",
    "fact": "Dole rimase capitale della Franca Contea fino al 1674, quando fu conquistata dalle truppe di Luigi XIV.",
    "photoCredit": "Photo: Christophe.Finot · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "La collegiata di Notre-Dame sopra il centro storico di Dole"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Dole – stad van steen en water, geboorteplaats van Louis Pasteur | Europe Explorer",
    "description": "Ontdek de gotische collegiale kerk Notre-Dame, het Kanaal van de Leerlooiers, de oude stad en het geboortehuis van Louis Pasteur.",
    "kicker": "Voormalige hoofdstad van het graafschap Bourgondië",
    "lead": "Dole groeide boven de Doubs uit tot handels- en bestuurscentrum van Franche-Comté; de kerktoren bepaalt nog steeds de skyline.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Dole op de kaart",
    "storyTitle": "Van Bourgondische hoofdstad tot Pasteur-stad",
    "story": "Dole ontstond bij een vesting boven de rivier de Doubs en werd in de middeleeuwen een belangrijk centrum van het graafschap Bourgondië. Vanaf de vijftiende eeuw waren er het regionale parlement en een universiteit gevestigd; de stad bleef hoofdstad tot de Franse verovering in 1674. Het renaissance-erfgoed komt tot uiting in de collegiale kerk Notre-Dame, gebouwd in de zestiende eeuw nadat de stad onder Lodewijk XI was verwoest. De hoge toren steekt nog altijd boven de daken van de oude stad uit. Vlakbij slingert het Canal des Tanneurs door de voormalige leerlooierswijk, die Dole de bijnaam ‘klein Venetië van de Jura’ gaf. Louis Pasteur werd op 27 december 1822 geboren in een huis aan het kanaal; tegenwoordig is daar een museum over zijn leven en wetenschappelijke werk gevestigd. De wandelroute Chat Perché, geïnspireerd op schrijver Marcel Aymé die in Dole opgroeide, verbindt de historische straatjes en monumenten.",
    "factLabel": "Wist je dat?",
    "fact": "Dole bleef hoofdstad van Franche-Comté tot 1674, toen de troepen van Lodewijk XIV de stad innamen.",
    "photoCredit": "Photo: Christophe.Finot · CC BY-SA 3.0",
    "back": {
      "cs": "Zpět do Bourgogne-Franche-Comté",
      "de": "Zurück nach Bourgogne-Franche-Comté",
      "en": "Back to Bourgogne-Franche-Comté",
      "es": "Volver a Borgoña-Franco Condado",
      "fr": "Retour en Bourgogne-Franche-Comté",
      "it": "Torna in Borgogna-Franca Contea",
      "nl": "Terug naar Bourgogne-Franche-Comté"
    },
    "imageAlt": "De collegiale kerk Notre-Dame boven het historische centrum van Dole"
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
