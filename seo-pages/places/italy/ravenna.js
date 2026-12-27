import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org',SLUG='/places/italy/ravenna',ID='it-ravenna',CENTER={lat:'44.4184',lon:'12.2035',zoom:'16'},LOCALES=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Basilica_di_San_Vitale_001.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Basilica_di_San_Vitale_001.jpg","author":"Daniele Marzocchi","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1280,"height":831}
const COUNTRY={cs:'Itálie',de:'Italien',en:'Italy',es:'Italia',fr:'Italie',it:'Italia',nl:'Italië'}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
const T={
  "cs": {
    "locale": "cs_IT",
    "title": "Ravenna – byzantské mozaiky a památky UNESCO | Europe Explorer",
    "description": "Objevte Ravennu, město někdejších římských a byzantských císařů, baziliku San Vitale, mauzoleum Gally Placidie a slavné mozaiky UNESCO.",
    "kicker": "RAVENNA · EMILIA-ROMAGNA",
    "lead": "Ravenna byla hlavním městem pozdní římské říše i byzantské Itálie a dodnes uchovává mimořádné dědictví raně křesťanského umění.",
    "support": "Na mapě najděte baziliku San Vitale, mauzoleum Gally Placidie, baptisteria a historické ulice Ravenny.",
    "cta": "Prozkoumat Ravennu na mapě",
    "storyTitle": "Zlaté mozaiky mezi Římem a Byzancí",
    "story": "Ravenna se roku 402 stala hlavním městem Západořímské říše a později významným centrem ostrogótského i byzantského panství v Itálii. Z této proměnlivé doby se dochoval mimořádný soubor raně křesťanských památek, jejichž interiéry září barevnými mozaikami. Osm staveb z 5. a 6. století, mezi nimi bazilika San Vitale, mauzoleum Gally Placidie a baptisteria, tvoří společně památku UNESCO. San Vitale propojuje římské stavební prvky s byzantskou výzdobou; v mauzoleu Gally Placidie se mozaiky rozvíjejí na hlubokém modrém pozadí. Historické centrum je kompaktní, ale jeho architektura připomíná dobu, kdy se v Ravenně setkávaly politické, náboženské a umělecké vlivy Východu a Západu.",
    "factLabel": "Věděli jste?",
    "fact": "Ravenna byla hlavním městem Západořímské říše od roku 402 a její osm raně křesťanských památek je zapsáno na seznamu UNESCO.",
    "imageAlt": "Raně křesťanská bazilika San Vitale v Ravenně",
    "back": "Zpět do Europe Explorer"
  },
  "de": {
    "locale": "de_IT",
    "title": "Ravenna – byzantinische Mosaike und UNESCO-Denkmäler | Europe Explorer",
    "description": "Entdecken Sie Ravenna, einst Hauptstadt des Römischen und Byzantinischen Reiches, mit San Vitale, dem Mausoleum der Galla Placidia und UNESCO-Mosaiken.",
    "kicker": "RAVENNA · EMILIA-ROMAGNA",
    "lead": "Ravenna war Hauptstadt des spätantiken Römischen Reiches und des byzantinischen Italiens und bewahrt bis heute außergewöhnliche frühchristliche Kunst.",
    "support": "Entdecken Sie auf der Karte San Vitale, das Mausoleum der Galla Placidia, Baptisterien und die historischen Straßen Ravennas.",
    "cta": "Ravenna auf der Karte entdecken",
    "storyTitle": "Goldene Mosaike zwischen Rom und Byzanz",
    "story": "Im Jahr 402 wurde Ravenna Hauptstadt des Weströmischen Reiches und später ein bedeutendes Zentrum der ostgotischen und byzantinischen Herrschaft in Italien. Aus dieser wechselvollen Epoche blieb ein außergewöhnliches Ensemble frühchristlicher Denkmäler erhalten, deren Innenräume von farbenprächtigen Mosaiken leuchten. Acht Bauwerke aus dem 5. und 6. Jahrhundert, darunter die Basilika San Vitale, das Mausoleum der Galla Placidia und mehrere Baptisterien, bilden gemeinsam eine UNESCO-Welterbestätte. San Vitale verbindet römische Bauelemente mit byzantinischer Ausstattung; im Mausoleum der Galla Placidia entfalten sich die Mosaike vor tiefblauem Hintergrund. Die kompakte Altstadt erinnert mit ihrer Architektur an eine Zeit, in der sich in Ravenna politische, religiöse und künstlerische Einflüsse aus Ost und West begegneten.",
    "factLabel": "Schon gewusst?",
    "fact": "Ravenna war ab 402 Hauptstadt des Weströmischen Reiches; ihre acht frühchristlichen Denkmäler gehören zum UNESCO-Welterbe.",
    "imageAlt": "Frühchristliche Basilika San Vitale in Ravenna",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_IT",
    "title": "Ravenna – Byzantine mosaics and UNESCO heritage | Europe Explorer",
    "description": "Explore Ravenna, once a Roman and Byzantine imperial capital, with San Vitale, the Mausoleum of Galla Placidia and its celebrated UNESCO mosaics.",
    "kicker": "RAVENNA · EMILIA-ROMAGNA",
    "lead": "Ravenna served as a capital of the late Roman Empire and Byzantine Italy, preserving an extraordinary legacy of early Christian art.",
    "support": "Find San Vitale, the Mausoleum of Galla Placidia, baptisteries and Ravenna’s historic streets on the map.",
    "cta": "Explore Ravenna on the map",
    "storyTitle": "Golden mosaics between Rome and Byzantium",
    "story": "Ravenna became the capital of the Western Roman Empire in 402 and later an important centre of Ostrogothic and Byzantine rule in Italy. An exceptional group of early Christian monuments survives from this changing era, their interiors glowing with richly coloured mosaics. Eight buildings from the 5th and 6th centuries, including the Basilica of San Vitale, the Mausoleum of Galla Placidia and several baptisteries, together form a UNESCO World Heritage site. San Vitale blends Roman architectural elements with Byzantine decoration, while the mausoleum’s mosaics unfold against a deep blue background. Ravenna’s compact historic centre recalls the period when political, religious and artistic traditions from East and West met in this city.",
    "factLabel": "Did you know?",
    "fact": "Ravenna became the Western Roman Empire’s capital in 402, and its eight early Christian monuments are listed by UNESCO.",
    "imageAlt": "Early Christian Basilica of San Vitale in Ravenna",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_IT",
    "title": "Rávena – mosaicos bizantinos y patrimonio UNESCO | Europe Explorer",
    "description": "Descubre Rávena, antigua capital romana y bizantina, con San Vitale, el mausoleo de Gala Placidia y sus célebres mosaicos UNESCO.",
    "kicker": "RAVENNA · EMILIA-ROMAGNA",
    "lead": "Rávena fue capital del Imperio romano tardío y de la Italia bizantina, y conserva un extraordinario legado de arte paleocristiano.",
    "support": "Localiza en el mapa San Vitale, el mausoleo de Gala Placidia, los baptisterios y las calles históricas de Rávena.",
    "cta": "Explorar Rávena en el mapa",
    "storyTitle": "Mosaicos dorados entre Roma y Bizancio",
    "story": "Rávena se convirtió en capital del Imperio romano de Occidente en 402 y después fue un importante centro del poder ostrogodo y bizantino en Italia. De aquella época cambiante se conserva un conjunto excepcional de monumentos paleocristianos cuyos interiores brillan con mosaicos de intensos colores. Ocho edificios de los siglos V y VI, entre ellos la basílica de San Vitale, el mausoleo de Gala Placidia y varios baptisterios, forman conjuntamente un sitio declarado Patrimonio Mundial por la UNESCO. San Vitale combina elementos arquitectónicos romanos con decoración bizantina; en el mausoleo, los mosaicos destacan sobre un profundo fondo azul. El compacto centro histórico recuerda el tiempo en que en Rávena se encontraban influencias políticas, religiosas y artísticas de Oriente y Occidente.",
    "factLabel": "¿Sabías que…?",
    "fact": "Rávena fue capital del Imperio romano de Occidente desde 402 y sus ocho monumentos paleocristianos forman parte del Patrimonio UNESCO.",
    "imageAlt": "Basílica paleocristiana de San Vitale en Rávena",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Ravenne – mosaïques byzantines et patrimoine UNESCO | Europe Explorer",
    "description": "Découvrez Ravenne, ancienne capitale romaine et byzantine, avec San Vitale, le mausolée de Galla Placidia et ses mosaïques classées à l’UNESCO.",
    "kicker": "RAVENNA · ÉMILIE-ROMAGNE",
    "lead": "Ravenne fut capitale de l’Empire romain tardif puis de l’Italie byzantine et conserve un patrimoine exceptionnel d’art paléochrétien.",
    "support": "Repérez sur la carte San Vitale, le mausolée de Galla Placidia, les baptistères et les rues historiques de Ravenne.",
    "cta": "Explorer Ravenne sur la carte",
    "storyTitle": "Mosaïques dorées entre Rome et Byzance",
    "story": "Ravenne devint la capitale de l’Empire romain d’Occident en 402, puis un centre important du pouvoir ostrogoth et byzantin en Italie. De cette période mouvementée subsiste un ensemble exceptionnel de monuments paléochrétiens dont les intérieurs brillent de mosaïques colorées. Huit édifices des Ve et VIe siècles, parmi lesquels la basilique San Vitale, le mausolée de Galla Placidia et plusieurs baptistères, forment ensemble un site inscrit au patrimoine mondial de l’UNESCO. San Vitale associe des éléments architecturaux romains à une décoration byzantine ; dans le mausolée, les mosaïques se déploient sur un fond bleu profond. Le centre historique compact rappelle l’époque où les influences politiques, religieuses et artistiques de l’Orient et de l’Occident se rencontraient à Ravenne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Ravenne fut capitale de l’Empire romain d’Occident dès 402 et ses huit monuments paléochrétiens sont inscrits à l’UNESCO.",
    "imageAlt": "Basilique paléochrétienne San Vitale à Ravenne",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Ravenna – mosaici bizantini e patrimonio UNESCO | Europe Explorer",
    "description": "Scopri Ravenna, antica capitale romana e bizantina, con San Vitale, il mausoleo di Galla Placidia e i celebri mosaici UNESCO.",
    "kicker": "RAVENNA · EMILIA-ROMAGNA",
    "lead": "Ravenna fu capitale dell’Impero romano tardoantico e dell’Italia bizantina e conserva uno straordinario patrimonio di arte paleocristiana.",
    "support": "Sulla mappa trova San Vitale, il mausoleo di Galla Placidia, i battisteri e le vie storiche di Ravenna.",
    "cta": "Esplora Ravenna sulla mappa",
    "storyTitle": "Mosaici dorati tra Roma e Bisanzio",
    "story": "Nel 402 Ravenna divenne capitale dell’Impero romano d’Occidente e in seguito un importante centro del potere ostrogoto e bizantino in Italia. Di questa epoca complessa resta un eccezionale insieme di monumenti paleocristiani, i cui interni brillano di mosaici dai colori intensi. Otto edifici del V e VI secolo, tra cui la basilica di San Vitale, il mausoleo di Galla Placidia e diversi battisteri, costituiscono insieme un sito Patrimonio mondiale UNESCO. San Vitale unisce elementi architettonici romani a decorazioni bizantine; nel mausoleo i mosaici si stagliano su un profondo fondo blu. Il compatto centro storico ricorda il periodo in cui a Ravenna si incontravano influenze politiche, religiose e artistiche provenienti dall’Oriente e dall’Occidente.",
    "factLabel": "Lo sapevi?",
    "fact": "Ravenna fu capitale dell’Impero romano d’Occidente dal 402 e i suoi otto monumenti paleocristiani sono riconosciuti dall’UNESCO.",
    "imageAlt": "Basilica paleocristiana di San Vitale a Ravenna",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Ravenna – Byzantijnse mozaïeken en UNESCO-erfgoed | Europe Explorer",
    "description": "Ontdek Ravenna, ooit een Romeinse en Byzantijnse hoofdstad, met San Vitale, het mausoleum van Galla Placidia en beroemde UNESCO-mozaïeken.",
    "kicker": "RAVENNA · EMILIA-ROMAGNA",
    "lead": "Ravenna was hoofdstad van het late Romeinse Rijk en Byzantijns Italië en bewaart een uitzonderlijk erfgoed van vroegchristelijke kunst.",
    "support": "Vind op de kaart San Vitale, het mausoleum van Galla Placidia, doopkapellen en de historische straten van Ravenna.",
    "cta": "Ontdek Ravenna op de kaart",
    "storyTitle": "Gouden mozaïeken tussen Rome en Byzantium",
    "story": "Ravenna werd in 402 de hoofdstad van het West-Romeinse Rijk en later een belangrijk centrum van de Ostrogotische en Byzantijnse macht in Italië. Uit deze veranderlijke periode is een uitzonderlijke groep vroegchristelijke monumenten bewaard gebleven, waarvan de interieurs schitteren met kleurrijke mozaïeken. Acht gebouwen uit de vijfde en zesde eeuw, waaronder de basiliek San Vitale, het mausoleum van Galla Placidia en verschillende doopkapellen, vormen samen een UNESCO-Werelderfgoedlocatie. San Vitale combineert Romeinse bouwvormen met Byzantijnse versiering; in het mausoleum komen de mozaïeken prachtig uit tegen een diepblauwe achtergrond. Het compacte historische centrum herinnert aan de tijd waarin politieke, religieuze en artistieke invloeden uit Oost en West elkaar in Ravenna ontmoetten.",
    "factLabel": "Wist je dat?",
    "fact": "Ravenna was vanaf 402 hoofdstad van het West-Romeinse Rijk; de acht vroegchristelijke monumenten staan op de UNESCO-lijst.",
    "imageAlt": "Vroegchristelijke basiliek San Vitale in Ravenna",
    "back": "Terug naar Europe Explorer"
  }
}
const SUPPORTED=Object.keys(T)
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'IT',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});const t=T[lang],cityName=({cs:'Piacenza',de:'Piacenza',en:'Piacenza',es:'Piacenza',fr:'Plaisance',it:'Piacenza',nl:'Piacenza'})[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(c=>'<link rel="alternate" hreflang="'+c+'" href="'+SITE+'/'+c+SLUG+'">').join('\n'),languageLinks=SUPPORTED.map(c=>'<a href="/'+c+SLUG+'" hreflang="'+c+'" lang="'+c+'"'+(c===lang?' aria-current="page" class="active"':'')+'>'+c.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:cityName,containedInPlace:{'@type':'AdministrativeArea',name:'Province of Parma, Emilia-Romagna'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/italy'},{'@type':'ListItem',position:2,name:cityName,item:canonical}]}];const relatedHtml=await destinationDiscoveryHtml(lang,ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.cta span{font-size:19px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}/places/italy">${escapeHtml(COUNTRY[lang])}</a><span>·</span><span aria-current="page">${escapeHtml(cityName)}</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(cityName)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="852" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${relatedHtml}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
