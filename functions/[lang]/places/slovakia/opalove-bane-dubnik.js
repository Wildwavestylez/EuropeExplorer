import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const ID='sk-opalove-bane-dubnik'
const SLUG='/places/slovakia/opalove-bane-dubnik'
const CENTER={lat:'48.9040705',lon:'21.4593696',zoom:'16'}
const PHOTO={src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Slovensk%C3%A9_op%C3%A1lov%C3%A9_bane_podzemie_ve%C4%BEk%C3%A1_s%C3%A1la.jpg/1280px-Slovensk%C3%A9_op%C3%A1lov%C3%A9_bane_podzemie_ve%C4%BEk%C3%A1_s%C3%A1la.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Slovensk%C3%A9_op%C3%A1lov%C3%A9_bane_podzemie_ve%C4%BEk%C3%A1_s%C3%A1la.jpg",author:'Slovakiaopal',license:'CC BY-SA 4.0',licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Slovensko',de:'Slowakei',en:'Slovakia',es:'Eslovaquia',fr:'Slovaquie',it:'Slovacchia',nl:'Slowakije'}
const REGION={route:'/places/slovakia/presov-region',cs:'Prešovský kraj',de:'Region Prešov',en:'Prešov Region',es:'Región de Prešov',fr:'Région de Prešov',it:'Regione di Prešov',nl:'Regio Prešov'}
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "name": "Opálové bane Dubník",
    "title": "Opálové bane Dubník – podzemní poklad Slanských vrchů | Europe Explorer",
    "description": "Poznejte historické opálové doly u Červenice: příběh dubnických drahokamů, štolu Jozef a podzemní chodby Slanských vrchů.",
    "kicker": "Když se v hlubinách Slanských vrchů ukrýval drahokam pro královské dvory",
    "lead": "Pod lesy Slanských vrchů leží síť starých štol, odkud putoval drahý opál do evropských klenotnic a na dvory panovníků.",
    "support": "Prozkoumejte opálové doly, okolní Slanské vrchy a přístupovou oblast na mapě Europe Exploreru.",
    "cta": "Prozkoumat opálové doly na mapě",
    "storyTitle": "Drahokam, který proslavil zapomenutou hornickou osadu",
    "factLabel": "Věděli jste?",
    "fact": "Opál Harlekýn, nalezený roku 1775 a vážící 594 gramů, je dnes uložen v Přírodovědném muzeu ve Vídni.",
    "imageAlt": "Podzemní komora historických Opálových baní Dubník ve Slanských vrších",
    "back": "Zpět na Slovensko",
    "story": "V severní části Slanských vrchů, v katastru Červenice, se pod zemí rozkládá historický důl, jehož chodby připomínají, jak daleko se mohl dostat malý drahokam. Systematická těžba se rozvíjela od konce 16. století; roku 1597 pověřil Rudolf II. Alberta Magnuse shromažďováním opálů v této oblasti. V 19. století získaly dubnické opály evropskou pověst a šperky z nich nosily i významné panovnice. Slavný Harlekýn, nalezený roku 1775 a vážící 594 gramů, dnes uchovává Přírodovědné muzeum ve Vídni. Těžba skončila roku 1922. Po téměř století uzavření se část podzemí znovu otevřela návštěvníkům v roce 2015. Rozsáhlá síť chodeb měří až 35 kilometrů, veřejná prohlídka však vede přibližně kilometrovým okruhem a trvá asi hodinu. Pod zemí se teplota drží kolem šesti stupňů."
  },
  "de": {
    "locale": "de_SK",
    "name": "Opalbergwerk Dubník",
    "title": "Opalbergwerk Dubník – ein Schatz der Slanské vrchy | Europe Explorer",
    "description": "Entdecken Sie das historische Opalbergwerk bei Červenica: die Geschichte der Dubník-Opale, den Stollen Jozef und das unterirdische Gangnetz.",
    "kicker": "Ein Edelstein aus den Tiefen der Slanské vrchy",
    "lead": "Unter den Wäldern der Slanské vrchy liegt ein altes Stollennetz, aus dem Opale einst an europäische Höfe und in kostbare Schmuckstücke gelangten.",
    "support": "Entdecken Sie das Opalbergwerk und die umliegende Berglandschaft auf der Europe-Explorer-Karte.",
    "cta": "Opalbergwerk auf der Karte entdecken",
    "storyTitle": "Ein Edelstein machte einen abgelegenen Bergbauort berühmt",
    "factLabel": "Schon gewusst?",
    "fact": "Der 1775 gefundene Harlekin-Opal wiegt 594 Gramm und wird heute im Naturhistorischen Museum Wien aufbewahrt.",
    "imageAlt": "Unterirdische Kammer im historischen Opalbergwerk Dubník in den Slanské vrchy",
    "back": "Zurück zur Slowakei",
    "storyTitle2": "Ein Edelstein machte einen abgelegenen Bergbauort berühmt",
    "story": "Im nördlichen Teil der Slanské vrchy, auf dem Gebiet von Červenica, liegt ein historisches Bergwerk mit einer europaweit berühmten Opalgeschichte. Der systematische Abbau begann im späten 16. Jahrhundert; 1597 beauftragte Kaiser Rudolf II. Albertus Magnus, Opale aus der Gegend zu sammeln. Im 19. Jahrhundert schmückten Dubník-Opale den Schmuck bedeutender Herrscherinnen. Der Harlekin, 1775 gefunden und 594 Gramm schwer, wird heute im Naturhistorischen Museum Wien aufbewahrt. Der Abbau endete 1922. Nach fast hundertjähriger Schließung wurde ein Teil der Stollen 2015 wieder für Besucher geöffnet. Das unterirdische Netz reicht bis zu 35 Kilometer, die öffentliche Führung folgt jedoch einem etwa einen Kilometer langen Rundgang und dauert ungefähr eine Stunde. Unter Tage sind es rund sechs Grad."
  },
  "en": {
    "locale": "en_SK",
    "name": "Dubník Opal Mines",
    "title": "Dubník Opal Mines – a hidden treasure in the Slanské vrchy | Europe Explorer",
    "description": "Explore the historic opal mines near Červenica, their royal gemstone story, the Jozef adit and the underground galleries of the Slanské vrchy.",
    "kicker": "A gemstone once sought by Europe’s royal courts",
    "lead": "Beneath the forests of the Slanské vrchy, old mine galleries preserve the story of precious opal that travelled from this remote valley to royal collections.",
    "support": "Explore the opal mines, the Slanské vrchy and the surrounding landscape on the Europe Explorer map.",
    "cta": "Explore the opal mines on the map",
    "storyTitle": "The gemstone that made a remote mining settlement famous",
    "factLabel": "Did you know?",
    "fact": "The Harlequin opal, found in 1775 and weighing 594 grams, is now held at Vienna’s Natural History Museum.",
    "imageAlt": "Underground chamber inside the historic Dubník opal mines in the Slanské vrchy hills",
    "back": "Back to Slovakia",
    "story": "In the northern Slanské vrchy hills, within Červenica, a historic mine preserves the story of an opal once prized across Europe. Systematic mining developed from the late sixteenth century; in 1597 Emperor Rudolf II commissioned Albertus Magnus to collect opals here. During the nineteenth century, Dubník gems became famous at European courts. The celebrated Harlequin, discovered in 1775 and weighing 594 grams, is now kept at Vienna’s Natural History Museum. Mining ended in 1922. After almost a century of closure, part of the underground complex reopened in 2015. The galleries extend for up to 35 kilometres, while the public tour follows an approximately one-kilometre route and takes about an hour. Underground temperatures remain close to six degrees Celsius throughout the year."
  },
  "es": {
    "locale": "es_SK",
    "name": "Minas de ópalo de Dubník",
    "title": "Minas de ópalo de Dubník – tesoro oculto de los Slanské vrchy | Europe Explorer",
    "description": "Descubre las históricas minas de ópalo cerca de Červenica: las gemas de Dubník, la galería Jozef y el mundo subterráneo de los Slanské vrchy.",
    "kicker": "La gema que llegó a las cortes reales de Europa",
    "lead": "Bajo los bosques de los montes Slanské vrchy se extiende una antigua red minera de la que salieron ópalos destinados a colecciones y joyas reales.",
    "support": "Explora las minas de ópalo y el paisaje de los Slanské vrchy en el mapa de Europe Explorer.",
    "cta": "Explorar las minas en el mapa",
    "storyTitle": "La gema que dio fama a un antiguo poblado minero",
    "factLabel": "¿Sabías que…?",
    "fact": "El ópalo Harlequín, hallado en 1775 y con 594 gramos de peso, se conserva en el Museo de Historia Natural de Viena.",
    "imageAlt": "Cámara subterránea de las históricas minas de ópalo de Dubník, en los montes Slanské vrchy",
    "back": "Volver a Eslovaquia",
    "story": "En el norte de los montes Slanské vrchy, dentro del término de Červenica, se conserva una mina histórica ligada a un ópalo célebre en toda Europa. La extracción sistemática comenzó a finales del siglo XVI; en 1597, el emperador Rodolfo II encargó a Alberto Magno reunir ópalos en esta zona. Durante el siglo XIX, las gemas de Dubník adornaron joyas de importantes figuras de la realeza. El Harlequín, hallado en 1775 y con 594 gramos de peso, se conserva hoy en el Museo de Historia Natural de Viena. La explotación terminó en 1922. Tras casi un siglo cerradas, parte de las galerías reabrió al público en 2015. La red subterránea alcanza 35 kilómetros, aunque la visita recorre aproximadamente uno y dura una hora. La temperatura interior ronda los seis grados durante todo el año."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Mines d’opale de Dubník",
    "title": "Mines d’opale de Dubník – trésor caché des monts Slanské vrchy | Europe Explorer",
    "description": "Découvrez les anciennes mines d’opale près de Červenica, leur histoire royale, la galerie Jozef et les profondeurs des monts Slanské vrchy.",
    "kicker": "Une pierre précieuse convoitée par les cours royales",
    "lead": "Sous les forêts des monts Slanské vrchy, un réseau d’anciennes galeries raconte le voyage des opales de Dubník jusqu’aux cours d’Europe.",
    "support": "Explorez les mines d’opale et les paysages des monts Slanské vrchy sur la carte Europe Explorer.",
    "cta": "Explorer les mines sur la carte",
    "storyTitle": "La pierre précieuse qui fit connaître un village minier isolé",
    "factLabel": "Le saviez-vous ?",
    "fact": "Découvert en 1775, l’opale Harlequin pèse 594 grammes et est conservé au musée d’histoire naturelle de Vienne.",
    "imageAlt": "Salle souterraine des anciennes mines d’opale de Dubník dans les monts Slanské vrchy",
    "back": "Retour en Slovaquie",
    "story": "Dans le nord des monts Slanské vrchy, sur le territoire de Červenica, une ancienne mine conserve l’histoire d’une opale célèbre dans toute l’Europe. L’exploitation systématique se développa à la fin du XVIe siècle ; en 1597, l’empereur Rodolphe II chargea Albert le Grand de recueillir des opales dans la région. Au XIXe siècle, les pierres de Dubník ornèrent les bijoux de grandes souveraines. Le Harlequin, découvert en 1775 et pesant 594 grammes, se trouve au musée d’histoire naturelle de Vienne. L’extraction prit fin en 1922. Après près d’un siècle de fermeture, une partie des galeries rouvrit en 2015. Le réseau souterrain atteint 35 kilomètres, mais le parcours de visite fait environ un kilomètre et dure une heure. La température reste proche de six degrés toute l’année."
  },
  "it": {
    "locale": "it_SK",
    "name": "Miniere di opale di Dubník",
    "title": "Miniere di opale di Dubník – tesoro nascosto degli Slanské vrchy | Europe Explorer",
    "description": "Scopri le storiche miniere di opale vicino a Červenica: la storia delle gemme di Dubník, la galleria Jozef e i cunicoli sotterranei.",
    "kicker": "La gemma che conquistò le corti d’Europa",
    "lead": "Sotto i boschi dei monti Slanské vrchy si estende un’antica rete mineraria da cui gli opali raggiunsero le collezioni delle famiglie reali europee.",
    "support": "Esplora le miniere di opale e il paesaggio degli Slanské vrchy sulla mappa di Europe Explorer.",
    "cta": "Esplora le miniere sulla mappa",
    "storyTitle": "La gemma che rese celebre un remoto villaggio minerario",
    "factLabel": "Lo sapevi?",
    "fact": "L’opale Harlequin, trovato nel 1775 e del peso di 594 grammi, è conservato al Museo di Storia Naturale di Vienna.",
    "imageAlt": "Sala sotterranea delle storiche miniere di opale di Dubník nei monti Slanské vrchy",
    "back": "Torna in Slovacchia",
    "story": "Nella parte settentrionale dei monti Slanské vrchy, nel territorio di Červenica, una miniera storica custodisce la storia di un opale famoso in tutta Europa. L’estrazione sistematica si sviluppò dalla fine del XVI secolo; nel 1597 l’imperatore Rodolfo II incaricò Alberto Magno di raccogliere opali nella zona. Nell’Ottocento le gemme di Dubník adornarono i gioielli di importanti sovrane. Il celebre Harlequin, trovato nel 1775 e del peso di 594 grammi, è conservato al Museo di Storia Naturale di Vienna. L’attività mineraria terminò nel 1922. Dopo quasi un secolo di chiusura, una parte delle gallerie riaprì nel 2015. La rete sotterranea raggiunge 35 chilometri, ma il percorso turistico è lungo circa un chilometro e dura un’ora. La temperatura resta intorno ai sei gradi tutto l’anno."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Opalenmijnen van Dubník",
    "title": "Opalenmijnen van Dubník – verborgen schat in het Slanské vrchy-gebergte | Europe Explorer",
    "description": "Ontdek de historische opalenmijnen bij Červenica: het verhaal van Dubník-opalen, de Jozef-gang en het ondergrondse gangenstelsel.",
    "kicker": "De edelsteen die Europese vorstenhoven bereikte",
    "lead": "Onder de bossen van het Slanské vrchy-gebergte ligt een oud mijnenstelsel waaruit opalen hun weg vonden naar koninklijke collecties.",
    "support": "Ontdek de opalenmijnen en het landschap van het Slanské vrchy-gebergte op de kaart van Europe Explorer.",
    "cta": "Ontdek de mijnen op de kaart",
    "storyTitle": "De edelsteen die een afgelegen mijnnederzetting beroemd maakte",
    "factLabel": "Wist je dat?",
    "fact": "De Harlekijn-opaal, gevonden in 1775 en 594 gram zwaar, wordt bewaard in het Natuurhistorisch Museum in Wenen.",
    "imageAlt": "Ondergrondse kamer in de historische opalenmijnen van Dubník in het Slanské vrchy-gebergte",
    "back": "Terug naar Slowakije",
    "story": "In het noorden van het Slanské vrchy-gebergte, op het grondgebied van Červenica, ligt een historische mijn die het verhaal vertelt van een opaal met Europese faam. De systematische winning begon aan het einde van de zestiende eeuw; in 1597 gaf keizer Rudolf II Albertus Magnus opdracht hier opalen te verzamelen. In de negentiende eeuw sierden de edelstenen uit Dubník juwelen van vooraanstaande vorstinnen. De beroemde Harlekijn, gevonden in 1775 en 594 gram zwaar, wordt bewaard in het Natuurhistorisch Museum in Wenen. De mijnbouw eindigde in 1922. Na bijna een eeuw sluiting ging een deel van de gangen in 2015 weer open voor bezoekers. Het ondergrondse stelsel reikt tot 35 kilometer; de bezoekersroute is ongeveer één kilometer lang en duurt een uur. Ondergronds blijft het circa zes graden."
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'SK',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION.route+'">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">'+escapeHtml(LANGS[lang].name)+'</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'TouristAttraction',name:t.name,alternateName:['Dubnícke bane','Slovenské opálové bane','Opálové bane Libanka','Slovak opal mines'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:48.9040705,longitude:21.4593696},containedInPlace:{'@type':'Place',name:'Červenica, Prešov District, Slovakia'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/slovakia'},{'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+REGION.route},{'@type':'ListItem',position:3,name:t.name,item:canonical}]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,ID)
 const html=[
  '<!doctype html>','<html lang="'+lang+'">','<head>',
  '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
  '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
  '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
  '<meta name="robots" content="index,follow">',
  '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
  '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+escapeHtml(t.title)+'"><meta name="twitter:description" content="'+escapeHtml(t.description)+'"><meta name="twitter:image" content="'+PHOTO.src+'">',
  '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,String.fromCharCode(92)+'u003c')+'</script>',
  '<style>',
  '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
  ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
  '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
  '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
  '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
  '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
  '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
  '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
  '</style>','</head>','<body><div class="shell">',
  '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+languageLinks+'</nav></header>',
  '<main><section class="hero">'+breadcrumbHtml(lang)+'<div class="hero-grid"><div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>'+escapeHtml(t.name)+'</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
  '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="852" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
  '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p><div class="fact"><strong>'+escapeHtml(t.factLabel)+'</strong> '+escapeHtml(t.fact)+'</div></article></section>',
  discovery,'</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer></div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
