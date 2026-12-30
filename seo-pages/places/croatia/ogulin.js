import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/croatia/ogulin'
const DESTINATION_ID='hr-ogulin'
const CENTER={lat:'45.2675',lon:'15.2246',zoom:'16'}
const COUNTRY_PATH='/places/croatia/central-croatia-slavonia'
const REGION_PATH='/places/croatia/central-croatia-slavonia'
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Z-280_Stari_grad_Ogulin_01.jpg?width=960',filePage:'https://commons.wikimedia.org/wiki/File:Z-280_Stari_grad_Ogulin_01.jpg',author:'Miroslav.vajdic',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}\nconst SUPPORTED=['cs','de','en','es','fr','it','nl']
const T=const T={
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Središnja Hrvatska a Slavonie",
    "title": "Ogulin – město pohádek pod horou Klek | Europe Explorer",
    "description": "Objevte Ogulin, město Frankopánského hradu, ponoru řeky Dobra, hory Klek a pohádkového světa spisovatelky Ivany Brlić-Mažuranić.",
    "kicker": "Historie pevnosti, ponor řeky Dobra a krajina, která inspirovala pohádky",
    "lead": "Ogulin se rozvíjí kolem Frankopánského hradu nad kaňonem řeky Dobra. Voda tu mizí v hlubokém ponoru a město obklopují hora Klek, lesy i jezero Sabljaci. Právě zdejší krajina a legendy inspirovaly spisovatelku Ivanu Brlić-Mažuranić, díky níž se Ogulin proslavil jako město pohádek.",
    "support": "Prozkoumejte Frankopánský hrad, Đulin ponor i okolní přírodní místa na interaktivní mapě Europe Explorer.",
    "cta": "Prozkoumat Ogulin na mapě",
    "storyTitle": "Frankopánská pevnost a krajina plná příběhů",
    "story": "Ogulin se kolem roku 1500 rozvinul u pevnosti, kterou Bernardin Frankopan vystavěl nad kaňonem řeky Dobra po zničení rodového hradu Modruš. Hrad sloužil obraně i jako sídlo a osada kolem něj se stala významným městem habsburské Vojenské hranice. Dnes v pevnosti sídlí Zavičajni muzej, muzeum regionální historie s archeologickými, etnografickými a uměleckými sbírkami. Pod skalní stěnou Dobra mizí v Đulin ponoru a pokračuje podzemním jeskynním systémem. Místní legenda spojuje název propasti s tragickým příběhem dívky Đuly. Ogulin je také rodištěm spisovatelky Ivany Brlić-Mažuranić, jejíž „Příběhy z dávniny“ inspirovaly zdejší pohádkovou stezku. Hora Klek, jezero Sabljaci a okolní skalní krajina lákají k pěším výletům, cyklistice i objevování přírody.",
    "factLabel": "Věděli jste?",
    "fact": "Ogulin je rodištěm spisovatelky Ivany Brlić-Mažuranić; její sbírka „Příběhy z dávniny“ inspirovala zdejší pohádkovou stezku a festival.",
    "imageAlt": "Frankopánský hrad ve starém městě Ogulin nad ponorem řeky Dobra"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Zentralkroatien und Slawonien",
    "title": "Ogulin – Märchenstadt am Fuß des Berges Klek | Europe Explorer",
    "description": "Entdecken Sie Ogulin mit der Frankopan-Burg, dem Schlund der Dobra, dem Berg Klek und der Märchenwelt von Ivana Brlić-Mažuranić.",
    "kicker": "Festungsgeschichte, die versinkende Dobra und eine Landschaft voller Märchen",
    "lead": "Ogulin entstand rund um die Frankopan-Burg über dem Dobra-Schlucht. Hier verschwindet der Fluss in einem tiefen Schlund; die Stadt ist von Mount Klek, Wäldern und dem See Sabljaci umgeben. Landschaft und Legenden inspirierten die Schriftstellerin Ivana Brlić-Mažuranić und machten Ogulin zur Märchenstadt.",
    "support": "Entdecken Sie die Frankopan-Burg, Đulins Schlund und die Natur rund um Ogulin auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Ogulin auf der Karte entdecken",
    "storyTitle": "Frankopan-Festung und eine Landschaft voller Geschichten",
    "story": "Ogulin entwickelte sich um 1500 rund um die Festung, die Bernardin Frankopan nach der Zerstörung der Familienburg Modruš über der Dobra-Schlucht errichten ließ. Die Burg diente der Verteidigung und als Wohnsitz; die Siedlung wurde zu einem wichtigen Ort an der habsburgischen Militärgrenze. Heute beherbergt die Festung das Heimatmuseum mit archäologischen, ethnografischen und kunsthistorischen Sammlungen. Unter der Felswand verschwindet die Dobra im Đulin-Schlund und fließt durch ein unterirdisches Höhlensystem weiter. Eine lokale Legende verbindet den Namen mit der tragischen Geschichte des Mädchens Đula. Ogulin ist auch Geburtsort der Schriftstellerin Ivana Brlić-Mažuranić, deren „Märchen aus der Vorzeit“ einen örtlichen Märchenweg inspirierten. Der Berg Klek, der See Sabljaci und die Felslandschaften der Umgebung laden zum Wandern, Radfahren und Naturerkunden ein.",
    "factLabel": "Schon gewusst?",
    "fact": "Ogulin ist der Geburtsort der Schriftstellerin Ivana Brlić-Mažuranić. Ihre „Märchen aus der Vorzeit“ inspirierten den örtlichen Märchenweg und das Festival.",
    "imageAlt": "Frankopan-Burg in der Altstadt von Ogulin über dem Schlund der Dobra"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Central Croatia and Slavonia",
    "title": "Ogulin – a fairytale town beneath Mount Klek | Europe Explorer",
    "description": "Discover Ogulin, with Frankopan Castle, the Dobra River sinkhole, Mount Klek and the fairytale world of writer Ivana Brlić-Mažuranić.",
    "kicker": "Fortress history, a disappearing river and landscapes that inspired fairytales",
    "lead": "Ogulin grew around Frankopan Castle above the gorge of the Dobra River. Here the river disappears into a deep sinkhole, while Mount Klek, forests and Lake Sabljaci shape the surrounding landscape. Local scenery and legends inspired writer Ivana Brlić-Mažuranić and helped give Ogulin its reputation as a fairytale town.",
    "support": "Explore Frankopan Castle, Đulin Abyss and the natural sights around Ogulin on the interactive Europe Explorer map.",
    "cta": "Explore Ogulin on the map",
    "storyTitle": "A Frankopan fortress in a landscape of stories",
    "story": "Ogulin grew around a fortress built by Bernardin Frankopan around 1500 above the Dobra gorge, after the family stronghold at Modruš was destroyed. The castle served as a defence and residence, while the settlement became an important town on the Habsburg Military Frontier. Today the fortress houses the Heritage Museum, with archaeological, ethnographic and art collections documenting the region. Beneath the cliff, the Dobra disappears into Đulin Abyss and continues through an underground cave system. Local legend links the gorge’s name to the tragic story of a young woman called Đula. Ogulin is also the birthplace of writer Ivana Brlić-Mažuranić, whose Croatian Tales of Long Ago inspired a local fairytale trail. Mount Klek, Lake Sabljaci and the surrounding rocky landscapes make the area inviting for hiking, cycling and exploring nature.",
    "factLabel": "Did you know?",
    "fact": "Ogulin is the birthplace of writer Ivana Brlić-Mažuranić; her Croatian Tales of Long Ago inspired the town’s fairytale trail and festival.",
    "imageAlt": "Frankopan Castle in Ogulin’s old town above the Dobra River sinkhole"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Croacia central y Eslavonia",
    "title": "Ogulin – ciudad de cuentos al pie del monte Klek | Europe Explorer",
    "description": "Descubre Ogulin, con el castillo Frankopan, el sumidero del río Dobra, el monte Klek y el mundo de cuentos de Ivana Brlić-Mažuranić.",
    "kicker": "Historia de una fortaleza, un río subterráneo y paisajes que inspiraron cuentos",
    "lead": "Ogulin creció alrededor del castillo Frankopan, sobre el cañón del río Dobra. Aquí el río desaparece en una profunda sima, mientras el monte Klek, los bosques y el lago Sabljaci dibujan el paisaje. Sus leyendas y naturaleza inspiraron a la escritora Ivana Brlić-Mažuranić y dieron fama a Ogulin como ciudad de cuentos.",
    "support": "Explora el castillo Frankopan, el abismo Đulin y los paisajes naturales de Ogulin en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Ogulin en el mapa",
    "storyTitle": "Una fortaleza Frankopan en un paisaje de historias",
    "story": "Ogulin creció alrededor de una fortaleza que Bernardin Frankopan construyó hacia 1500 sobre el cañón de la Dobra, tras la destrucción del bastión familiar de Modruš. El castillo servía para la defensa y como residencia, y el asentamiento se convirtió en una población importante de la Frontera Militar de los Habsburgo. Hoy alberga el Museo de la Región, con colecciones arqueológicas, etnográficas y artísticas que narran la historia local. Bajo el acantilado, la Dobra desaparece en el abismo Đulin y continúa por un sistema de cuevas subterráneas. Una leyenda local relaciona el nombre con la trágica historia de una joven llamada Đula. Ogulin es también la ciudad natal de Ivana Brlić-Mažuranić, cuyos «Cuentos de antaño» inspiraron una ruta de cuentos. El monte Klek, el lago Sabljaci y los paisajes rocosos invitan a caminar, pedalear y descubrir la naturaleza.",
    "factLabel": "¿Sabías que…?",
    "fact": "Ogulin es la ciudad natal de Ivana Brlić-Mažuranić; sus «Cuentos de antaño» inspiraron la ruta de cuentos y el festival local.",
    "imageAlt": "El castillo Frankopan en el casco antiguo de Ogulin, sobre el sumidero del río Dobra"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Croatie centrale et Slavonie",
    "title": "Ogulin – ville des contes au pied du mont Klek | Europe Explorer",
    "description": "Découvrez Ogulin, son château Frankopan, la perte souterraine de la Dobra, le mont Klek et l’univers féerique d’Ivana Brlić-Mažuranić.",
    "kicker": "Histoire d’une forteresse, rivière souterraine et paysages de contes",
    "lead": "Ogulin s’est développé autour du château Frankopan, au-dessus du canyon de la Dobra. Ici, la rivière disparaît dans un profond gouffre, tandis que le mont Klek, les forêts et le lac Sabljaci composent le paysage. Les légendes et la nature locales inspirèrent l’écrivaine Ivana Brlić-Mažuranić et firent connaître Ogulin comme ville des contes.",
    "support": "Explorez le château Frankopan, le gouffre de Đulin et les sites naturels d’Ogulin sur la carte interactive Europe Explorer.",
    "cta": "Explorer Ogulin sur la carte",
    "storyTitle": "Une forteresse Frankopan dans un paysage de récits",
    "story": "Ogulin s’est développé autour d’une forteresse bâtie vers 1500 par Bernardin Frankopan au-dessus du canyon de la Dobra, après la destruction du bastion familial de Modruš. Le château servait à la défense et de résidence ; le bourg devint un lieu important de la frontière militaire des Habsbourg. Aujourd’hui, la forteresse accueille le musée régional, avec des collections archéologiques, ethnographiques et artistiques consacrées à l’histoire locale. Sous la falaise, la Dobra disparaît dans le gouffre de Đulin avant de poursuivre son cours dans un réseau souterrain. Une légende locale relie le nom du gouffre à l’histoire tragique d’une jeune fille appelée Đula. Ogulin est aussi la ville natale d’Ivana Brlić-Mažuranić, dont les « Contes d’autrefois » inspirèrent un parcours féerique. Le mont Klek, le lac Sabljaci et les paysages rocheux invitent à la randonnée, au vélo et à la découverte de la nature.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Ogulin est la ville natale d’Ivana Brlić-Mažuranić ; ses « Contes d’autrefois » inspirèrent le parcours féerique et le festival local.",
    "imageAlt": "Le château Frankopan dans la vieille ville d’Ogulin, au-dessus du gouffre de la Dobra"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Croazia centrale e Slavonia",
    "title": "Ogulin – città delle fiabe ai piedi del monte Klek | Europe Explorer",
    "description": "Scoprite Ogulin, il castello Frankopan, l’inghiottitoio della Dobra, il monte Klek e il mondo fiabesco di Ivana Brlić-Mažuranić.",
    "kicker": "Storia di una fortezza, un fiume che scompare e paesaggi da fiaba",
    "lead": "Ogulin si sviluppò intorno al castello Frankopan, sopra il canyon della Dobra. Qui il fiume scompare in un profondo inghiottitoio, mentre il monte Klek, i boschi e il lago Sabljaci caratterizzano il paesaggio. La natura e le leggende locali ispirarono la scrittrice Ivana Brlić-Mažuranić, rendendo Ogulin celebre come città delle fiabe.",
    "support": "Esplorate il castello Frankopan, l’abisso Đulin e i luoghi naturali intorno a Ogulin sulla mappa interattiva Europe Explorer.",
    "cta": "Esplora Ogulin sulla mappa",
    "storyTitle": "Una fortezza Frankopan in un paesaggio di racconti",
    "story": "Ogulin si sviluppò intorno a una fortezza costruita verso il 1500 da Bernardin Frankopan sopra la gola della Dobra, dopo la distruzione del bastione di famiglia a Modruš. Il castello serviva alla difesa e come residenza; l’insediamento divenne un centro importante della Frontiera Militare asburgica. Oggi la fortezza ospita il museo locale, con collezioni archeologiche, etnografiche e artistiche dedicate alla storia del territorio. Sotto la parete rocciosa, la Dobra scompare nell’abisso di Đulin e prosegue in un sistema di grotte sotterranee. Una leggenda locale lega il nome al tragico racconto di una ragazza chiamata Đula. Ogulin è anche la città natale di Ivana Brlić-Mažuranić, i cui «Racconti di tanto tempo fa» hanno ispirato un percorso fiabesco. Il monte Klek, il lago Sabljaci e i paesaggi rocciosi invitano a camminare, pedalare e scoprire la natura.",
    "factLabel": "Lo sapevate?",
    "fact": "Ogulin è la città natale di Ivana Brlić-Mažuranić; i suoi «Racconti di tanto tempo fa» hanno ispirato il percorso fiabesco e il festival locale.",
    "imageAlt": "Il castello Frankopan nel centro storico di Ogulin, sopra l’inghiottitoio della Dobra"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Centraal-Kroatië en Slavonië",
    "title": "Ogulin – sprookjesstad aan de voet van de berg Klek | Europe Explorer",
    "description": "Ontdek Ogulin met het Frankopankasteel, de verdwijngrot van de Dobra, de berg Klek en de sprookjeswereld van Ivana Brlić-Mažuranić.",
    "kicker": "Vestinggeschiedenis, een verdwijnende rivier en landschappen vol sprookjes",
    "lead": "Ogulin groeide rond het Frankopankasteel boven de kloof van de rivier Dobra. Hier verdwijnt de rivier in een diepe zinkput, terwijl de berg Klek, bossen en het meer Sabljaci het landschap bepalen. De lokale natuur en legendes inspireerden schrijfster Ivana Brlić-Mažuranić en maakten Ogulin bekend als sprookjesstad.",
    "support": "Verken het Frankopankasteel, de Đulin-afgrond en de natuur rond Ogulin op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Ogulin op de kaart",
    "storyTitle": "Een Frankopanvesting in een landschap vol verhalen",
    "story": "Ogulin groeide rond een vesting die Bernardin Frankopan omstreeks 1500 boven de kloof van de Dobra liet bouwen, nadat het familiebolwerk in Modruš was verwoest. Het kasteel diende voor verdediging en als residentie; de nederzetting werd een belangrijke plaats aan de Habsburgse Militaire Grens. Tegenwoordig huisvest de vesting het streekmuseum met archeologische, etnografische en kunstcollecties over de regio. Onder de rotswand verdwijnt de Dobra in de Đulin-afgrond en stroomt verder door een ondergronds grottenstelsel. Een lokale legende verbindt de naam met het tragische verhaal van een meisje dat Đula heette. Ogulin is ook de geboorteplaats van Ivana Brlić-Mažuranić, wier Kroatische sprookjesverhalen een lokale sprookjesroute inspireerden. De berg Klek, het meer Sabljaci en rotslandschappen nodigen uit tot wandelen, fietsen en natuur ontdekken.",
    "factLabel": "Wist u dat?",
    "fact": "Ogulin is de geboorteplaats van Ivana Brlić-Mažuranić; haar Kroatische sprookjesverhalen inspireerden de sprookjesroute en het festival.",
    "imageAlt": "Het Frankopankasteel in de oude stad Ogulin, boven de zinkput van de Dobra"
  }
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function mapUrl(lang){return '/?view=map&country=HR&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():'en';const t=T[lang],canonical=SITE+'/'+lang+SLUG,alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join(''),languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join(''),discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Ogulin',containedInPlace:{'@type':'AdministrativeArea',name:'Ogulin-Zagorje County'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Ogulin',item:canonical}]}];const breadcrumb='<nav class="crumb" aria-label="Breadcrumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Ogulin</span></div></nav>';const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:38px;align-items:center}.copy{max-width:900px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.hero-art{display:none}.hero-art:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 28px,#b1c1c51c 29px 30px),repeating-linear-gradient(90deg,transparent 0 28px,#b1c1c51c 29px 30px);transform:rotate(-8deg) scale(1.2)}.art-orbit{position:absolute;left:8%;top:30%;width:84%;height:42%;border:1px solid #e3a35c77;border-radius:50%;transform:rotate(-25deg)}.art-orbit.two{transform:rotate(35deg);border-color:#8fa9b755}.art-dot{position:absolute;left:48%;top:44%;width:12px;height:12px;background:#f2a65a;border-radius:50%;box-shadow:0 0 0 8px #f2a65a22}.art-caption{position:absolute;bottom:18px;left:18px;color:#e3ad72;font:10px 'DM Mono',monospace;letter-spacing:1px}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero{padding-top:42px}.hero-grid{grid-template-columns:1fr}.photo-wrap{order:2}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Ogulin</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><div class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><p class="photo-credit"><a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Photo: ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="noopener noreferrer">${PHOTO.license}</a></p></div></div></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.country)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
