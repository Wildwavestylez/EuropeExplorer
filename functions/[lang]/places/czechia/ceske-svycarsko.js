import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/ceske-svycarsko'
const ID = 'cz-ceske-svycarsko'
const NAME = 'České Švýcarsko'
const PARENT = {
  name: { cs: 'Severní Čechy', de: 'Nordböhmen', en: 'Northern Bohemia', es: 'Bohemia del Norte', fr: 'Bohême du Nord', it: 'Boemia settentrionale', nl: 'Noord-Bohemen' },
  route: '/places/czechia/north-bohemia'
}
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const CENTER = { lat: 50.85865, lon: 14.348877, zoom: 10 }
const DESTINATION = { lat: 50.85865, lon: 14.348877 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nationalpark_B%C3%B6hmische_Schweiz_20260920_Na_Z%C3%A1me%C4%8Dku_Aussicht_10.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Nationalpark_B%C3%B6hmische_Schweiz_20260920_Na_Z%C3%A1me%C4%8Dku_Aussicht_10.jpg',
  author: 'NutzerAusBerlin',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
}

const STORY = {
  cs: {
    title: 'Pískovcová krajina, kterou kdysi pokrývalo moře',
    text: 'Skalní města Českého Švýcarska začala vznikat v době, kdy tuto část Evropy pokrývalo mělké křídové moře. Před zhruba 95 miliony let sem řeky přinášely vrstvy písku, z nichž se postupně vytvořil mocný pískovcový masiv. Po ústupu moře začala krajinu přetvářet voda, vítr, mráz i gravitace. Vznikly skalní věže, úzké rokle, převisy a hluboká údolí Labe, Kamenice a Křinice. Právě střídání otevřených plošin a sevřených soutěsek dává oblasti její nezaměnitelný charakter. Národní park byl vyhlášen 1. ledna 2000 a chrání nejen nápadné skalní útvary, ale také pestré lesní prostředí a druhy, které jsou na ně vázány. České Švýcarsko přitom nekončí na státní hranici: na německé straně plynule navazuje Národní park Saské Švýcarsko.'
  },
  de: {
    title: 'Eine Sandsteinlandschaft, die einst vom Meer bedeckt war',
    text: 'Die Felsenwelt der Böhmischen Schweiz entstand in einer Zeit, als ein flaches Kreidemeer diesen Teil Europas bedeckte. Vor rund 95 Millionen Jahren lagerten Flüsse hier mächtige Sandschichten ab, aus denen allmählich ein ausgedehntes Sandsteinmassiv wurde. Nachdem sich das Meer zurückgezogen hatte, formten Wasser, Wind, Frost und Schwerkraft die Landschaft weiter. So entstanden Felstürme, schmale Schluchten, Überhänge und die tief eingeschnittenen Täler von Elbe, Kamnitz und Kirnitzsch. Der Wechsel zwischen offenen Felsplateaus und engen Tälern prägt bis heute den besonderen Charakter der Region. Der Nationalpark wurde am 1. Januar 2000 gegründet. Er schützt nicht nur die markanten Felsformationen, sondern auch vielfältige Waldlebensräume und die daran gebundenen Tier- und Pflanzenarten. An der Grenze endet diese Landschaft nicht: Auf deutscher Seite schließt sich der Nationalpark Sächsische Schweiz unmittelbar an.'
  },
  en: {
    title: 'A sandstone landscape shaped beneath an ancient sea',
    text: 'The rock cities of Bohemian Switzerland began to take shape when a shallow Cretaceous sea covered this part of Europe. Around 95 million years ago, rivers carried vast quantities of sand into the basin, gradually forming a thick sandstone mass. After the sea retreated, water, wind, frost and gravity continued to reshape it. They carved towers, narrow ravines, overhangs and the deep valleys of the Elbe, Kamenice and Křinice rivers. The contrast between open sandstone plateaus and enclosed gorges gives the landscape its distinctive character. Bohemian Switzerland National Park was established on 1 January 2000. Its purpose reaches beyond protecting dramatic rock formations: it also safeguards varied woodland habitats and the plants and animals that depend on them. The landscape does not stop at the state border. On the German side, the national park continues seamlessly into Saxon Switzerland, creating one connected sandstone world.'
  },
  es: {
    title: 'Un paisaje de arenisca nacido bajo un antiguo mar',
    text: 'Las ciudades rocosas de la Suiza de Bohemia comenzaron a formarse cuando un mar cretácico poco profundo cubría esta parte de Europa. Hace unos 95 millones de años, los ríos depositaron enormes capas de arena que, con el tiempo, se transformaron en un macizo de arenisca. Tras retirarse el mar, el agua, el viento, las heladas y la gravedad siguieron modelando el relieve. Así surgieron torres rocosas, gargantas estrechas, abrigos y los profundos valles del Elba y de los ríos Kamenice y Křinice. El contraste entre las mesetas abiertas y los desfiladeros encajados define el carácter de la zona. El Parque Nacional de la Suiza de Bohemia se creó el 1 de enero de 2000. Protege tanto las formaciones rocosas como los diversos bosques y las especies que dependen de ellos. El paisaje tampoco termina en la frontera: en Alemania continúa de forma natural en el Parque Nacional de la Suiza Sajona.'
  },
  fr: {
    title: 'Un paysage de grès façonné sous une ancienne mer',
    text: 'Les cités rocheuses de la Suisse bohémienne ont commencé à se former à l’époque où une mer peu profonde du Crétacé recouvrait cette partie de l’Europe. Il y a environ 95 millions d’années, les cours d’eau y ont déposé d’épaisses couches de sable, qui ont peu à peu constitué un vaste massif de grès. Après le retrait de la mer, l’eau, le vent, le gel et la gravité ont poursuivi le travail. Ils ont sculpté des tours rocheuses, des ravins étroits, des abris sous roche et les vallées profondes de l’Elbe, de la Kamenice et de la Křinice. L’alternance entre plateaux ouverts et gorges encaissées donne à la région son caractère singulier. Le parc national de la Suisse bohémienne a été créé le 1er janvier 2000. Il protège les formations rocheuses, mais aussi des milieux forestiers variés et les espèces qui en dépendent. De l’autre côté de la frontière, le paysage se prolonge dans le parc national de la Suisse saxonne.'
  },
  it: {
    title: 'Un paesaggio di arenaria nato sotto un antico mare',
    text: 'Le città rocciose della Svizzera Boema iniziarono a formarsi quando un mare cretacico poco profondo ricopriva questa parte d’Europa. Circa 95 milioni di anni fa, i fiumi depositarono enormi strati di sabbia che, nel tempo, formarono un vasto massiccio di arenaria. Dopo il ritiro del mare, acqua, vento, gelo e gravità continuarono a modellare il territorio. Nacquero così torri rocciose, gole strette, ripari e le profonde valli dell’Elba e dei fiumi Kamenice e Křinice. Il contrasto tra altopiani aperti e gole incassate definisce il carattere del paesaggio. Il Parco nazionale della Svizzera Boema è stato istituito il 1º gennaio 2000. Protegge non soltanto le spettacolari formazioni rocciose, ma anche habitat forestali diversi e le specie che vi vivono. Il paesaggio prosegue oltre il confine: sul versante tedesco si collega senza interruzioni al Parco nazionale della Svizzera Sassone.'
  },
  nl: {
    title: 'Een zandsteenlandschap gevormd onder een oeroude zee',
    text: 'De rotssteden van Boheems Zwitserland ontstonden in een tijd waarin een ondiepe Krijtzee dit deel van Europa bedekte. Ongeveer 95 miljoen jaar geleden voerden rivieren grote hoeveelheden zand aan, die geleidelijk een dik zandsteenmassief vormden. Nadat de zee was verdwenen, bleven water, wind, vorst en zwaartekracht het landschap veranderen. Zo ontstonden rotstorens, smalle kloven, overhangende rotsen en de diepe dalen van de Elbe, Kamenice en Křinice. De afwisseling van open rotsplateaus en nauwe ravijnen geeft het gebied zijn eigen karakter. Nationaal Park Boheems Zwitserland werd op 1 januari 2000 opgericht. Het beschermt niet alleen de opvallende rotsformaties, maar ook uiteenlopende boshabitats en de planten en dieren die daarvan afhankelijk zijn. Het landschap houdt niet op bij de grens: aan Duitse zijde sluit Nationaal Park Sächsische Schweiz er direct op aan.'
  }
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'České Švýcarsko – národní park pískovcových skal, soutěsek a lesů | Europe Explorer',
    description: 'Objevte Národní park České Švýcarsko: pískovcová skalní města, hluboké soutěsky, lesy, řeku Kamenici i krajinu navazující na Saské Švýcarsko.',
    kicker: 'Skalní města, hluboké soutěsky a lesy na severu Čech',
    hook: 'České Švýcarsko je krajinou, v níž se pískovcové věže zvedají nad lesy a řeky se zařezávají do hlubokých kaňonů. Národní park chrání mnohem víc než jedinou slavnou skalní bránu: je to rozsáhlý svět roklí, vyhlídek, lesních údolí a tichých plošin na česko-německém pomezí.',
    support: 'Mapa otevírá širší oblast národního parku a jeho okolí. Zobrazený bod slouží jako orientační střed, nikoli jako přesná hranice chráněného území.',
    cta: 'Prozkoumat České Švýcarsko na mapě',
    tag: 'NÁRODNÍ PARK',
    back: 'Zpět na Severní Čechy',
    factLabel: 'Věděli jste?',
    fact: 'Národní park byl vyhlášen 1. ledna 2000 a jeho rozloha činí přibližně 79 km².',
    imageAlt: 'Pískovcová krajina Českého Švýcarska s členitými skalními stěnami a lesy'
  },
  de: {
    locale: 'de_DE',
    title: 'Böhmische Schweiz – Nationalpark aus Sandsteinfelsen, Schluchten und Wäldern | Europe Explorer',
    description: 'Entdecken Sie den Nationalpark Böhmische Schweiz mit Sandsteinfelsen, tiefen Schluchten, Wäldern, der Kamnitz und dem Übergang zur Sächsischen Schweiz.',
    kicker: 'Felsstädte, tiefe Schluchten und Wälder in Nordböhmen',
    hook: 'Die Böhmische Schweiz ist eine Landschaft, in der Sandsteintürme über den Wäldern aufragen und Flüsse tiefe Schluchten gegraben haben. Der Nationalpark schützt weit mehr als ein berühmtes Felsentor: ein weites Geflecht aus Schluchten, Aussichtspunkten, bewaldeten Tälern und stillen Hochflächen an der tschechisch-deutschen Grenze.',
    support: 'Die Karte öffnet den weiteren Bereich des Nationalparks und seiner Umgebung. Der Kartenmittelpunkt dient der Orientierung und zeigt keine exakte Schutzgebietsgrenze.',
    cta: 'Die Böhmische Schweiz auf der Karte entdecken',
    tag: 'NATIONALPARK',
    back: 'Zurück nach Nordböhmen',
    factLabel: 'Schon gewusst?',
    fact: 'Der Nationalpark wurde am 1. Januar 2000 gegründet und ist rund 79 km² groß.',
    imageAlt: 'Sandsteinlandschaft der Böhmischen Schweiz mit zerklüfteten Felswänden und Wäldern'
  },
  en: {
    locale: 'en_GB',
    title: 'Bohemian Switzerland – a national park of sandstone cliffs, gorges and forests | Europe Explorer',
    description: 'Explore Bohemian Switzerland National Park: sandstone rock cities, deep gorges, forests, the Kamenice River and landscapes continuing into Saxon Switzerland.',
    kicker: 'Rock cities, deep gorges and forests in northern Czechia',
    hook: 'Bohemian Switzerland is a landscape where sandstone towers rise above forests and rivers cut through deep canyons. The national park protects far more than one famous natural arch: it is a wider world of ravines, viewpoints, wooded valleys and quiet plateaus along the Czech-German border.',
    support: 'The map opens a broad view of the national park and its surroundings. Its centre is an orientation point, not an exact boundary of the protected area.',
    cta: 'Explore Bohemian Switzerland on the map',
    tag: 'NATIONAL PARK',
    back: 'Back to Northern Bohemia',
    factLabel: 'Did you know?',
    fact: 'The national park was established on 1 January 2000 and covers approximately 79 km².',
    imageAlt: 'Sandstone landscape of Bohemian Switzerland with rugged cliffs and forests'
  },
  es: {
    locale: 'es_ES',
    title: 'Suiza de Bohemia – parque nacional de rocas, gargantas y bosques | Europe Explorer',
    description: 'Explora el Parque Nacional de la Suiza de Bohemia: ciudades rocosas de arenisca, gargantas profundas, bosques y el río Kamenice.',
    kicker: 'Ciudades rocosas, gargantas profundas y bosques del norte de Chequia',
    hook: 'La Suiza de Bohemia es un paisaje donde las torres de arenisca se elevan sobre los bosques y los ríos se encajan en profundos cañones. El parque nacional protege mucho más que un arco rocoso famoso: un mundo de gargantas, miradores, valles boscosos y mesetas tranquilas junto a la frontera entre Chequia y Alemania.',
    support: 'El mapa muestra una vista amplia del parque nacional y sus alrededores. El punto central es una referencia de orientación, no el límite exacto del espacio protegido.',
    cta: 'Explorar la Suiza de Bohemia en el mapa',
    tag: 'PARQUE NACIONAL',
    back: 'Volver a Bohemia del Norte',
    factLabel: '¿Sabías que…?',
    fact: 'El parque nacional se creó el 1 de enero de 2000 y ocupa aproximadamente 79 km².',
    imageAlt: 'Paisaje de arenisca de la Suiza de Bohemia con paredes rocosas y bosques'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Suisse bohémienne – parc national de falaises de grès, gorges et forêts | Europe Explorer',
    description: 'Découvrez le parc national de la Suisse bohémienne : cités de grès, gorges profondes, forêts et rivière Kamenice.',
    kicker: 'Cités rocheuses, gorges profondes et forêts du nord de la Tchéquie',
    hook: 'La Suisse bohémienne est un paysage où les tours de grès dominent les forêts et où les rivières s’enfoncent dans de profonds canyons. Le parc national protège bien davantage qu’une arche célèbre : un vaste ensemble de ravins, de belvédères, de vallées boisées et de plateaux paisibles à la frontière tchéco-allemande.',
    support: 'La carte présente une vue d’ensemble du parc national et de ses environs. Son centre sert de repère et ne représente pas la limite exacte de la zone protégée.',
    cta: 'Explorer la Suisse bohémienne sur la carte',
    tag: 'PARC NATIONAL',
    back: 'Retour en Bohême du Nord',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le parc national a été créé le 1er janvier 2000 et couvre environ 79 km².',
    imageAlt: 'Paysage de grès de la Suisse bohémienne avec falaises découpées et forêts'
  },
  it: {
    locale: 'it_IT',
    title: 'Svizzera Boema – parco nazionale di rocce, gole e foreste | Europe Explorer',
    description: 'Scopri il Parco nazionale della Svizzera Boema: città di arenaria, gole profonde, foreste, il fiume Kamenice e la vicina Svizzera Sassone.',
    kicker: 'Città rocciose, gole profonde e foreste nel nord della Cechia',
    hook: 'La Svizzera Boema è un paesaggio in cui torri di arenaria emergono sopra i boschi e i fiumi scavano profondi canyon. Il parco nazionale protegge molto più di un celebre arco naturale: un vasto mondo di gole, punti panoramici, valli boscose e altopiani silenziosi lungo il confine tra Cechia e Germania.',
    support: 'La mappa mostra un’ampia veduta del parco nazionale e dei suoi dintorni. Il centro è un punto di orientamento, non il confine esatto dell’area protetta.',
    cta: 'Esplora la Svizzera Boema sulla mappa',
    tag: 'PARCO NAZIONALE',
    back: 'Torna alla Boemia settentrionale',
    factLabel: 'Lo sapevi?',
    fact: 'Il parco nazionale è stato istituito il 1º gennaio 2000 e si estende per circa 79 km².',
    imageAlt: 'Paesaggio di arenaria della Svizzera Boema con pareti rocciose e foreste'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Boheems Zwitserland – nationaal park met zandsteenrotsen, kloven en bossen | Europe Explorer',
    description: 'Ontdek Nationaal Park Boheems Zwitserland: zandsteenrotsen, diepe kloven, bossen, de Kamenice en het aangrenzende Saksisch Zwitserland.',
    kicker: 'Rotssteden, diepe kloven en bossen in Noord-Tsjechië',
    hook: 'Boheems Zwitserland is een landschap waar zandstenen torens boven de bossen uitsteken en rivieren diepe kloven hebben uitgesleten. Het nationale park beschermt veel meer dan één beroemde rotsboog: een uitgestrekt gebied met ravijnen, uitzichtpunten, beboste dalen en stille plateaus langs de Tsjechisch-Duitse grens.',
    support: 'De kaart toont een ruim overzicht van het nationale park en de omgeving. Het middelpunt is een oriëntatiepunt en geen exacte grens van het beschermde gebied.',
    cta: 'Boheems Zwitserland op de kaart verkennen',
    tag: 'NATIONAAL PARK',
    back: 'Terug naar Noord-Bohemen',
    factLabel: 'Wist je dat?',
    fact: 'Het nationale park werd opgericht op 1 januari 2000 en beslaat ongeveer 79 km².',
    imageAlt: 'Zandsteenlandschap van Boheems Zwitserland met grillige rotswanden en bossen'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === ID)
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const story = STORY[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: NAME,
      alternateName: ['Bohemian Switzerland', 'Böhmische Schweiz', 'Suiza de Bohemia', 'Suisse bohémienne', 'Svizzera Boema', 'Boheems Zwitserland'],
      containedInPlace: { '@type': 'Country', name: 'Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon },
      description: t.description,
      url: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: PARENT.name[lang], item: SITE + '/' + lang + PARENT.route },
        { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:500px;padding:clamp(54px,8vw,100px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:900px;position:relative;z-index:2}.eyebrow,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.kicker{margin-top:27px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:850px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.78;margin:0}.map-support{max-width:850px;color:#9eafb9;font-size:14px;line-height:1.7;margin:18px 0 0}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:260px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.hero-photo{max-width:1180px;margin:0 auto;padding:0 clamp(23px,7vw,100px) 28px}.hero-photo img{display:block;width:100%;height:auto;object-fit:contain}.hero-photo figcaption{margin-top:8px;color:#8fa0ad;font:11px 'DM Mono',monospace}.hero-photo a{color:#d8a36a;text-decoration:none}.story{max-width:950px;margin:0 auto;padding:36px clamp(23px,7vw,100px) 28px}.story-label,.fact-label{color:#e5a45f;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.story h2{font:600 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:10px 0 18px}.story>p:last-child{font-size:16px;line-height:1.85;color:#c3cdd3;margin:0}.fact{max-width:950px;margin:0 auto 34px;padding:0 clamp(23px,7vw,100px);color:#aab7c0;font-size:14px;line-height:1.7}.fact strong{display:block;color:#e5a45f;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:8px}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg);pointer-events:none}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font:9px 'DM Mono',monospace;letter-spacing:1px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:62px 23px 54px;min-height:0}.hero h1{letter-spacing:-1.8px}.hook{font-size:16px;line-height:1.65}.cta{width:100%;min-width:0}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="copy">
<nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${PARENT.route}">${escapeHtml(PARENT.name[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav>
<div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
</div></section>
<figure class="hero-photo"><img src="${PHOTO.src}" width="1600" height="1200" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async"><figcaption><a href="${PHOTO.filePage}">© ${escapeHtml(PHOTO.author)} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a></figcaption></figure>
<section class="story"><p class="story-label">${escapeHtml(t.tag)}</p><h2>${escapeHtml(story.title)}</h2><p>${escapeHtml(story.text)}</p></section>
<aside class="fact"><strong>${escapeHtml(t.factLabel)}</strong>${escapeHtml(t.fact)}</aside>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${PARENT.route}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
