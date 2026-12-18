import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/kanton-thurgau'
const REGION_ID = 'ch-kanton-thurgau'
const CENTER = { lat: 47.555515, lon: 8.897778, zoom: 9 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION = regionRegistry.regions.find(region => region.id === REGION_ID)
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Frauenfeld_Kantonsbibliothek_Thurgau.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Frauenfeld_Kantonsbibliothek_Thurgau.jpg',
  author: 'JoachimKohler-HB',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "name": "Kanton Thurgau",
    "title": "Kanton Thurgau – Bodamské jezero, ovocné sady a historické hrady | Europe Explorer",
    "description": "Objevte Thurgau mezi Bodamským jezerem a předalpím: Frauenfeld, Ittingen, Arenenberg, ovocné sady a cyklotrasy.",
    "kicker": "Švýcarsko mezi Bodamským jezerem, sady a mírnými kopci",
    "hook": "Thurgau leží na severovýchodě Švýcarska mezi Bodamským jezerem, Rýnem a předalpskou krajinou. Zvlněné kopce, ovocné sady a vinice dávají kantonu klidnější tvář než vysoké alpské oblasti. Hlavní město Frauenfeld nabízí historické centrum a hrad; pobřeží jezera a Untersee láká k cyklistice, plavání i výletům lodí. Kláštery a historická sídla připomínají dlouhé kulturní vazby mezi Švýcarskem a jižním Německem.",
    "scope": "Thurgau má rozlohu přibližně 864 km², pět okresů a 80 obcí. Na konci roku 2025 zde žilo 300 097 obyvatel. Nejvyšším bodem je Hohgrat s výškou 991 metrů.",
    "cta": "Prozkoumat kanton na mapě",
    "heading": "Čtyři tváře kantonu Thurgau",
    "intro": "Od kantonálního centra přes jezerní pobřeží až po venkovské sady a historická sídla",
    "areas": [
      [
        "Frauenfeld – kantonální centrum",
        "Frauenfeld spojuje historické centrum, hrad a muzea; je přirozeným výchozím bodem pro poznávání kantonu."
      ]
    ],
    "mapHeading": "Bodamské jezero a Untersee|Pobřežní stezky, přístavy a cyklotrasy nabízejí výhledy přes vodu do Německa a klidná místa k odpočinku.",
    "mapText": "Ovocné sady a zvlněná krajina|Thurgau je známý jabloňovými sady, vinicemi a zelenými kopci. Na jaře krajinu rozjasní květ stromů.",
    "placesHeading": "Ittingen a Arenenberg|Bývalý klášter Ittingen nabízí muzea a zahrady, Arenenberg nad Untersee připomíná Napoleona III. a evropské dějiny 19. století.",
    "placesIntro": "Objevujte Thurgau na mapě",
    "emptyPlaces": "Mapa Europe Exploreru se otevírá u Frauenfeldu a pomůže prozkoumat Bodamské jezero, Untersee, historická sídla i krajinu sadů.",
    "back": "Města a místa k objevování",
    "tag": "Zobrazí se zde pouze skutečně implementované lokalizované stránky kantonu.",
    "breadcrumbHome": "Další průvodci pro Thurgau přibudou po dokončení vlastních landing pages.",
    "imageAlt": "Zpět na průvodce Švýcarskem"
  },
  "de": {
    "locale": "de_CH",
    "name": "Kanton Thurgau",
    "title": "Kanton Thurgau – Bodensee, Obstgärten und historische Schlösser | Europe Explorer",
    "description": "Entdecken Sie den Thurgau zwischen Bodensee und Voralpen: Frauenfeld, Ittingen, Arenenberg, Obstgärten und Velowege.",
    "kicker": "Die Ostschweiz zwischen See, Obstgärten und sanften Hügeln",
    "hook": "Der Thurgau liegt im Nordosten der Schweiz zwischen Bodensee, Rhein und Voralpen. Sanfte Hügel, Obstgärten und Weinberge prägen eine ruhigere Landschaft als die Hochalpen. Die Kantonshauptstadt Frauenfeld bietet eine historische Altstadt und ein Schloss; Seeufer und Untersee laden zum Velofahren, Baden und zu Schifffahrten ein. Klöster und historische Landsitze erinnern an die kulturellen Verbindungen zwischen der Schweiz und Süddeutschland.",
    "scope": "Der Thurgau umfasst rund 864 km², fünf Bezirke und 80 Gemeinden. Ende 2025 lebten hier 300’097 Menschen. Der höchste Punkt ist der Hohgrat mit 991 Metern.",
    "cta": "Kanton auf der Karte entdecken",
    "heading": "Vier Facetten des Thurgaus",
    "intro": "Vom kantonalen Zentrum über das Seeufer bis zu Obstgärten und historischen Orten",
    "areas": [
      [
        "Frauenfeld – kantonales Zentrum",
        "Frauenfeld verbindet Altstadt, Schloss und Museen und ist ein guter Ausgangspunkt für die Kantonsreise."
      ]
    ],
    "mapHeading": "Bodensee und Untersee|Uferwege, Häfen und Velorouten eröffnen Ausblicke über den See nach Deutschland.",
    "mapText": "Obstgärten und sanfte Landschaft|Der Thurgau ist für Apfelgärten, Reben und grüne Hügel bekannt. Im Frühling blühen die Bäume.",
    "placesHeading": "Ittingen und Arenenberg|Die Kartause Ittingen beherbergt Museen und Gärten. Arenenberg erinnert an Napoleon III. und die europäische Geschichte des 19. Jahrhunderts.",
    "placesIntro": "Thurgau auf der Karte entdecken",
    "emptyPlaces": "Die Karte öffnet bei Frauenfeld und führt weiter zum Bodensee, Untersee, historischen Orten und Obstgärten.",
    "back": "Städte und Orte entdecken",
    "tag": "Hier erscheinen nur tatsächlich implementierte und lokalisierte Europe-Explorer-Seiten.",
    "breadcrumbHome": "Weitere Thurgau-Guides folgen, sobald eigene Landingpages fertig sind.",
    "imageAlt": "Zurück zum Schweiz-Guide"
  },
  "en": {
    "locale": "en_CH",
    "name": "Canton of Thurgau",
    "title": "Canton of Thurgau – Lake Constance, orchards and historic castles | Europe Explorer",
    "description": "Explore Thurgau between Lake Constance and the Alpine foothills: Frauenfeld, Ittingen, Arenenberg, orchards and lakeside cycling.",
    "kicker": "Northeastern Switzerland between lake, orchards and rolling hills",
    "hook": "Thurgau lies in northeastern Switzerland between Lake Constance, the Rhine and the Alpine foothills. Rolling hills, orchards and vineyards create a gentler landscape than the high Alps. Cantonal capital Frauenfeld has a historic centre and castle, while the lake and Untersee invite cycling, swimming and boat trips. Former monasteries and historic estates reflect cultural links between Switzerland and southern Germany.",
    "scope": "Thurgau covers about 864 km² and includes five districts and 80 municipalities. Its population was 300,097 at the end of 2025. The highest point is Hohgrat, at 991 metres.",
    "cta": "Explore the canton on the map",
    "heading": "Four sides of Thurgau",
    "intro": "From the cantonal centre to lakeside paths, orchards and historic places",
    "areas": [
      [
        "Frauenfeld – cantonal centre",
        "Frauenfeld combines an old town, castle and museums, making it a natural base for exploring the canton."
      ]
    ],
    "mapHeading": "Lake Constance and Untersee|Lakeside paths, harbours and cycling routes offer views across the water towards Germany.",
    "mapText": "Orchards and rolling countryside|Thurgau is known for apple orchards, vineyards and green hills. Spring brings blossom across the countryside.",
    "placesHeading": "Ittingen and Arenenberg|The former Ittingen charterhouse houses museums and gardens; Arenenberg recalls Napoleon III and nineteenth-century European history.",
    "placesIntro": "Discover Thurgau on the map",
    "emptyPlaces": "The map opens near Frauenfeld and helps explore Lake Constance, Untersee, historic places and orchard country.",
    "back": "Towns and places to discover",
    "tag": "Only genuinely implemented and localised Europe Explorer pages will appear here.",
    "breadcrumbHome": "More Thurgau guides will be added as their own landing pages are completed.",
    "imageAlt": "Back to the Switzerland guide"
  },
  "es": {
    "locale": "es_CH",
    "name": "Cantón de Turgovia",
    "title": "Cantón de Turgovia – lago de Constanza, huertos y castillos históricos | Europe Explorer",
    "description": "Descubre Turgovia entre el lago de Constanza y las estribaciones alpinas: Frauenfeld, Ittingen, Arenenberg y rutas ciclistas.",
    "kicker": "Suiza nororiental entre lago, huertos y colinas suaves",
    "hook": "Turgovia se encuentra en el noreste de Suiza, entre el lago de Constanza, el Rin y las estribaciones alpinas. Sus colinas, huertos y viñedos forman un paisaje más tranquilo que las altas montañas. Frauenfeld, capital cantonal, conserva un casco histórico y un castillo; las orillas del lago y del Untersee invitan a pedalear, nadar y navegar. Monasterios y residencias históricas recuerdan los vínculos culturales con el sur de Alemania.",
    "scope": "Turgovia tiene unos 864 km², cinco distritos y 80 municipios. A finales de 2025 contaba con 300.097 habitantes. Su punto más alto es Hohgrat, con 991 metros.",
    "cta": "Explorar el cantón en el mapa",
    "heading": "Cuatro paisajes de Turgovia",
    "intro": "Del centro cantonal a la orilla del lago, los huertos y los lugares históricos",
    "areas": [
      [
        "Frauenfeld – centro cantonal",
        "Frauenfeld reúne un casco antiguo, un castillo y museos; es un buen punto de partida para conocer el cantón."
      ]
    ],
    "mapHeading": "Lago de Constanza y Untersee|Caminos costeros, puertos y rutas ciclistas ofrecen vistas hacia Alemania y espacios tranquilos.",
    "mapText": "Huertos y colinas|Turgovia es conocida por sus manzanos, viñedos y colinas verdes. En primavera florecen los árboles.",
    "placesHeading": "Ittingen y Arenenberg|La antigua cartuja de Ittingen alberga museos y jardines. Arenenberg recuerda a Napoleón III y la historia europea del siglo XIX.",
    "placesIntro": "Explorar Turgovia en el mapa",
    "emptyPlaces": "El mapa se abre cerca de Frauenfeld y permite descubrir el lago, Untersee, lugares históricos y huertos.",
    "back": "Ciudades y lugares por descubrir",
    "tag": "Aquí aparecerán únicamente páginas localizadas de Europe Explorer realmente implementadas.",
    "breadcrumbHome": "Se añadirán más guías de Turgovia cuando estén listas sus propias páginas.",
    "imageAlt": "Volver a la guía de Suiza"
  },
  "fr": {
    "locale": "fr_CH",
    "name": "Canton de Thurgovie",
    "title": "Canton de Thurgovie – lac de Constance, vergers et châteaux historiques | Europe Explorer",
    "description": "Explorez la Thurgovie entre le lac de Constance et les Préalpes : Frauenfeld, Ittingen, Arenenberg et itinéraires cyclables.",
    "kicker": "La Suisse orientale entre lac, vergers et collines douces",
    "hook": "La Thurgovie se situe au nord-est de la Suisse, entre le lac de Constance, le Rhin et les Préalpes. Collines douces, vergers et vignobles composent un paysage paisible. Frauenfeld, capitale cantonale, possède une vieille ville et un château ; les rives du lac et de l’Untersee invitent au vélo, à la baignade et aux excursions en bateau. Monastères et demeures anciennes témoignent des liens culturels avec le sud de l’Allemagne.",
    "scope": "La Thurgovie couvre environ 864 km², compte cinq districts et 80 communes. Elle comptait 300 097 habitants fin 2025. Son point culminant est le Hohgrat, à 991 mètres.",
    "cta": "Explorer le canton sur la carte",
    "heading": "Quatre visages de la Thurgovie",
    "intro": "Du centre cantonal aux rives, vergers et sites historiques",
    "areas": [
      [
        "Frauenfeld – centre cantonal",
        "Frauenfeld associe vieille ville, château et musées ; c’est un point de départ naturel pour découvrir le canton."
      ]
    ],
    "mapHeading": "Lac de Constance et Untersee|Sentiers riverains, ports et pistes cyclables offrent des vues vers l’Allemagne.",
    "mapText": "Vergers et collines|La Thurgovie est connue pour ses pommiers, ses vignes et ses collines vertes. Au printemps, les arbres fleurissent.",
    "placesHeading": "Ittingen et Arenenberg|L’ancienne chartreuse d’Ittingen accueille musées et jardins. Arenenberg évoque Napoléon III et l’histoire du XIXe siècle.",
    "placesIntro": "Explorer la Thurgovie sur la carte",
    "emptyPlaces": "La carte s’ouvre près de Frauenfeld pour découvrir le lac, l’Untersee, les sites historiques et les vergers.",
    "back": "Villes et lieux à découvrir",
    "tag": "Seules les pages Europe Explorer localisées et réellement mises en œuvre apparaîtront ici.",
    "breadcrumbHome": "D’autres guides de Thurgovie suivront la création de leurs pages dédiées.",
    "imageAlt": "Retour au guide de la Suisse"
  },
  "it": {
    "locale": "it_CH",
    "name": "Cantone di Turgovia",
    "title": "Cantone di Turgovia – Lago di Costanza, frutteti e castelli storici | Europe Explorer",
    "description": "Scopri la Turgovia tra il Lago di Costanza e le Prealpi: Frauenfeld, Ittingen, Arenenberg, frutteti e percorsi ciclabili.",
    "kicker": "Svizzera nordorientale tra lago, frutteti e colline",
    "hook": "La Turgovia si trova nella Svizzera nordorientale, tra il Lago di Costanza, il Reno e le Prealpi. Colline dolci, frutteti e vigneti creano un paesaggio tranquillo. Frauenfeld, capoluogo cantonale, conserva un centro storico e un castello; le rive del lago e dell’Untersee invitano a pedalare, nuotare e fare escursioni in barca. Monasteri e residenze storiche ricordano i legami culturali con la Germania meridionale.",
    "scope": "La Turgovia si estende per circa 864 km², comprende cinque distretti e 80 comuni. Alla fine del 2025 contava 300.097 abitanti. Il punto più alto è l’Hohgrat, a 991 metri.",
    "cta": "Esplora il cantone sulla mappa",
    "heading": "Quattro paesaggi della Turgovia",
    "intro": "Dal centro cantonale alle rive, ai frutteti e ai luoghi storici",
    "areas": [
      [
        "Frauenfeld – centro cantonale",
        "Frauenfeld unisce centro storico, castello e musei; è una base ideale per conoscere il cantone."
      ]
    ],
    "mapHeading": "Lago di Costanza e Untersee|Sentieri sul lungolago, porti e piste ciclabili offrono viste verso la Germania.",
    "mapText": "Frutteti e colline|La Turgovia è famosa per i meleti, i vigneti e le colline verdi. In primavera gli alberi fioriscono.",
    "placesHeading": "Ittingen e Arenenberg|L’antica certosa di Ittingen ospita musei e giardini. Arenenberg ricorda Napoleone III e la storia europea del XIX secolo.",
    "placesIntro": "Scopri la Turgovia sulla mappa",
    "emptyPlaces": "La mappa si apre vicino a Frauenfeld e aiuta a esplorare lago, Untersee, luoghi storici e frutteti.",
    "back": "Città e luoghi da scoprire",
    "tag": "Qui appariranno soltanto pagine localizzate di Europe Explorer realmente implementate.",
    "breadcrumbHome": "Altre guide della Turgovia arriveranno con la realizzazione delle rispettive landing page.",
    "imageAlt": "Torna alla guida della Svizzera"
  },
  "nl": {
    "locale": "nl_CH",
    "name": "Kanton Thurgau",
    "title": "Kanton Thurgau – Bodenmeer, boomgaarden en historische kastelen | Europe Explorer",
    "description": "Ontdek Thurgau tussen het Bodenmeer en de Vooralpen: Frauenfeld, Ittingen, Arenenberg, boomgaarden en fietsroutes.",
    "kicker": "Noordoost-Zwitserland tussen meer, boomgaarden en glooiende heuvels",
    "hook": "Thurgau ligt in het noordoosten van Zwitserland, tussen het Bodenmeer, de Rijn en de Vooralpen. Glooiende heuvels, boomgaarden en wijngaarden geven het landschap een rustig karakter. Kantonshoofdstad Frauenfeld heeft een historische binnenstad en een kasteel; langs het meer en de Untersee kun je fietsen, zwemmen en boottochten maken. Kloosters en historische landhuizen herinneren aan culturele banden met Zuid-Duitsland.",
    "scope": "Thurgau beslaat ongeveer 864 km² en telt vijf districten en 80 gemeenten. Eind 2025 woonden er 300.097 mensen. Het hoogste punt is de Hohgrat op 991 meter.",
    "cta": "Ontdek het kanton op de kaart",
    "heading": "Vier kanten van Thurgau",
    "intro": "Van het kantonale centrum naar oevers, boomgaarden en historische plekken",
    "areas": [
      [
        "Frauenfeld – kantonaal centrum",
        "Frauenfeld combineert een oude stad, kasteel en musea en is een logisch vertrekpunt om het kanton te ontdekken."
      ]
    ],
    "mapHeading": "Bodenmeer en Untersee|Oeverpaden, havens en fietsroutes bieden uitzicht over het water naar Duitsland.",
    "mapText": "Boomgaarden en glooiend landschap|Thurgau staat bekend om appelboomgaarden, wijngaarden en groene heuvels. In de lente bloeien de bomen.",
    "placesHeading": "Ittingen en Arenenberg|Het voormalige klooster Ittingen herbergt musea en tuinen. Arenenberg herinnert aan Napoleon III en de Europese geschiedenis van de negentiende eeuw.",
    "placesIntro": "Ontdek Thurgau op de kaart",
    "emptyPlaces": "De kaart opent bij Frauenfeld en helpt het Bodenmeer, Untersee, historische plekken en boomgaarden te verkennen.",
    "back": "Steden en plekken om te ontdekken",
    "tag": "Hier verschijnen alleen daadwerkelijk geïmplementeerde en gelokaliseerde Europe Explorer-pagina’s.",
    "breadcrumbHome": "Meer Thurgau-gidsen volgen zodra hun eigen landingpages klaar zijn.",
    "imageAlt": "Terug naar de Zwitserlandgids"
  }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang) || !REGION || REGION.record_status !== 'active' || !['source_implemented', 'published'].includes(REGION.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const countryUrl = '/' + lang + '/places/switzerland'
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const destinations = REGION.destination_ids
    .map(id => destinationRegistry.destinations.find(item => item.id === id))
    .filter(item => item && item.route && item.source_file && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status))
  const placeCards = destinations.map(item => '<a class="place-card" href="/' + lang + item.route + '"><span class="place-name">' + escapeHtml(item.localized_names?.[lang] || item.name) + '</span><span class="card-arrow" aria-hidden="true">↗</span></a>').join('')
  const areaCards = t.areas.map(([name, description]) => '<article class="area-card"><h3>' + escapeHtml(name) + '</h3><p>' + escapeHtml(description) + '</p></article>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'AdministrativeArea', name: t.name, containedInPlace: { '@type': 'Country', name: 'Switzerland' }, description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: CENTER.lat, longitude: CENTER.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.breadcrumbHome, item: SITE + countryUrl },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
    ]}
  ]
  const placesSection = '<section class="places-section" aria-labelledby="places-heading"><h2 class="section-heading" id="places-heading">' + escapeHtml(t.placesHeading) + '</h2><p class="section-intro">' + escapeHtml(t.placesIntro) + '</p>' + (placeCards ? '<div class="place-grid">' + placeCards + '</div>' : '<p class="empty">' + escapeHtml(t.emptyPlaces) + '</p>') + '</section>'

  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
