const SITE = "https://europe-explorer.org";
const SLUG = "/places/switzerland/palais-des-nations-broken-chair";
const CENTER = { lat: "46.222431", lon: "6.138675", zoom: "17" };
const SUPPORTED = ["cs", "de", "en", "es", "fr", "it", "nl"];
const COUNTRY = {"cs":"Rakousko","de":"Österreich","en":"Austria","es":"Austria","fr":"Autriche","it":"Austria","nl":"Oostenrijk"};
const CITY = {"cs":"Zámek Mirabell a Mirabellgarten","de":"Schloss Mirabell und Mirabellgarten","en":"Mirabell Palace and Gardens","es":"Palacio y jardines de Mirabell","fr":"Palais et jardins de Mirabell","it":"Palazzo e giardini Mirabell","nl":"Schloss Mirabell en Mirabellgarten"};
const PARENT_CITY = {"cs":"Salcburk","de":"Salzburg","en":"Salzburg","es":"Salzburgo","fr":"Salzbourg","it":"Salisburgo","nl":"Salzburg"};
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/UN_Gen%C3%A8ve.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:UN_Gen%C3%A8ve.jpg",
  "author": "Ninad Chitnis",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
};
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "title": "Palais des Nations a Broken Chair – sídlo OSN a symbol boje proti minám | Europe Explorer",
    "description": "Objevte ženevské Palais des Nations, evropské sídlo OSN, a monumentální Broken Chair na Place des Nations – symbol odporu proti nášlapným minám.",
    "kicker": "Diplomacie, mezinárodní spolupráce a výrazný symbol míru",
    "lead": "Na ženevském Place des Nations se potkává svět diplomacie s uměním, které připomíná lidské důsledky konfliktů. Palais des Nations navazuje na dědictví Společnosti národů, zatímco Broken Chair obrací pozornost k obětem min.",
    "support": "Otevřete mapu přímo u Palais des Nations a Broken Chair a prozkoumejte mezinárodní čtvrť Ženevy.",
    "cta": "Prozkoumat místo na mapě",
    "storyTitle": "Palác mezinárodní diplomacie a židle, která mluví za oběti",
    "story": "Palais des Nations vznikl v letech 1929 až 1938 jako sídlo Společnosti národů. Po jejím zániku v roce 1946 převzala areál Organizace spojených národů a dnes zde sídlí její ženevská kancelář, jedno z nejvýznamnějších mezinárodních center OSN. Rozsáhlý komplex v parku Ariana hostí tisíce jednání a připomíná architekturou i funkcí úsilí o spolupráci mezi státy. Před jeho branami stojí Broken Chair, dvanáct metrů vysoká dřevěná socha Daniela Berseta z roku 1997. Handicap International ji nechala vytvořit jako výraznou výzvu proti používání nášlapných min: chybějící část nohy symbolizuje zranění a ztráty, které miny způsobují civilistům. Původně měla být instalována jen na několik měsíců, její silné poselství a podpora veřejnosti však z ní udělaly trvalý symbol Place des Nations.",
    "factLabel": "Věděli jste?",
    "fact": "Broken Chair je vysoká 12 metrů a váží přibližně 5,5 tuny.",
    "back": "Zpět na průvodce Ženevou",
    "imageAlt": "Monumentální Broken Chair před Palais des Nations v Ženevě",
    "visitTitle": "Naplánujte návštěvu",
    "visitText": "Broken Chair stojí na veřejném Place des Nations a lze ji obdivovat zvenčí. Palais des Nations je možné navštívit v rámci organizované prohlídky; dostupné termíny, vstupní bránu a podmínky si před cestou ověřte na oficiálním webu OSN.",
    "officialLabel": "Oficiální návštěva OSN v Ženevě",
    "tourLabel": "Turistické informace o Broken Chair"
  },
  "de": {
    "locale": "de_CH",
    "title": "Palais des Nations und Broken Chair – UN-Sitz und Friedenssymbol in Genf | Europe Explorer",
    "description": "Entdecken Sie den Palais des Nations, den europäischen Sitz der Vereinten Nationen, und den monumentalen Broken Chair auf der Place des Nations in Genf.",
    "kicker": "Internationale Diplomatie und ein eindringliches Zeichen gegen Minen",
    "lead": "Auf der Place des Nations begegnen sich Genfs diplomatische Rolle und ein Kunstwerk, das an die menschlichen Folgen bewaffneter Konflikte erinnert. Der Palais des Nations steht für internationale Zusammenarbeit, der Broken Chair für die Opfer von Landminen.",
    "support": "Öffnen Sie die Karte direkt am Palais des Nations und Broken Chair und erkunden Sie Genfs internationales Viertel.",
    "cta": "Ort auf der Karte entdecken",
    "storyTitle": "Ein Palast der Diplomatie und ein Stuhl als Mahnmal",
    "story": "Der Palais des Nations wurde zwischen 1929 und 1938 als Sitz des Völkerbundes errichtet. Nach dessen Auflösung 1946 übernahm die Organisation der Vereinten Nationen das Gelände; heute beherbergt es das UN-Büro in Genf, eines der bedeutendsten internationalen Zentren der Organisation. Der weitläufige Komplex im Ariana-Park ist Schauplatz tausender Treffen und erinnert mit Architektur und Funktion an das Streben nach Zusammenarbeit zwischen Staaten. Vor seinen Toren steht der Broken Chair, eine zwölf Meter hohe Holzskulptur von Daniel Berset aus dem Jahr 1997. Handicap International ließ sie als eindringlichen Appell gegen Landminen schaffen: Das gebrochene Stuhlbein steht für Verletzungen und Verluste, die Minen unter der Zivilbevölkerung verursachen. Ursprünglich sollte das Werk nur wenige Monate bleiben. Seine starke Botschaft und die Unterstützung der Öffentlichkeit machten es jedoch zu einem bleibenden Symbol der Place des Nations.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Broken Chair ist zwölf Meter hoch und wiegt rund 5,5 Tonnen.",
    "back": "Zurück zum Genf-Stadtführer",
    "imageAlt": "Der monumentale Broken Chair vor dem Palais des Nations in Genf",
    "visitTitle": "Besuch planen",
    "visitText": "Der Broken Chair steht auf der öffentlich zugänglichen Place des Nations. Der Palais des Nations kann im Rahmen einer geführten Tour besucht werden; prüfen Sie Termine, Besuchereingang und Bedingungen vor Ihrer Reise auf der offiziellen UN-Website.",
    "officialLabel": "Offizieller Besuch bei UN Genf",
    "tourLabel": "Touristische Informationen zum Broken Chair"
  },
  "en": {
    "locale": "en_CH",
    "title": "Palais des Nations and Broken Chair – UN Geneva and a landmark for peace | Europe Explorer",
    "description": "Explore the Palais des Nations, home of the UN Office at Geneva, and the towering Broken Chair sculpture on Place des Nations, a symbol against landmines.",
    "kicker": "International diplomacy beside a powerful monument for peace",
    "lead": "At Geneva’s Place des Nations, the world of diplomacy meets an artwork that speaks about the human cost of conflict. The Palais des Nations carries the legacy of the League of Nations, while the Broken Chair draws attention to victims of landmines.",
    "support": "Open the map at the Palais des Nations and Broken Chair and explore Geneva’s international district.",
    "cta": "Explore this place on the map",
    "storyTitle": "A palace of diplomacy and a chair that speaks for victims",
    "story": "The Palais des Nations was built between 1929 and 1938 as the headquarters of the League of Nations. When the League dissolved in 1946, the United Nations took over the complex; it now houses the UN Office at Geneva, one of the organisation’s major international centres. Set in Ariana Park, the expansive buildings host thousands of meetings and stand as a reminder of efforts to foster cooperation between countries. Outside the gates rises the Broken Chair, a twelve-metre wooden sculpture created by Daniel Berset in 1997. Commissioned by Handicap International, it was designed as a striking appeal against landmines: the broken leg represents the injuries and losses inflicted on civilians. The artwork was initially intended to remain in place for only a few months, around the campaign for a ban on anti-personnel mines. Its unmistakable form and public support made it a lasting emblem of Place des Nations. Together, the palace and sculpture bring global negotiations and a human call for protection into one memorable Geneva landmark.",
    "factLabel": "Did you know?",
    "fact": "The Broken Chair stands 12 metres tall and weighs about 5.5 tonnes.",
    "back": "Back to the Geneva city guide",
    "imageAlt": "The monumental Broken Chair sculpture in front of the Palais des Nations in Geneva",
    "visitTitle": "Plan your visit",
    "visitText": "The Broken Chair stands in the public Place des Nations and can be viewed outdoors. The Palais des Nations is visited through guided tours; check availability, the visitor entrance and current conditions on the official UN website before travelling.",
    "officialLabel": "Official UN Geneva visitor information",
    "tourLabel": "Geneva Tourism: Broken Chair"
  },
  "es": {
    "locale": "es_CH",
    "title": "Palais des Nations y Broken Chair – sede de la ONU y símbolo contra las minas | Europe Explorer",
    "description": "Descubre el Palais des Nations, sede de la oficina europea de la ONU, y la monumental Broken Chair en la Place des Nations de Ginebra.",
    "kicker": "Diplomacia internacional y un poderoso símbolo por la paz",
    "lead": "En la Place des Nations de Ginebra se encuentran el mundo de la diplomacia y una obra que recuerda las consecuencias humanas de los conflictos. El Palais des Nations representa la cooperación internacional; la Broken Chair da voz a las víctimas de las minas.",
    "support": "Abre el mapa junto al Palais des Nations y la Broken Chair y explora el distrito internacional de Ginebra.",
    "cta": "Explorar el lugar en el mapa",
    "storyTitle": "Un palacio para la diplomacia y una silla que denuncia las minas",
    "story": "El Palais des Nations se construyó entre 1929 y 1938 como sede de la Sociedad de Naciones. Tras su disolución en 1946, la Organización de las Naciones Unidas heredó el complejo, que hoy alberga su oficina en Ginebra, uno de sus principales centros internacionales. En el parque Ariana, sus amplios edificios acogen miles de reuniones y recuerdan el esfuerzo por fomentar la cooperación entre países. Frente a sus puertas se alza la Broken Chair, una escultura de madera de doce metros creada por Daniel Berset en 1997. Handicap International la encargó como una llamada visual contra las minas antipersona: la pata rota representa las heridas y pérdidas que estas armas causan a la población civil. La obra debía permanecer allí solo unos meses, pero su mensaje y el apoyo público hicieron que se convirtiera en un símbolo permanente de la Place des Nations. El palacio y la escultura unen así la diplomacia mundial con una reflexión sobre la protección de las personas.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Broken Chair mide 12 metros de altura y pesa unas 5,5 toneladas.",
    "back": "Volver a la guía de Ginebra",
    "imageAlt": "La monumental Broken Chair frente al Palais des Nations en Ginebra",
    "visitTitle": "Planifica la visita",
    "visitText": "La Broken Chair se encuentra en la Place des Nations, una plaza pública, y puede contemplarse al aire libre. El Palais des Nations se visita mediante recorridos guiados; consulta en la web oficial de la ONU la disponibilidad, la entrada de visitantes y las condiciones antes de viajar.",
    "officialLabel": "Visitas oficiales de la ONU en Ginebra",
    "tourLabel": "Turismo de Ginebra: Broken Chair"
  },
  "fr": {
    "locale": "fr_CH",
    "title": "Palais des Nations et Broken Chair – siège de l’ONU et symbole contre les mines | Europe Explorer",
    "description": "Découvrez le Palais des Nations, siège de l’Office des Nations unies à Genève, et la monumentale Broken Chair sur la place des Nations.",
    "kicker": "Diplomatie internationale et symbole puissant pour la paix",
    "lead": "Sur la place des Nations, l’univers diplomatique de Genève rencontre une œuvre qui rappelle le coût humain des conflits. Le Palais des Nations porte l’héritage de la Société des Nations, tandis que Broken Chair attire l’attention sur les victimes des mines.",
    "support": "Ouvrez la carte au Palais des Nations et à Broken Chair pour découvrir le quartier international de Genève.",
    "cta": "Explorer le lieu sur la carte",
    "storyTitle": "Un palais pour la diplomatie et une chaise en mémoire des victimes",
    "story": "Le Palais des Nations fut construit entre 1929 et 1938 pour accueillir le siège de la Société des Nations. Après sa dissolution en 1946, l’Organisation des Nations unies reprit le domaine ; il abrite aujourd’hui l’Office des Nations unies à Genève, l’un des grands centres internationaux de l’organisation. Dans le parc Ariana, le vaste ensemble accueille des milliers de réunions et témoigne de la volonté de coopération entre les États. Devant ses portes se dresse Broken Chair, une sculpture en bois de douze mètres créée par Daniel Berset en 1997. Commandée par Handicap International, elle lance un appel visuel contre les mines antipersonnel : la jambe brisée symbolise les blessures et les pertes infligées aux civils. L’œuvre devait initialement rester quelques mois seulement, mais son message fort et le soutien du public en ont fait un emblème durable de la place des Nations. Le palais et la sculpture réunissent ainsi les négociations mondiales et un rappel très humain de la nécessité de protéger les populations.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Broken Chair mesure 12 mètres de haut et pèse environ 5,5 tonnes.",
    "back": "Retour au guide de Genève",
    "imageAlt": "La monumentale Broken Chair devant le Palais des Nations à Genève",
    "visitTitle": "Préparer la visite",
    "visitText": "Broken Chair se trouve sur la place des Nations, un espace public, et se découvre en plein air. Le Palais des Nations se visite lors de visites guidées ; vérifiez les disponibilités, l’entrée visiteurs et les conditions sur le site officiel de l’ONU avant votre venue.",
    "officialLabel": "Visites officielles de l’ONU à Genève",
    "tourLabel": "Genève Tourisme : Broken Chair"
  },
  "it": {
    "locale": "it_CH",
    "title": "Palais des Nations e Broken Chair – sede ONU e simbolo contro le mine | Europe Explorer",
    "description": "Scopri il Palais des Nations, sede dell’Ufficio ONU a Ginevra, e la monumentale Broken Chair in Place des Nations, simbolo contro le mine.",
    "kicker": "Diplomazia internazionale accanto a un forte simbolo di pace",
    "lead": "A Place des Nations, a Ginevra, il mondo della diplomazia incontra un’opera che ricorda il costo umano dei conflitti. Il Palais des Nations custodisce l’eredità della Società delle Nazioni, mentre la Broken Chair richiama l’attenzione sulle vittime delle mine.",
    "support": "Apri la mappa presso il Palais des Nations e la Broken Chair ed esplora il quartiere internazionale di Ginevra.",
    "cta": "Esplora il luogo sulla mappa",
    "storyTitle": "Un palazzo per la diplomazia e una sedia che parla alle vittime",
    "story": "Il Palais des Nations fu costruito tra il 1929 e il 1938 come sede della Società delle Nazioni. Dopo lo scioglimento dell’organizzazione nel 1946, il complesso passò alle Nazioni Unite e oggi ospita l’Ufficio ONU a Ginevra, uno dei principali centri internazionali dell’organizzazione. Nel parco Ariana, gli edifici accolgono migliaia di riunioni e testimoniano l’impegno per la cooperazione tra Stati. Davanti ai cancelli si trova la Broken Chair, una scultura lignea alta dodici metri realizzata da Daniel Berset nel 1997. Commissionata da Handicap International, è un appello visivo contro le mine antiuomo: la gamba spezzata rappresenta ferite e perdite inflitte ai civili. In origine l’opera doveva restare soltanto alcuni mesi, ma il suo messaggio e il sostegno del pubblico l’hanno trasformata in un simbolo permanente di Place des Nations. Palazzo e scultura uniscono così le trattative internazionali a un richiamo concreto alla protezione delle persone.",
    "factLabel": "Lo sapevi?",
    "fact": "La Broken Chair è alta 12 metri e pesa circa 5,5 tonnellate.",
    "back": "Torna alla guida di Ginevra",
    "imageAlt": "La monumentale Broken Chair davanti al Palais des Nations a Ginevra",
    "visitTitle": "Organizza la visita",
    "visitText": "La Broken Chair si trova nella Place des Nations, una piazza pubblica, ed è visibile all’aperto. Il Palais des Nations si visita con tour guidati; verifica disponibilità, ingresso visitatori e condizioni aggiornate sul sito ufficiale ONU prima di partire.",
    "officialLabel": "Visite ufficiali ONU a Ginevra",
    "tourLabel": "Turismo di Ginevra: Broken Chair"
  },
  "nl": {
    "locale": "nl_CH",
    "title": "Palais des Nations en Broken Chair – VN-kantoor en vredessymbool in Genève | Europe Explorer",
    "description": "Ontdek het Palais des Nations, de thuisbasis van het VN-kantoor in Genève, en de monumentale Broken Chair op het Place des Nations.",
    "kicker": "Internationale diplomatie naast een krachtig vredessymbool",
    "lead": "Op het Place des Nations komen de diplomatieke wereld van Genève en een kunstwerk samen dat de menselijke gevolgen van conflicten zichtbaar maakt. Het Palais des Nations staat voor internationale samenwerking; de Broken Chair herinnert aan slachtoffers van landmijnen.",
    "support": "Open de kaart bij het Palais des Nations en de Broken Chair en ontdek de internationale wijk van Genève.",
    "cta": "Ontdek de plek op de kaart",
    "storyTitle": "Een paleis voor diplomatie en een stoel als aanklacht",
    "story": "Het Palais des Nations werd tussen 1929 en 1938 gebouwd als hoofdkwartier van de Volkenbond. Na de ontbinding in 1946 nam de Verenigde Naties het complex over; tegenwoordig is hier het VN-kantoor in Genève gevestigd, een van de belangrijkste internationale centra van de organisatie. In het Ariana-park bieden de uitgestrekte gebouwen ruimte aan duizenden bijeenkomsten en herinneren ze aan het streven naar samenwerking tussen landen. Voor de poorten staat de Broken Chair, een twaalf meter hoge houten sculptuur van Daniel Berset uit 1997. Handicap International liet het beeld maken als opvallende oproep tegen landmijnen: het gebroken been staat symbool voor verwondingen en verlies onder burgers. Het kunstwerk zou oorspronkelijk slechts enkele maanden blijven staan, maar zijn krachtige boodschap en publieke steun maakten het tot een blijvend herkenningsteken van het Place des Nations. Paleis en sculptuur verbinden zo internationale onderhandelingen met een menselijke oproep om mensen te beschermen.",
    "factLabel": "Wist je dat?",
    "fact": "De Broken Chair is 12 meter hoog en weegt ongeveer 5,5 ton.",
    "back": "Terug naar de stadsgids van Genève",
    "imageAlt": "De monumentale Broken Chair voor het Palais des Nations in Genève",
    "visitTitle": "Plan je bezoek",
    "visitText": "De Broken Chair staat op het openbare Place des Nations en is buiten te bekijken. Het Palais des Nations is toegankelijk via rondleidingen; controleer beschikbaarheid, bezoekersingang en actuele voorwaarden op de officiële VN-website voordat je vertrekt.",
    "officialLabel": "Officiële bezoeken aan VN Genève",
    "tourLabel": "Genève Toerisme: Broken Chair"
  }
};
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: "map", country: "AT", lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  });
  return "/?" + params.toString();
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || "").toLowerCase();
  if (!SUPPORTED.includes(lang)) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }

  const t = LANGS[lang];
  const canonical = SITE + "/" + lang + SLUG;
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join("\n");
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join("");
  const jsonLd = [
    {"@context":"https://schema.org","@type":"TouristAttraction",name:CITY[lang],alternateName:["Schloss Mirabell","Mirabell Palace","Mirabell Gardens","Mirabellgarten"],containedInPlace:{"@type":"City",name:PARENT_CITY[lang]},description:t.description,url:canonical,image:PHOTO.src,geo:{"@type":"GeoCoordinates",latitude:47.805528,longitude:13.042019},address:{"@type":"PostalAddress",streetAddress:"Mirabellplatz 3-4",postalCode:"5020",addressLocality:"Salzburg",addressCountry:"AT"}},
    {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
      {"@type":"ListItem",position:1,name:COUNTRY[lang],item:SITE+"/"+lang+"/places/switzerland"},
      {"@type":"ListItem",position:2,name:PARENT_CITY[lang],item:SITE+"/"+lang+"/places/switzerland/salzburg"},
      {"@type":"ListItem",position:3,name:CITY[lang],item:canonical}
    ]}
  ];
  const styles = "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}";

  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + styles + '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/switzerland">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + '/places/switzerland/salzburg">' + escapeHtml(PARENT_CITY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(CITY[lang]) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang).replace(/&/g, '&amp;') + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3194" height="2455" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">' + PHOTO.author + ' / Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    '<section class="visit" style="padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c"><div style="max-width:900px;margin:auto"><h2 style="font:700 26px Manrope,sans-serif;color:#f4f1e9">' + escapeHtml(t.visitTitle) + '</h2><p style="color:#b8c5cd;line-height:1.8">' + escapeHtml(t.visitText) + '</p><p><a style="color:#f1c08d;margin-right:18px" href="https://www.ungeneva.org/en/visit" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.officialLabel) + ' ↗</a><a style="color:#f1c08d" href="https://www.geneve.com/en/attractions/detail/broken-chair" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.tourLabel) + ' ↗</a></p></div></section>',
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/switzerland/salzburg">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n');

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=1800",
      "x-content-type-options": "nosniff"
    }
  });
}
