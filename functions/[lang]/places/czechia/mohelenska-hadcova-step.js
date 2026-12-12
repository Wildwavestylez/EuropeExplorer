import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/mohelenska-hadcova-step'
const DESTINATION_ID = 'cz-mohelenska-hadcova-step'
const CENTER = { lat: '49.1094186', lon: '16.1839006', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mohelensk%C3%A1_hadcov%C3%A1_step_%281%29.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mohelensk%C3%A1_hadcov%C3%A1_step_%281%29.jpg',
  author: 'Palickap',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ', title: 'Mohelenská hadcová step – unikátní krajina na serpentinitu | Europe Explorer',
    description: 'Objevte národní přírodní rezervaci Mohelenská hadcová step, její teplomilnou flóru, skalní svahy a meandr Jihlavy zvaný Čertův ocas.',
    kicker: 'Národní přírodní rezervace · Vysočina',
    lead: 'Na tmavém hadcovém podloží nad meandrem Jihlavy vznikl neobyčejný svět teplomilných rostlin, skalních stepí a vzácných druhů.',
    support: 'Mapa Europe Exploreru vám ukáže rezervaci, vyhlídky i další zajímavá místa v okolní krajině.',
    cta: 'Prozkoumat na mapě', storyTitle: 'Step, kterou vytvořila hornina a slunce',
    factLabel: 'Věděli jste?', fact: 'Mohelenská hadcová step je chráněna už od roku 1933 a její rozloha činí přibližně 109 hektarů.',
    imageAlt: 'Skalnaté a travnaté svahy Mohelenské hadcové stepi nad údolím řeky Jihlavy',
    back: 'Zpět na Vysočinu',
    story: 'Mohelenská hadcová step leží nad hlubokým meandrem řeky Jihlavy, kterému se říká Čertův ocas. Její podobu určuje hadec neboli serpentinit: tmavá hornina bohatá na hořčík, která se na slunci rychle zahřívá a vytváří neobvyklé podmínky pro život. Na výslunných skalních svazích proto rostou zakrslé formy rostlin i druhy, které jinde v Česku téměř nenajdeme. K botanickým zvláštnostem patří kapradiny vázané na hadcové podloží, například sleziník hadcový. Rezervace o rozloze téměř 109 hektarů je chráněna od roku 1933. Krajinu tvoří skalní výchozy, stepní trávníky a výhledy do údolí, nad nímž se v dálce rýsují chladicí věže Dukovan. Nejlépe ji poznáte z vyznačených naučných okruhů; mimo značené trasy je vstup kvůli ochraně citlivých stanovišť zakázán.'
  },
  de: {
    locale: 'de_DE', title: 'Mohelno-Serpentinensteppe – seltene Steppenlandschaft | Europe Explorer',
    description: 'Entdecken Sie das Naturschutzgebiet Mohelno mit Serpentinitfelsen, wärmeliebenden Pflanzen und dem Jihlava-Mäander Čertův ocas.',
    kicker: 'Nationales Naturreservat · Vysočina',
    lead: 'Auf dunklem Serpentinitgestein über einer Flussschleife der Jihlava entstand eine ungewöhnliche Welt aus Trockenrasen und seltenen Pflanzen.',
    support: 'Die Europe-Explorer-Karte zeigt das Schutzgebiet, Aussichtspunkte und weitere Orte in der Umgebung.',
    cta: 'Auf der Karte entdecken', storyTitle: 'Eine Steppe aus Stein und Sonnenwärme',
    factLabel: 'Schon gewusst?', fact: 'Das rund 109 Hektar große Gebiet steht bereits seit 1933 unter Naturschutz.',
    imageAlt: 'Felsige und grasbewachsene Hänge der Mohelno-Serpentinensteppe über dem Tal der Jihlava',
    back: 'Zurück nach Vysočina',
    story: 'Die Mohelno-Serpentinensteppe liegt oberhalb einer Schleife der Jihlava, die Čertův ocas – Teufelsschwanz – heißt. Ihr Charakter hängt mit Serpentinit zusammen: Das dunkle, magnesiumreiche Gestein erwärmt sich stark und schafft ungewöhnliche Lebensbedingungen. An den warmen Felshängen wachsen kleinwüchsige Pflanzen und seltene Arten. Einige Farne sind eng an diesen besonderen Boden gebunden. Das knapp 109 Hektar große Gebiet steht seit 1933 unter Naturschutz. Felsrippen, Trockenrasen und weite Blicke ins Flusstal prägen die Landschaft; am Horizont erscheinen die Kühltürme von Dukovany. Markierte Lehrpfade erschließen das Gebiet. Abseits der Wege ist der Zutritt zum Schutz der empfindlichen Lebensräume verboten.'
  },
  en: {
    locale: 'en_GB', title: 'Mohelno Serpentine Steppe – a rare landscape | Europe Explorer',
    description: 'Explore Mohelno Serpentine Steppe, a protected reserve of serpentine rock, rare plants and the dramatic Jihlava River meander.',
    kicker: 'National Nature Reserve · Vysočina',
    lead: 'Above a great bend in the Jihlava, serpentine rock and summer heat sustain a rare steppe habitat unlike the surrounding highlands.',
    support: 'The Europe Explorer map helps you find the reserve, viewpoints and other places across the surrounding countryside.',
    cta: 'Explore on the map', storyTitle: 'A steppe shaped by stone and sunlight',
    factLabel: 'Did you know?', fact: 'The reserve covers almost 109 hectares and has been protected since 1933.',
    imageAlt: 'Rocky grass-covered slopes of Mohelno Serpentine Steppe above the Jihlava River valley',
    back: 'Back to Vysočina',
    story: 'Mohelno Serpentine Steppe overlooks a meander of the Jihlava River known as Čertův ocas, or Devil’s Tail. Its character comes from serpentine, a dark magnesium-rich rock that heats quickly in sunlight and creates unusual conditions for life. Warm slopes support miniature plants and rare species. Some ferns are closely tied to this geological bedrock. The reserve covers almost 109 hectares and has been protected since 1933. Rocky outcrops, dry grassland and views across the river valley define the landscape; the cooling towers of Dukovany appear on the horizon. Marked educational trails guide visitors through the site. Leaving the paths is prohibited to protect its fragile habitats. The contrast between bare rock and grassland is striking.'
  },
  es: {
    locale: 'es_ES', title: 'Estepa serpentina de Mohelno – naturaleza singular | Europe Explorer',
    description: 'Descubre la reserva natural de Mohelno, con rocas serpentinas, flora poco común y el meandro del río Jihlava llamado Cola del Diablo.',
    kicker: 'Reserva natural nacional · Vysočina',
    lead: 'Sobre un meandro del Jihlava, la roca serpentina y el calor del sol crean un hábitat estepario excepcional.',
    support: 'El mapa de Europe Explorer muestra la reserva, sus miradores y otros lugares interesantes del entorno.',
    cta: 'Explorar en el mapa', storyTitle: 'Una estepa nacida de la roca y el sol',
    factLabel: '¿Sabías que…?', fact: 'La reserva ocupa casi 109 hectáreas y está protegida desde 1933.',
    imageAlt: 'Laderas rocosas y herbosas de la estepa serpentina de Mohelno sobre el valle del río Jihlava',
    back: 'Volver a Vysočina',
    story: 'La estepa serpentina de Mohelno domina un meandro del río Jihlava conocido como Čertův ocas, la Cola del Diablo. Su carácter se debe a la serpentina, una roca oscura rica en magnesio que se calienta al sol y crea condiciones poco habituales. En las laderas cálidas crecen plantas diminutas y especies raras. Algunos helechos dependen de este sustrato geológico. La reserva ocupa casi 109 hectáreas y está protegida desde 1933. Afloramientos rocosos, pastizales secos y vistas sobre el valle forman un paisaje singular; a lo lejos se distinguen las torres de refrigeración de Dukovany. Los senderos señalizados permiten recorrer la zona. Está prohibido abandonarlos para proteger sus hábitats frágiles.'
  },
  fr: {
    locale: 'fr_FR', title: 'Steppe serpentine de Mohelno – un paysage rare | Europe Explorer',
    description: 'Découvrez la réserve naturelle de Mohelno, ses roches serpentines, sa flore rare et le méandre de la Jihlava appelé queue du diable.',
    kicker: 'Réserve naturelle nationale · Vysočina',
    lead: 'Au-dessus d’un méandre de la Jihlava, la serpentinite et le soleil ont créé un milieu steppique exceptionnel.',
    support: 'La carte Europe Explorer vous aide à repérer la réserve, ses belvédères et les lieux des environs.',
    cta: 'Explorer sur la carte', storyTitle: 'Une steppe façonnée par la roche et le soleil',
    factLabel: 'Le saviez-vous ?', fact: 'La réserve couvre près de 109 hectares et bénéficie d’une protection depuis 1933.',
    imageAlt: 'Pentes rocheuses et herbeuses de la steppe serpentine de Mohelno au-dessus de la vallée de la Jihlava',
    back: 'Retour en Vysočina',
    story: 'La steppe serpentine de Mohelno domine un méandre de la rivière Jihlava, surnommé Čertův ocas, la « queue du diable ». Son caractère vient de la serpentinite, une roche sombre riche en magnésium qui se réchauffe au soleil et crée des conditions écologiques rares. Les versants ensoleillés abritent des plantes de petite taille et des espèces peu communes. Certaines fougères dépendent directement de ce substrat. La réserve couvre près de 109 hectares et est protégée depuis 1933. Affleurements rocheux, pelouses sèches et vues sur la vallée composent ce paysage singulier ; les tours de refroidissement de Dukovany se dessinent au loin. Des sentiers balisés permettent de découvrir le site. Il est interdit de les quitter afin de préserver ces milieux fragiles.'
  },
  it: {
    locale: 'it_IT', title: 'Steppa serpentinica di Mohelno – un paesaggio raro | Europe Explorer',
    description: 'Scopri la riserva naturale di Mohelno, tra rocce serpentinitiche, flora rara e il meandro del fiume Jihlava.',
    kicker: 'Riserva naturale nazionale · Vysočina',
    lead: 'Sopra un’ansa del fiume Jihlava, la serpentinite e il sole creano un habitat steppico davvero particolare.',
    support: 'La mappa Europe Explorer mostra la riserva, i punti panoramici e altri luoghi interessanti nei dintorni.',
    cta: 'Esplora sulla mappa', storyTitle: 'Una steppa modellata dalla roccia e dal sole',
    factLabel: 'Lo sapevi?', fact: 'L’area protetta si estende per quasi 109 ettari ed è tutelata dal 1933.',
    imageAlt: 'Pendii rocciosi ed erbosi della steppa serpentinica di Mohelno sopra la valle del fiume Jihlava',
    back: 'Torna alla Vysočina',
    story: 'La steppa serpentinica di Mohelno domina un meandro del fiume Jihlava chiamato Čertův ocas, la «coda del diavolo». Il suo carattere dipende dalla serpentinite, una roccia scura ricca di magnesio che si scalda al sole e crea condizioni insolite. Sui pendii assolati crescono piante nane e specie rare. Alcune felci dipendono direttamente da questo particolare substrato. L’area protetta si estende per quasi 109 ettari ed è tutelata dal 1933. Affioramenti rocciosi, praterie aride e vedute sulla valle disegnano un paesaggio sorprendente; in lontananza si vedono le torri di raffreddamento di Dukovany. Sentieri segnalati permettono di visitare la zona. È vietato uscire dai percorsi per proteggere gli habitat più delicati.'
  },
  nl: {
    locale: 'nl_NL', title: 'Serpentijnsteppe van Mohelno – bijzonder natuurgebied | Europe Explorer',
    description: 'Ontdek het natuurreservaat Mohelno met serpentijnrotsen, zeldzame planten en de grote rivierbocht van de Jihlava.',
    kicker: 'Nationaal natuurreservaat · Vysočina',
    lead: 'Boven een grote bocht van de Jihlava zorgen serpentijnsteen en zonnewarmte voor een zeldzaam steppegebied.',
    support: 'De Europe Explorer-kaart toont het reservaat, uitzichtpunten en andere interessante plekken in de omgeving.',
    cta: 'Verkennen op de kaart', storyTitle: 'Een steppe gevormd door steen en zon',
    factLabel: 'Wist je dat?', fact: 'Het natuurreservaat beslaat bijna 109 hectare en wordt sinds 1933 beschermd.',
    imageAlt: 'Rotsachtige en met gras begroeide hellingen van de serpentijnsteppe van Mohelno boven de Jihlava-vallei',
    back: 'Terug naar Vysočina',
    story: 'De serpentijnsteppe van Mohelno ligt boven een meander van de rivier de Jihlava, die Čertův ocas – de Duivelsstaart – heet. Het landschap is gevormd door serpentijn, een donker, magnesiumrijk gesteente dat snel opwarmt en bijzondere leefomstandigheden schept. Op de zonnige hellingen groeien dwergplanten en zeldzame soorten. Sommige varens zijn sterk gebonden aan deze bodem. Het natuurreservaat beslaat bijna 109 hectare en wordt sinds 1933 beschermd. Rotsrichels, droge graslanden en weidse uitzichten over de vallei vormen een bijzonder landschap; in de verte staan de koeltorens van Dukovany. Gemarkeerde routes leiden bezoekers door het gebied. Buiten de paden lopen is verboden om de kwetsbare natuur te beschermen.'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const region = (regionRegistry.regions || []).find(item =>
    item.id === 'cz-vysocina' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Vysočina'
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region
      ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>'
      : '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Mohelenská hadcová step</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Mohelenská hadcová step',
      alternateName: ['Mohelno Serpentine Steppe', 'Mohelno-Serpentinensteppe'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 49.1094186, longitude: 16.1839006 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Vysočina, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 3, name: 'Mohelenská hadcová step', item: canonical }
      ]
    }
  ]
  const html = \`<!doctype html><html lang="\${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}"><link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}"><meta property="og:image:alt" content="\${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}"><meta name="twitter:image:alt" content="\${escapeHtml(t.imageAlt)}"><script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main><section class="hero">\${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Mohelenská hadcová step</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="4000" height="3000" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
\${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/\${lang}\${region?.route || '/places/czechia'}">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