:root{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}.topbar{min-height:72px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{color:#f4f1e9;text-decoration:none;font-weight:800;letter-spacing:1.5px}.brand span{color:#f2a65a}.languages{display:flex;gap:4px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:11px monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:clamp(48px,8vw,95px) clamp(24px,8vw,130px);background:radial-gradient(ellipse at 78% 45%,#20394d 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,.8fr);gap:clamp(28px,5vw,70px);align-items:center}.copy{max-width:900px}.breadcrumb,.kicker,.tag{font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.breadcrumb{color:#f2a65a}.breadcrumb a{color:inherit;text-decoration:none}.kicker{margin-top:24px;color:#9aabb7}.hero h1{font:600 clamp(40px,6vw,72px)/1.08 system-ui,sans-serif;letter-spacing:-2px;color:#f4f1e9;margin:17px 0 20px}.hook{color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.support{font-size:14px;color:#9eafb9;margin-top:18px;line-height:1.7}.hero-action{margin-top:28px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font-weight:700;border-radius:3px;min-width:250px;min-height:52px}.cta:hover{background:#ffc17d}.hero-photo{margin:0}.hero-photo img{display:block;width:100%;height:auto;border-radius:5px}.hero-photo figcaption{font-size:11px;color:#93a5b1;line-height:1.5;margin-top:9px}.hero-photo a{color:inherit}.content{padding:48px clamp(24px,8vw,130px) 74px}.section-heading{font-size:clamp(22px,3vw,31px);color:#f0eee8;margin:0 0 13px}.section-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 26px;max-width:850px}.area-grid,.place-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.area-card,.place-card{display:flex;flex-direction:column;gap:10px;min-height:132px;padding:21px 20px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none}.area-card h3{font-size:16px;margin:0;color:#f2a65a}.area-card p{color:#aab7c0;font-size:13px;line-height:1.65;margin:0}.places-section{padding-top:55px}.empty{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.map-note{margin-top:42px;padding:28px;border:1px solid #34495a;background:#142334;border-radius:5px}.map-note h2{font-size:23px;color:#f4f1e9;margin:0 0 10px}.map-note p{color:#aebdc6;line-height:1.7;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;color:#81919d;font:10px monospace;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:720px){.hero-grid{grid-template-columns:1fr}.hero-photo{order:2}.copy{order:1}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:45px 22px}.cta{width:100%;min-width:0}.content{padding:38px 22px 52px}.area-grid,.place-grid{grid-template-columns:1fr}.foot{flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER <span>/ DISCOVER</span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="hero-grid"><div class="copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="${countryUrl}">${escapeHtml(t.breadcrumbHome)}</a> › <span aria-current="page">${escapeHtml(t.name)}</span></nav><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(t.name)}</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="support">${escapeHtml(t.scope)}</p><div class="hero-action"><a class="cta" href="/?view=map&amp;country=CH&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-photo"><img src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" decoding="async" width="3952" height="3172"><figcaption><a href="${PHOTO.filePage}">© ${PHOTO.author}</a> · <a href="${PHOTO.licenseUrl}">${PHOTO.license}</a> · Wikimedia Commons</figcaption></figure></div></section><section class="content" aria-labelledby="areas-heading"><h2 class="section-heading" id="areas-heading">${escapeHtml(t.heading)}</h2><p class="section-intro">${escapeHtml(t.intro)}</p><div class="area-grid">${areaCards}</div><section class="map-note" aria-labelledby="map-heading"><h2 id="map-heading">${escapeHtml(t.mapHeading)}</h2><p>${escapeHtml(t.mapText)}</p></section>${placesSection}</section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="${countryUrl}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
