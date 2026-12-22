import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/germany/bad-saeckingen'
const DESTINATION_ID='de-bad-saeckingen'
const CENTER={lat:'47.5530',lon:'7.9500',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bad_S%C3%A4ckingen_Fridolinsm%C3%BCnster_mit_Grenzfluss.JPG?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Bad_S%C3%A4ckingen_Fridolinsm%C3%BCnster_mit_Grenzfluss.JPG","author":"Memorino","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Bad Säckingen – klášterní město a dřevěný most přes Rýn | Europe Explorer",
    "description": "Objevte Bad Säckingen: Fridolinsmünster, historické náměstí, zámek Schönau a krytý dřevěný most přes Rýn do Švýcarska.",
    "kicker": "Bádensko-Württembersko · historické lázeňské město na Hochrheinu",
    "lead": "Na německo-švýcarské hranici se Bad Säckingen rozkládá podél Rýna kolem monumentálního Münsteru, romantických uliček a slavného krytého dřevěného mostu.",
    "support": "Prohlédněte si klášterní památky, historické centrum i most přes Rýn na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Bad Säckingen na mapě",
    "storyTitle": "Klášterní město, literární romantika a most přes Rýn",
    "story": "Bad Säckingen vyrostl kolem kláštera, který podle tradice založil svatý Fridolin na Rýnském ostrově v 6. či 7. století. Monumentální Fridolinsmünster připomíná rané dějiny: jeho krypta uchovává stopy karolinské stavby a interiér později získal barokní podobu. Město proslavil Joseph Victor von Scheffel románem Trompeter von Säckingen, romantickým příběhem s místními postavami. Na Münsterplatz stojí kostel a historické domy, uličky vedou k věžím opevnění a zámku Schönau. Symbolem je krytý dřevěný most přes Rýn do švýcarského Steinu. Jeho dnešní podoba vznikala v letech 1785–1803 a překonává řeku v délce přes dvě stě metrů. Most přežil povodně i války. K městu patří rýnská promenáda, lázeňská tradice a blízké jezero Bergsee. Bad Säckingen propojuje klášterní minulost, literární romantiku a pohraniční krajinu.",
    "factLabel": "Věděli jste?",
    "fact": "Krytý dřevěný most do švýcarského Steinu měří přes 200 metrů a jeho dnešní podoba vznikla na konci 18. století.",
    "imageAlt": "Fridolinsmünster v Bad Säckingenu a Rýn u hranice se Švýcarskem",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Bad Säckingen – Münsterstadt und Holzbrücke am Rhein | Europe Explorer",
    "description": "Entdecke Bad Säckingen: Fridolinsmünster, historische Altstadt, Schloss Schönau und die gedeckte Holzbrücke über den Rhein in die Schweiz.",
    "kicker": "Baden-Württemberg · historische Kurstadt am Hochrhein",
    "lead": "An der deutsch-schweizerischen Grenze liegt Bad Säckingen am Rhein, geprägt vom mächtigen Münster, romantischen Altstadtgassen und der berühmten gedeckten Holzbrücke.",
    "support": "Entdecke Klostergeschichte, Altstadt und die Rheinbrücke auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Bad Säckingen auf der Karte entdecken",
    "storyTitle": "Klosterstadt, literarische Romantik und Rheinbrücke",
    "story": "Bad Säckingen entstand rund um ein Kloster, das der Überlieferung nach der heilige Fridolin im 6. oder 7. Jahrhundert auf einer Rheininsel gründete. Das Fridolinsmünster erinnert daran: Seine Krypta bewahrt Spuren eines karolingischen Kirchenbaus, das Innere erhielt später barocke Formen. Bekannt wurde die Stadt durch Joseph Victor von Scheffels Roman „Der Trompeter von Säckingen“, eine romantische Geschichte mit lokalem Bezug. Der Münsterplatz wird von Kirche und historischen Häusern geprägt; Gassen führen zu Resten der Befestigung und zum Schloss Schönau. Wahrzeichen ist die gedeckte Holzbrücke über den Rhein nach Stein in der Schweiz. Ihre heutige Gestalt entstand zwischen 1785 und 1803, sie überspannt den Fluss auf mehr als zweihundert Metern. Zur Stadt gehören Rheinpromenade, Bädertradition und der nahe Bergsee. Bad Säckingen verbindet Klostergeschichte, literarische Romantik und Grenzlandschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Die gedeckte Holzbrücke nach Stein ist mehr als 200 Meter lang und zählt zu den markantesten Grenzübergängen am Hochrhein.",
    "imageAlt": "Fridolinsmünster von Bad Säckingen und der Rhein an der Schweizer Grenze",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Bad Säckingen – abbey town and covered Rhine bridge | Europe Explorer",
    "description": "Explore Bad Säckingen: Fridolinsmünster, historic streets, Schloss Schönau and the covered wooden bridge across the Rhine into Switzerland.",
    "kicker": "Baden-Württemberg · historic spa town on the High Rhine",
    "lead": "On the German-Swiss border, Bad Säckingen follows the Rhine beneath its grand minster, romantic old-town lanes and celebrated covered wooden bridge.",
    "support": "Explore the abbey heritage, historic centre and Rhine crossing on the interactive Europe Explorer map.",
    "cta": "Discover Bad Säckingen on the map",
    "storyTitle": "An abbey town, literary romance and a bridge across the Rhine",
    "story": "Bad Säckingen grew around an abbey traditionally founded by Saint Fridolin on a Rhine island in the sixth or seventh century. The Fridolinsmünster recalls these origins: its crypt preserves traces of a Carolingian church, while the interior later took on a Baroque character. The town became famous through Joseph Victor von Scheffel’s novel The Trumpeter of Säckingen, a romantic tale rooted in local places. Münsterplatz opens onto the minster and historic houses; lanes lead to remnants of the old defences and Schloss Schönau. Its symbol is the covered wooden bridge across the Rhine to Stein in Switzerland. The present structure was built between 1785 and 1803 and spans more than two hundred metres. The Rhine promenade, spa tradition and nearby Bergsee lake also shape the town. Bad Säckingen brings together monastic origins, literary romance and a borderland setting.",
    "factLabel": "Did you know?",
    "fact": "The covered wooden bridge to Stein stretches for more than 200 metres and remains a distinctive crossing between Germany and Switzerland.",
    "imageAlt": "Fridolinsmünster in Bad Säckingen beside the Rhine near the Swiss border",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Bad Säckingen – ciudad monástica y puente cubierto sobre el Rin | Europe Explorer",
    "description": "Descubre Bad Säckingen: Fridolinsmünster, casco histórico, castillo de Schönau y el puente cubierto de madera hacia Suiza.",
    "kicker": "Baden-Wurtemberg · histórica ciudad termal en el Alto Rin",
    "lead": "En la frontera entre Alemania y Suiza, Bad Säckingen se extiende junto al Rin entre su gran iglesia, callejuelas románticas y un célebre puente cubierto.",
    "support": "Explora su patrimonio monástico, el centro histórico y el puente del Rin en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Bad Säckingen en el mapa",
    "storyTitle": "Ciudad monástica, romanticismo literario y puente sobre el Rin",
    "story": "Bad Säckingen creció alrededor de una abadía que, según la tradición, san Fridolino fundó en una isla del Rin durante los siglos VI o VII. El Fridolinsmünster recuerda esos orígenes: su cripta conserva huellas de una iglesia carolingia y el interior adquirió después carácter barroco. La ciudad se hizo célebre por la novela de Joseph Victor von Scheffel, El trompetista de Säckingen, un relato romántico ligado a lugares locales. Münsterplatz reúne la iglesia y casas históricas; las callejuelas conducen a restos de las defensas y al castillo de Schönau. Su símbolo es el puente cubierto de madera sobre el Rin hacia Stein, en Suiza. La estructura actual se construyó entre 1785 y 1803 y cruza el río durante más de doscientos metros. El paseo del Rin, la tradición termal y el lago Bergsee completan su carácter. Bad Säckingen reúne historia monástica, romanticismo literario y paisaje fronterizo.",
    "factLabel": "¿Sabías que…?",
    "fact": "El puente cubierto de madera hacia Stein supera los 200 metros y es uno de los cruces fronterizos más singulares del Alto Rin.",
    "imageAlt": "Fridolinsmünster de Bad Säckingen junto al Rin en la frontera suiza",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Bad Säckingen – ville abbatiale et pont couvert sur le Rhin | Europe Explorer",
    "description": "Découvrez Bad Säckingen : Fridolinsmünster, vieille ville, château de Schönau et pont couvert en bois vers la Suisse.",
    "kicker": "Bade-Wurtemberg · ville thermale historique du Haut-Rhin",
    "lead": "À la frontière germano-suisse, Bad Säckingen longe le Rhin autour de son imposante église, de ruelles romantiques et d’un célèbre pont couvert.",
    "support": "Explorez le patrimoine monastique, le centre ancien et le pont du Rhin sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Bad Säckingen sur la carte",
    "storyTitle": "Ville abbatiale, romantisme littéraire et pont sur le Rhin",
    "story": "Bad Säckingen s’est développé autour d’une abbaye que, selon la tradition, saint Fridolin aurait fondée sur une île du Rhin aux VIe ou VIIe siècles. Le Fridolinsmünster rappelle ces origines : sa crypte conserve des traces d’une église carolingienne et l’intérieur a ensuite reçu un décor baroque. La ville est connue grâce au roman de Joseph Victor von Scheffel, Le Trompette de Säckingen, récit romantique ancré dans la région. La Münsterplatz réunit l’église et les maisons anciennes ; les ruelles mènent aux vestiges des fortifications et au château de Schönau. Le symbole est le pont couvert en bois vers Stein, en Suisse. Sa forme actuelle fut construite entre 1785 et 1803 et s’étend sur plus de deux cents mètres. La promenade du Rhin, la tradition thermale et le lac Bergsee complètent l’atmosphère. Bad Säckingen associe héritage monastique, romantisme littéraire et paysage frontalier.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pont couvert en bois vers Stein dépasse 200 mètres et constitue un passage frontalier remarquable sur le Haut-Rhin.",
    "imageAlt": "Fridolinsmünster de Bad Säckingen et le Rhin près de la frontière suisse",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Bad Säckingen – città abbaziale e ponte coperto sul Reno | Europe Explorer",
    "description": "Scopri Bad Säckingen: Fridolinsmünster, centro storico, castello di Schönau e ponte coperto in legno verso la Svizzera.",
    "kicker": "Baden-Württemberg · storica città termale sull’Alto Reno",
    "lead": "Al confine tra Germania e Svizzera, Bad Säckingen si affaccia sul Reno tra il grande Münster, vicoli romantici e il celebre ponte coperto in legno.",
    "support": "Esplora il patrimonio monastico, il centro storico e il ponte sul Reno nella mappa interattiva Europe Explorer.",
    "cta": "Scopri Bad Säckingen sulla mappa",
    "storyTitle": "Città abbaziale, romanticismo letterario e ponte sul Reno",
    "story": "Bad Säckingen nacque attorno a un’abbazia che, secondo la tradizione, san Fridolino fondò su un’isola del Reno nel VI o VII secolo. Il Fridolinsmünster ricorda queste origini: la cripta conserva tracce di una chiesa carolingia, mentre l’interno assunse in seguito forme barocche. La città è famosa per il romanzo di Joseph Victor von Scheffel, Il trombettiere di Säckingen, una storia romantica legata al territorio. La Münsterplatz riunisce la chiesa e le case storiche; i vicoli conducono ai resti delle fortificazioni e al castello di Schönau. Il simbolo è il ponte coperto in legno sul Reno verso Stein, in Svizzera. La struttura attuale fu costruita tra il 1785 e il 1803 e attraversa il fiume per oltre duecento metri. La passeggiata sul Reno, la tradizione termale e il lago Bergsee completano la città. Bad Säckingen unisce storia monastica, romanticismo letterario e paesaggio di confine.",
    "factLabel": "Lo sapevi?",
    "fact": "Il ponte coperto in legno verso Stein supera i 200 metri ed è un attraversamento simbolico tra Germania e Svizzera.",
    "imageAlt": "Fridolinsmünster di Bad Säckingen accanto al Reno vicino al confine svizzero",
    "back": "Torna alla Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Bad Säckingen – abdijstad en overdekte Rijnbrug | Europe Explorer",
    "description": "Ontdek Bad Säckingen: Fridolinsmünster, historische binnenstad, Schloss Schönau en de overdekte houten brug naar Zwitserland.",
    "kicker": "Baden-Württemberg · historische kuurstad aan de Bovenrijn",
    "lead": "Aan de Duits-Zwitserse grens ligt Bad Säckingen langs de Rijn, met een monumentale kerk, romantische straatjes en een beroemde overdekte houten brug.",
    "support": "Ontdek de abdijgeschiedenis, oude binnenstad en Rijnbrug op de interactieve Europe Explorer-kaart.",
    "cta": "Ontdek Bad Säckingen op de kaart",
    "storyTitle": "Abdijstad, literaire romantiek en een brug over de Rijn",
    "story": "Bad Säckingen groeide rond een abdij die volgens de overlevering in de zesde of zevende eeuw door Sint-Fridolin op een eiland in de Rijn werd gesticht. De Fridolinsmünster herinnert aan die oorsprong: de crypte bewaart sporen van een Karolingische kerk en het interieur kreeg later een barok karakter. De stad werd bekend door de roman Der Trompeter von Säckingen van Joseph Victor von Scheffel, een romantisch verhaal met lokale wortels. De Münsterplatz wordt omringd door de kerk en historische huizen; straatjes voeren naar resten van de oude verdediging en Schloss Schönau. Het symbool is de overdekte houten brug over de Rijn naar het Zwitserse Stein. De huidige brug werd tussen 1785 en 1803 gebouwd en overspant de rivier over ruim tweehonderd meter. De Rijnpromenade, kuurtraditie en het Bergsee horen bij de stad. Bad Säckingen verbindt kloostergeschiedenis, literaire romantiek en een grenslandschap.",
    "factLabel": "Wist je dat?",
    "fact": "De overdekte houten brug naar Stein is meer dan 200 meter lang en vormt een bijzonder grenspad tussen Duitsland en Zwitserland.",
    "imageAlt": "Fridolinsmünster in Bad Säckingen naast de Rijn bij de Zwitserse grens",
    "back": "Terug naar Duitsland"
  }
}

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Bad Säckingen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Bad Säckingen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Bad Säckingen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Bad Säckingen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2560" height="1920" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
