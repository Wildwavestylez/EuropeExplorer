import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/semily'
const CENTER = { lat: '50.602897', lon: '15.334678', zoom: '16' }
const REPRESENTATIVE = { lat: 50.602897, lon: 15.334678 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Semily%2C_kostel_sv._Petra_a_Pavla.jpg/960px-Semily%2C_kostel_sv._Petra_a_Pavla.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Semily%2C_kostel_sv._Petra_a_Pavla.jpg',
  author: 'Stanislav Dusík',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = {
  cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia',
  es: 'Bohemia del Norte', fr: 'Bohême du Nord',
  it: 'Boemia settentrionale', nl: 'Noord-Bohemen'
}
const COUNTRY = {
  cs: 'Česko', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Semily – město na Jizeře, Jílovecké roubenky a kraj Riegra | Europe Explorer',
    description: 'Objevte Semily v Horním Pojizeří. Poznejte kostel sv. Petra a Pavla, Jílovecké roubenky, Muzeum a Pojizerskou galerii i příběhy Riegra a Olbrachta.',
    kicker: 'Město mezi hlubokým údolím Jizery a podhorskou krajinou',
    lead: 'Semily leží v údolí Jizery v srdci Horního Pojizeří. Město spojuje výraznou novorománskou dominantu, dochované roubené domky řemeslníků a příběhy osobností, které ovlivnily českou politiku i literaturu.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Semil, památky v údolí Jizery i zajímavá místa širšího Podkrkonoší.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Semily – město řeky, řemesel a výrazných osobností',
    story: 'Semily vyrostly v údolí Jizery, jejíž voda po staletí poháněla mlýny a menší dílny. Vedle obchodu a zemědělství se tu rozvíjelo tkalcovství, výroba příze a plátna i zpracování dřeva. Rozvoj města urychlila železnice Pardubice–Liberec, otevřená roku 1858. Dominantou je novorománský kostel sv. Petra a Pavla, dokončený roku 1911 podle návrhu Bohumila Štěrby. Jeho věž ukrývá vyhlídkový ochoz ve výšce 39,5 metru, kam vede 122 schodů. Staré Semily připomínají tři roubené domy v Jílovecké ulici. V červené roubence návštěvníci poznají pilníkářské řemeslo, další expozice přibližují lidové léčitelství. Muzeum a Pojizerská galerie sídlí v rodném domě spisovatele Ivana Olbrachta. Se Semily jsou spojeni také jeho otec Antal Stašek a politik František Ladislav Rieger.',
    factLabel: 'Věděli jste?',
    fact: 'Semilský kostel sv. Petra a Pavla má vyhlídkový ochoz ve výšce 39,5 metru. Dostanete se k němu po 122 schodech.',
    imageAlt: 'Novorománský kostel svatého Petra a Pavla v Semilech s vysokou věží',
    back: 'Zpět na Česko'
  },
  de: {
    locale: 'de_DE',
    title: 'Semily – die Stadt an der Iser, historische Blockhäuser und Riegers Heimat | Europe Explorer',
    description: 'Entdecken Sie Semily im oberen Isertal: die Kirche St. Peter und Paul, die Blockhäuser in der Jílovecká-Straße, das Regionalmuseum und die Geschichten von Rieger und Olbracht.',
    kicker: 'Eine Stadt zwischen dem tiefen Isertal und dem böhmischen Vorgebirge',
    lead: 'Semily liegt im Tal der Iser im Herzen des oberen Isergebiets. Die Stadt verbindet eine markante neuromanische Kirche, erhaltene Handwerkerhäuser in Blockbauweise und die Lebensgeschichten bedeutender tschechischer Politiker und Schriftsteller.',
    support: 'Auf der Europe-Explorer-Karte entdecken Sie die historische Innenstadt von Semily, ihre Denkmäler im Isertal und weitere Orte des Riesengebirgsvorlands.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Semily – eine Stadt des Flusses, des Handwerks und prägender Persönlichkeiten',
    story: 'Semily entstand im Tal der Iser, deren Wasser lange Mühlen und Werkstätten antrieb. Handel, Weberei, Leinenherstellung und Holzverarbeitung prägten den Ort. Aufschwung brachte die 1858 eröffnete Eisenbahn Pardubice–Liberec. Das Stadtbild prägt die neuromanische Kirche St. Peter und Paul, 1911 nach Plänen von Bohumil Štěrba fertiggestellt. Ihr Turm besitzt einen Aussichtsumgang in 39,5 Metern Höhe, zu dem 122 Stufen führen. Drei Blockhäuser in der Jílovecká-Straße erinnern an das ältere Semily. Im roten Haus erfahren Besucher mehr über die Feilenherstellung; weitere Ausstellungen zeigen Volksheilkunde. Museum und Isergalerie befinden sich im Geburtshaus des Schriftstellers Ivan Olbracht. Mit Semily verbunden sind auch sein Vater Antal Stašek und Politiker František Ladislav Rieger.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Aussichtsumgang der Kirche St. Peter und Paul liegt 39,5 Meter hoch. Er ist über 122 Stufen erreichbar.',
    imageAlt: 'Neuromanische Kirche St. Peter und Paul in Semily mit ihrem hohen Turm',
    back: 'Zurück nach Tschechien'
  },
  en: {
    locale: 'en_US',
    title: 'Semily – a town on the Jizera, traditional timber houses and Rieger’s home | Europe Explorer',
    description: 'Discover Semily in the Upper Jizera region. Explore the Church of St Peter and Paul, the Jílovecká timber houses, the regional museum and the stories of Rieger and Olbracht.',
    kicker: 'A town between the deep Jizera valley and the Bohemian foothills',
    lead: 'Semily lies in the Jizera valley at the heart of the Upper Jizera region. Its character brings together a striking Neo-Romanesque church, preserved timber homes of local craftspeople and the stories of influential Czech politicians and writers.',
    support: 'Explore Semily’s historic centre, landmarks in the Jizera valley and places across the wider foothills on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'Semily – a town shaped by its river, crafts and remarkable people',
    story: 'Semily grew in the Jizera valley, where the river powered mills and workshops for centuries. Alongside farming and trade, weaving, linen production and woodworking shaped local life. The Pardubice–Liberec railway, opened in 1858, helped industry expand. The skyline is marked by the Neo-Romanesque Church of St Peter and Paul, completed in 1911 to a design by Bohumil Štěrba. Its tower has a viewing gallery 39.5 metres above ground, reached by 122 steps. Three timber houses on Jílovecká Street recall old Semily. The red cottage presents traditional file-making; nearby displays explore folk healing. The Museum and Jizera Gallery occupy the birthplace of writer Ivan Olbracht. The town is also linked with Antal Stašek and František Ladislav Rieger.',
    factLabel: 'Did you know?',
    fact: 'The viewing gallery of the Church of St Peter and Paul stands 39.5 metres above the ground and is reached by 122 steps.',
    imageAlt: 'Neo-Romanesque Church of Saints Peter and Paul in Semily with its tall tower',
    back: 'Back to Czechia'
  },
  es: {
    locale: 'es_ES',
    title: 'Semily – una ciudad junto al Jizera, casas tradicionales y la tierra de Rieger | Europe Explorer',
    description: 'Descubre Semily, en la región del alto Jizera. Conoce la iglesia de San Pedro y San Pablo, las casas de madera de Jílovecká, el museo regional y las historias de Rieger y Olbracht.',
    kicker: 'Una ciudad entre el profundo valle del Jizera y las estribaciones de Bohemia',
    lead: 'Semily se encuentra en el valle del río Jizera, en el corazón del Alto Pojizeří. Su identidad reúne una destacada iglesia neorrománica, antiguas casas de madera de artesanos y las historias de importantes políticos y escritores checos.',
    support: 'En el mapa de Europe Explorer puedes explorar el centro histórico de Semily, sus monumentos junto al Jizera y otros lugares de las estribaciones cercanas.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Semily – una ciudad marcada por el río, los oficios y sus grandes figuras',
    story: 'Semily creció en el valle del Jizera, cuyas aguas movieron molinos y talleres. Junto a la agricultura y el comercio prosperaron el tejido, el lino y el trabajo de la madera. El ferrocarril Pardubice–Liberec, inaugurado en 1858, impulsó el desarrollo local. La ciudad está marcada por la iglesia neorrománica de San Pedro y San Pablo, terminada en 1911 según el proyecto de Bohumil Štěrba. Su torre tiene una galería panorámica a 39,5 metros, accesible tras subir 122 escalones. Tres casas de madera en la calle Jílovecká recuerdan el antiguo Semily. La casa roja presenta la fabricación de limas y otras salas muestran la medicina popular. El Museo y la Galería del Jizera ocupan la casa natal del escritor Ivan Olbracht. Semily también está vinculada a Antal Stašek y František Ladislav Rieger.',
    factLabel: '¿Sabías que…?',
    fact: 'La galería panorámica de la iglesia de San Pedro y San Pablo se encuentra a 39,5 metros de altura y se alcanza tras subir 122 escalones.',
    imageAlt: 'Iglesia neorrománica de San Pedro y San Pablo en Semily con su alta torre',
    back: 'Volver a Chequia'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Semily – ville de la Jizera, maisons traditionnelles et terre de Rieger | Europe Explorer',
    description: 'Découvrez Semily, dans la haute vallée de la Jizera. Explorez l’église Saints-Pierre-et-Paul, les maisons en bois de la rue Jílovecká, le musée régional et les figures de Rieger et Olbracht.',
    kicker: 'Une ville entre la profonde vallée de la Jizera et les contreforts de Bohême',
    lead: 'Semily se trouve dans la vallée de la Jizera, au cœur du Haut-Pojizeří. Son identité associe une remarquable église néoromane, des maisons en bois préservées et les histoires de personnalités tchèques de la politique et de la littérature.',
    support: 'La carte Europe Explorer vous invite à découvrir le centre historique de Semily, ses monuments dans la vallée de la Jizera et les sites des contreforts voisins.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Semily – une ville façonnée par sa rivière, ses métiers et ses grandes figures',
    story: 'Semily s’est développée dans la vallée de la Jizera, dont les eaux ont fait tourner moulins et ateliers. Le tissage, la toile et le travail du bois complétaient l’agriculture et le commerce. La ligne Pardubice–Liberec, ouverte en 1858, a favorisé l’essor de la ville. Son paysage est marqué par l’église néoromane Saints-Pierre-et-Paul, achevée en 1911 d’après les plans de Bohumil Štěrba. Sa tour abrite une galerie panoramique à 39,5 mètres, accessible par 122 marches. Trois maisons en bois de la rue Jílovecká évoquent l’ancien Semily. La maison rouge présente la fabrication des limes ; d’autres espaces évoquent la médecine populaire. Le Musée et la Galerie de la Jizera occupent la maison natale d’Ivan Olbracht. La ville est aussi liée à Antal Stašek et František Ladislav Rieger.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La galerie panoramique de l’église Saints-Pierre-et-Paul se trouve à 39,5 mètres de hauteur et s’atteint par 122 marches.',
    imageAlt: 'Église néoromane Saints-Pierre-et-Paul à Semily et sa haute tour',
    back: 'Retour en Tchéquie'
  },
  it: {
    locale: 'it_IT',
    title: 'Semily – la città sulla Jizera, le case tradizionali e la terra di Rieger | Europe Explorer',
    description: 'Scopri Semily, nell’Alta valle della Jizera. Visita la chiesa dei Santi Pietro e Paolo, le case in legno di Jílovecká, il museo regionale e le storie di Rieger e Olbracht.',
    kicker: 'Una città tra la profonda valle della Jizera e le pendici della Boemia',
    lead: 'Semily sorge nella valle della Jizera, nel cuore dell’Alto Pojizeří. La città unisce una notevole chiesa neoromanica, antiche case in legno degli artigiani e le storie di importanti politici e scrittori cechi.',
    support: 'Sulla mappa di Europe Explorer puoi esplorare il centro storico di Semily, i monumenti nella valle della Jizera e altri luoghi delle vicine colline pedemontane.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Semily – una città plasmata dal fiume, dai mestieri e dai suoi personaggi',
    story: 'Semily si sviluppò nella valle della Jizera, le cui acque alimentarono mulini e officine. Si diffusero la tessitura, la produzione di tele e la lavorazione del legno. La ferrovia Pardubice–Liberec, aperta nel 1858, favorì la crescita locale. Il profilo urbano è segnato dalla chiesa neoromanica dei Santi Pietro e Paolo, completata nel 1911 su progetto di Bohumil Štěrba. La torre ospita una galleria panoramica a 39,5 metri, raggiungibile salendo 122 gradini. Tre case in legno di via Jílovecká raccontano la Semily di un tempo. La casa rossa presenta la lavorazione delle lime e altre sale la medicina popolare. Il Museo e la Galleria della Jizera si trovano nella casa natale di Ivan Olbracht. La città è legata anche ad Antal Stašek e František Ladislav Rieger.',
    factLabel: 'Lo sapevi?',
    fact: 'La galleria panoramica della chiesa dei Santi Pietro e Paolo si trova a 39,5 metri di altezza ed è raggiungibile salendo 122 gradini.',
    imageAlt: 'Chiesa neoromanica dei Santi Pietro e Paolo a Semily con la sua alta torre',
    back: 'Torna in Cechia'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Semily – stad aan de Jizera, traditionele houten huizen en de geboortegrond van Rieger | Europe Explorer',
    description: 'Ontdek Semily in het Boven-Jizeragebied. Bekijk de Sint-Petrus-en-Pauluskerk, de houten huizen in de Jíloveckástraat, het streekmuseum en de verhalen van Rieger en Olbracht.',
    kicker: 'Een stad tussen het diepe Jizeradal en de Boheemse uitlopers',
    lead: 'Semily ligt in het dal van de Jizera, in het hart van het Boven-Pojizeří. De stad combineert een opvallende neoromaanse kerk, bewaard gebleven houten ambachtshuizen en de verhalen van invloedrijke Tsjechische politici en schrijvers.',
    support: 'Ontdek op de Europe Explorer-kaart het historische centrum van Semily, monumenten in het Jizeradal en andere plekken in de omliggende uitlopers.',
    cta: 'Verken op de kaart',
    storyTitle: 'Semily – een stad gevormd door de rivier, ambachten en bijzondere inwoners',
    story: 'Semily groeide in het dal van de Jizera, waarvan het water molens en werkplaatsen aandreef. Naast landbouw en handel ontwikkelden zich weven, linnenproductie en houtbewerking. De spoorlijn Pardubice–Liberec, geopend in 1858, gaf de plaats een impuls. Het stadsbeeld wordt bepaald door de neoromaanse Sint-Petrus-en-Pauluskerk, voltooid in 1911 naar een ontwerp van Bohumil Štěrba. De toren heeft een uitzichtgalerij op 39,5 meter hoogte, bereikbaar via 122 treden. Drie houten huizen in de Jíloveckástraat herinneren aan het oude Semily. Het rode huis toont het ambachtelijke vijlenmaken; andere tentoonstellingen belichten volksgeneeskunde. Het Museum en de Jizera-galerie zijn gevestigd in het geboortehuis van Ivan Olbracht. Antal Stašek en František Ladislav Rieger zijn eveneens met de stad verbonden.',
    factLabel: 'Wist je dat?',
    fact: 'De uitzichtgalerij van de Sint-Petrus-en-Pauluskerk bevindt zich 39,5 meter boven de grond en is bereikbaar via 122 treden.',
    imageAlt: 'Neoromaanse Sint-Petrus-en-Pauluskerk in Semily met haar hoge toren',
    back: 'Terug naar Tsjechië'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view:'map', country:'CZ', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const region = regionRegistry.regions.find(item => item.id === 'cz-north-bohemia')
  const regionIsLinkable = region && region.record_status === 'active' && ['source_implemented','published'].includes(region.publication_status) && region.source_file && region.route && region.supported_languages.includes(lang)
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type':'ListItem', position:1, name:COUNTRY[lang], item:SITE + '/' + lang + '/places/czechia' },
    ...(regionIsLinkable ? [{ '@type':'ListItem', position:2, name:REGION[lang], item:SITE + '/' + lang + region.route }] : []),
    { '@type':'ListItem', position:regionIsLinkable ? 3 : 2, name:'Semily', item:canonical }
  ]
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Semily', alternateName:['Semil','Semille'], containedInPlace:{ '@type':'AdministrativeArea', name:'Liberecký kraj, Czechia' }, description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:REPRESENTATIVE.lat, longitude:REPRESENTATIVE.lon } },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:breadcrumbItems }
  ]
  const html = '<!doctype html>\n<html lang="' + lang + '">\n<head>\n' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">\n' +
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates + '\n' +
    '<meta name="robots" content="index,follow,max-image-preview:large">\n' +
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">\n' +
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">\n' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g,'\\u003c') + '</script>\n' +
    '<style>\n' +
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);\n' +
    ':root{font-family:"DM Sans",sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}\n' +
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px "DM Mono",monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n' +
    '.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}\n' +
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px "DM Mono",monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n' +
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n' +
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px "DM Mono",monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n' +
    '</style>\n</head>\n<body><div class="shell">\n' +
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>\n' +
    '<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span>' +
    (regionIsLinkable ? '<a href="/' + lang + region.route + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span>' : '') +
    '<span aria-current="page">Semily</span></nav>\n' +
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>Semily</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>\n' +
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1660" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>\n' +
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section></main>\n' +
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>\n' +
    '</div></body></html>'
  return new Response(html, { headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'} })
}
