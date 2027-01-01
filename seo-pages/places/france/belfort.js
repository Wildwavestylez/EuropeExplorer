import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/belfort'
const DESTINATION_ID='fr-belfort'
const CENTER={"lat":"47.6386","lon":"6.8628","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Lion_of_Belfort.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Lion_of_Belfort.jpg","author":"Mr.Ajedrez","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3264,"height":1836}
const REGION_PATH='/places/france/bourgogne-franche-comte'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Belfort","Belfort, France","Belfort, Territoire de Belfort","Belfort, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Belfort – Bartholdiho lev, citadela a město pevnosti | Europe Explorer",
    "description": "Objevte slavného kamenného lva, Vaubanovu citadelu, staré město a příběh obrany Belfortu v letech 1870–1871.",
    "kicker": "Město, které se ubránilo obléhání",
    "lead": "Belfort leží v průsmyku mezi Vogézami a Jurou; jeho strategická poloha z něj po staletí činila klíčovou pevnost východní Francie.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Belfort na mapě",
    "storyTitle": "Pevnost a symbol odolnosti",
    "story": "Belfort ovládá průchod mezi povodím Rýna a údolím Saôny, a proto se jeho opevnění rozvíjelo už od středověku. Vauban přestavěl citadelu na konci 17. století. Nejznámějším symbolem města je lev vytesaný Augustem Bartholdim do růžového pískovce. Připomíná odpor posádky během prusko-francouzské války a obléhání v letech 1870–1871, po němž Belfort zůstal Francii i při změně hranic Alsaska. Staré město pod citadelou uchovává Place d’Armes, katedrálu Saint-Christophe a uličky s barevnými fasádami. Muzeum historie v citadele přibližuje vojenské dějiny regionu, zatímco vyhlídky na terase lva otevírají pohled k Vogézám i k Jurě.",
    "factLabel": "Věděli jste?",
    "fact": "Lev z Belfortu vznikal v letech 1875–1880 jako památník obrany města během války 1870–1871.",
    "imageAlt": "Bartholdiho lev vytesaný do pískovce pod citadelou v Belfortu",
    "photoCredit": "Photo: Mr.Ajedrez · CC BY-SA 4.0",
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
    "title": "Belfort – Bartholdis Löwe, Zitadelle und Festungsstadt | Europe Explorer",
    "description": "Entdecken Sie den steinernen Löwen, Vaubans Zitadelle, die Altstadt und die Verteidigung von Belfort 1870–1871.",
    "kicker": "Eine Stadt, die einer Belagerung standhielt",
    "lead": "Belfort liegt zwischen Vogesen und Jura; seine strategische Lage machte es zur Schlüssel-Festung Ostfrankreichs.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Belfort auf der Karte",
    "storyTitle": "Festung und Symbol der Widerstandskraft",
    "story": "Belfort kontrolliert den Übergang zwischen Rheineinzugsgebiet und Saônetal, weshalb seine Befestigungen bereits im Mittelalter ausgebaut wurden. Vauban ließ die Zitadelle Ende des 17. Jahrhunderts erneuern. Das bekannteste Wahrzeichen ist der von Auguste Bartholdi aus rosafarbenem Sandstein gehauene Löwe. Er erinnert an den Widerstand während des Deutsch-Französischen Krieges und der Belagerung von 1870–1871. Danach blieb Belfort auch bei der Grenzverschiebung im Elsass französisch. Die Altstadt bewahrt die Place d’Armes, die Kirche Saint-Christophe und Gassen mit farbigen Fassaden. Das Geschichtsmuseum in der Zitadelle erzählt die Militärgeschichte der Region; von der Löwenterrasse reicht der Blick bis zu den Vogesen und zum Jura.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Löwe von Belfort wurde zwischen 1875 und 1880 als Denkmal für die Verteidigung der Stadt geschaffen.",
    "imageAlt": "Bartholdis Löwe aus Sandstein unterhalb der Zitadelle von Belfort",
    "photoCredit": "Photo: Mr.Ajedrez · CC BY-SA 4.0",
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
    "title": "Belfort – Bartholdi’s Lion, the citadel and a city of fortifications | Europe Explorer",
    "description": "Discover the stone Lion, Vauban’s citadel, the old town and the story of Belfort’s defence in 1870–1871.",
    "kicker": "A town that held out under siege",
    "lead": "Belfort stands between the Vosges and Jura, a strategic passage that made it one of eastern France’s key fortified towns.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Belfort on the map",
    "storyTitle": "A fortress and a symbol of resilience",
    "story": "Belfort commands the route between the Rhine basin and the Saône valley, so its defences developed from the Middle Ages onward. Vauban rebuilt the citadel at the end of the seventeenth century. The town’s best-known landmark is the monumental Lion carved from pink sandstone by Auguste Bartholdi. It commemorates the garrison’s resistance during the Franco-Prussian War and the siege of 1870–1871, after which Belfort remained French even as the borders of Alsace changed. Below the citadel, the old town preserves Place d’Armes, Saint-Christophe Cathedral and streets lined with colourful façades. The History Museum inside the citadel explores the region’s military past, while the Lion Terrace offers views towards the Vosges and Jura ridges.",
    "factLabel": "Did you know?",
    "fact": "Bartholdi’s Lion of Belfort was carved between 1875 and 1880 to commemorate the city’s defence.",
    "imageAlt": "Bartholdi’s sandstone Lion beneath the citadel in Belfort",
    "photoCredit": "Photo: Mr.Ajedrez · CC BY-SA 4.0",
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
    "title": "Belfort – el León de Bartholdi, la ciudadela y la ciudad fortificada | Europe Explorer",
    "description": "Descubre el león de piedra, la ciudadela de Vauban, el casco antiguo y la defensa de Belfort en 1870–1871.",
    "kicker": "Una ciudad que resistió un asedio",
    "lead": "Belfort se encuentra entre los Vosgos y el Jura; su posición estratégica la convirtió en una fortaleza clave del este de Francia.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Belfort en el mapa",
    "storyTitle": "Una fortaleza y un símbolo de resistencia",
    "story": "Belfort controla el paso entre la cuenca del Rin y el valle del Saona, por lo que sus defensas se desarrollaron desde la Edad Media. Vauban reconstruyó la ciudadela a finales del siglo XVII. El símbolo más conocido es el monumental león tallado en arenisca rosa por Auguste Bartholdi. Conmemora la resistencia de la guarnición durante la guerra franco-prusiana y el asedio de 1870–1871, tras el cual Belfort siguió siendo francesa aunque cambiaron las fronteras de Alsacia. Bajo la ciudadela, el casco antiguo conserva la Place d’Armes, la iglesia de Saint-Christophe y calles con fachadas de colores. El Museo de Historia de la ciudadela presenta el pasado militar de la región y la terraza del León ofrece vistas hacia los Vosgos y el Jura.",
    "factLabel": "¿Sabías que…?",
    "fact": "El León de Belfort fue esculpido entre 1875 y 1880 para conmemorar la defensa de la ciudad.",
    "imageAlt": "El león de arenisca de Bartholdi bajo la ciudadela de Belfort",
    "photoCredit": "Photo: Mr.Ajedrez · CC BY-SA 4.0",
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
    "title": "Belfort – le Lion de Bartholdi, la citadelle et la ville fortifiée | Europe Explorer",
    "description": "Découvrez le lion de pierre, la citadelle de Vauban, la vieille ville et la défense de Belfort en 1870–1871.",
    "kicker": "Une ville qui a résisté au siège",
    "lead": "Belfort se trouve dans la trouée entre les Vosges et le Jura ; sa position stratégique en a fait une place forte de l’est de la France.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Belfort sur la carte",
    "storyTitle": "Une forteresse et un symbole de résistance",
    "story": "Belfort commande le passage entre le bassin du Rhin et la vallée de la Saône, ce qui explique le développement de ses fortifications dès le Moyen Âge. Vauban remanie la citadelle à la fin du XVIIe siècle. Le symbole le plus célèbre est le Lion monumental sculpté dans le grès rose par Auguste Bartholdi. Il commémore la résistance de la garnison pendant la guerre de 1870–1871 et le siège après lequel Belfort reste française, malgré le changement de frontière en Alsace. Au pied de la citadelle, la vieille ville conserve la place d’Armes, l’église Saint-Christophe et des rues bordées de façades colorées. Le musée d’Histoire retrace le passé militaire du territoire ; depuis la terrasse du Lion, le regard porte vers les Vosges et le Jura.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Lion de Belfort est sculpté entre 1875 et 1880 en mémoire de la défense de la ville.",
    "imageAlt": "Le Lion de Bartholdi en grès rose au pied de la citadelle de Belfort",
    "photoCredit": "Photo: Mr.Ajedrez · CC BY-SA 4.0",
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
    "title": "Belfort – il Leone di Bartholdi, la cittadella e la città fortificata | Europe Explorer",
    "description": "Scopri il leone di pietra, la cittadella di Vauban, il centro storico e la difesa di Belfort nel 1870–1871.",
    "kicker": "Una città che resistette all’assedio",
    "lead": "Belfort si trova tra i Vosgi e il Giura; la sua posizione strategica ne fece una fortezza fondamentale della Francia orientale.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Belfort sulla mappa",
    "storyTitle": "Una fortezza e un simbolo di resilienza",
    "story": "Belfort controlla il passaggio tra il bacino del Reno e la valle della Saona, perciò le sue difese si svilupparono fin dal Medioevo. Vauban ricostruì la cittadella alla fine del XVII secolo. Il simbolo più famoso è il monumentale Leone scolpito nell’arenaria rosa da Auguste Bartholdi. Ricorda la resistenza durante la guerra franco-prussiana e l’assedio del 1870–1871, dopo il quale Belfort rimase francese nonostante il cambiamento dei confini dell’Alsazia. Ai piedi della cittadella, il centro storico conserva Place d’Armes, la chiesa di Saint-Christophe e vie con facciate colorate. Il Museo di Storia racconta il passato militare della regione; dalla terrazza del Leone si ammirano i Vosgi e il Giura.",
    "factLabel": "Lo sapevi?",
    "fact": "Il Leone di Belfort fu scolpito tra il 1875 e il 1880 per commemorare la difesa della città.",
    "imageAlt": "Il Leone di Bartholdi in arenaria rosa ai piedi della cittadella di Belfort",
    "photoCredit": "Photo: Mr.Ajedrez · CC BY-SA 4.0",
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
    "title": "Belfort – de Leeuw van Bartholdi, de citadel en de vestingstad | Europe Explorer",
    "description": "Ontdek de stenen Leeuw, de citadel van Vauban, de oude stad en de verdediging van Belfort in 1870–1871.",
    "kicker": "Een stad die een belegering doorstond",
    "lead": "Belfort ligt tussen de Vogezen en de Jura; de strategische ligging maakte de stad tot een belangrijke vesting in Oost-Frankrijk.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Belfort op de kaart",
    "storyTitle": "Een vesting en een symbool van veerkracht",
    "story": "Belfort beheerst de route tussen het stroomgebied van de Rijn en de Saônevallei, waardoor de verdedigingswerken al in de middeleeuwen werden uitgebouwd. Vauban liet de citadel aan het einde van de zeventiende eeuw vernieuwen. Het bekendste symbool is de monumentale Leeuw die Auguste Bartholdi uit roze zandsteen hakte. Het beeld herdenkt het verzet tijdens de Frans-Duitse Oorlog en het beleg van 1870–1871. Daarna bleef Belfort Frans, ook toen de grenzen van de Elzas veranderden. In de oude stad onder de citadel liggen Place d’Armes, de kerk Saint-Christophe en straten met kleurrijke gevels. Het Historisch Museum vertelt over het militaire verleden van de streek; vanaf het Leeuwenterras kijk je richting Vogezen en Jura.",
    "factLabel": "Wist je dat?",
    "fact": "De Leeuw van Belfort werd tussen 1875 en 1880 gemaakt ter herinnering aan de verdediging van de stad.",
    "imageAlt": "De zandstenen Leeuw van Bartholdi onder de citadel van Belfort",
    "photoCredit": "Photo: Mr.Ajedrez · CC BY-SA 4.0",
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
