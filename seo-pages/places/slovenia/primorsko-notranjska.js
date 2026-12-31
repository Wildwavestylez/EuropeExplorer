import regionRegistry from '../../../data/geography/regions.json' with { type: 'json' }
const SITE='https://europe-explorer.org',SLUG='/places/slovenia/primorsko-notranjska',REGION_ID='si-primorsko-notranjska',CENTER={lat:45.68,lon:14.25,zoom:9},SUPPORTED=['cs','de','en','es','fr','it','nl'];
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Postojna%20Caves.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Postojna%20Caves.jpg',author:"Sheeba Samuel",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}
const REGION=regionRegistry.regions.find(region=>region.id===REGION_ID)
const LANGS={
  "cs": {
    "locale": "cs_SI",
    "name": "Primorsko-notranjska",
    "title": "Primorsko-notranjska – krasová jezera, jeskyně a zelený kras Slovinska | Europe Explorer",
    "description": "Objevte Postojnskou jeskyni, proměnlivé Cerkniško jezero, Rakov Škocjan, lesy Snežniku a šest obcí jihozápadního Slovinska.",
    "kicker": "Slovinský zelený kras mezi podzemními řekami, lesy a proměnlivými jezery",
    "lead": "Primorsko-notranjska je řídce osídlený jihozápadní region Slovinska, kde voda utváří krajinu nad zemí i pod ní. Krasové jeskyně, lesy, sezónní jezera a malá historická sídla vytvářejí prostor, který působí klidně a přitom skrývá mimořádné přírodní bohatství.",
    "scope": "Region tvoří šest obcí: Bloke, Cerknica, Ilirska Bistrica, Loška dolina, Pivka a Postojna. Na mapě objevujte místa podle skutečného pokrytí Europe Exploreru.",
    "cta": "Prozkoumat region na mapě",
    "sectionsHeading": "Krajina, kterou voda neustále mění",
    "sectionsIntro": "Primorsko-notranjska spojuje krasové podzemí, otevřené jezerní pláně a lesnaté hory. Tři charakteristická místa ukazují, jak pestrá je tato oblast.",
    "cards": [
      {
        "h": "Cerkniško jezero a mokřady",
        "p": "Toto přerušované jezero se mění podle vody z krasového podzemí. Po naplnění se rovina promění v jezero, při poklesu vody se vracejí louky, cesty a mokřady."
      },
      {
        "h": "Postojna a podzemní kras",
        "p": "Postojnská jeskyně proslula rozlehlými podzemními prostorami. Nedaleký Predjamský hrad stojí přímo ve skalní stěně pod vstupem do jeskyně."
      },
      {
        "h": "Rakov Škocjan a lesy Snežniku",
        "p": "Údolí Rakov Škocjan vzniklo propadem jeskynního stropu a zachovalo přírodní kamenné mosty. Na jihu regionu se rozprostírají Pivská jezera a lesnatý masiv Snežnik."
      }
    ],
    "placesHeading": "Šest obcí, jeden zelený kras",
    "placesIntro": "Postojna, Cerknica, Pivka, Ilirska Bistrica, Loška dolina a Bloke tvoří společnou oblast, ale každá přináší jiný vstup do její krajiny.",
    "placesNote": "Samostatné městské a místní průvodce Europe Exploreru se doplňují podle produkční sekvence. Zatím lze region objevovat přímo na mapě.",
    "back": "Zpět na Slovinsko",
    "tag": "Primorsko-notranjska · SLOVINSKO"
  },
  "de": {
    "locale": "de_SI",
    "name": "Primorsko-notranjska",
    "title": "Primorsko-notranjska – Karstseen, Höhlen und grüner Karst Sloweniens | Europe Explorer",
    "description": "Entdecken Sie die Höhlen von Postojna, den wechselnden See von Cerknica, Rakov Škocjan, Snežniks Wälder und sechs Gemeinden im Südwesten Sloweniens.",
    "kicker": "Sloweniens grüner Karst zwischen unterirdischen Flüssen, Wäldern und wechselnden Seen",
    "lead": "Primorsko-notranjska ist eine dünn besiedelte Region im Südwesten Sloweniens, in der Wasser die Landschaft über und unter der Erde formt. Karsthöhlen, Wälder, zeitweise Seen und kleine historische Orte verbinden sich zu einer ruhigen Gegend mit außergewöhnlichem Naturreichtum.",
    "scope": "Die Region umfasst sechs Gemeinden: Bloke, Cerknica, Ilirska Bistrica, Loška dolina, Pivka und Postojna. Entdecken Sie Orte auf der Karte entsprechend der tatsächlichen Europe-Explorer-Abdeckung.",
    "cta": "Region auf der Karte entdecken",
    "sectionsHeading": "Eine Landschaft, die sich mit dem Wasser verändert",
    "sectionsIntro": "Primorsko-notranjska vereint Karstuntergrund, offene Seeböden und bewaldete Berge. Drei markante Orte zeigen die Vielfalt dieser Landschaft.",
    "cards": [
      {
        "h": "Cerknica-See und Feuchtgebiete",
        "p": "Der periodische See verändert seine Ausdehnung mit dem Wasser aus dem Karst. Bei hohem Wasserstand wird die Ebene zum See, später kehren Wiesen und Feuchtgebiete zurück."
      },
      {
        "h": "Postojna und die Karst-Unterwelt",
        "p": "Die Höhle von Postojna ist für ihre weitläufigen unterirdischen Räume bekannt. Die nahe Burg Predjama liegt direkt in einer Felswand unter einem Höhleneingang."
      },
      {
        "h": "Rakov Škocjan und Snežniks Wälder",
        "p": "Rakov Škocjan entstand durch den Einsturz einer Höhlendecke und bewahrt natürliche Steinbrücken. Im Süden liegen die periodischen Pivka-Seen und die Wälder des Snežnik."
      }
    ],
    "placesHeading": "Sechs Gemeinden, ein grüner Karst",
    "placesIntro": "Postojna, Cerknica, Pivka, Ilirska Bistrica, Loška dolina und Bloke bilden die Region und bieten jeweils einen anderen Zugang zu ihrer Landschaft.",
    "placesNote": "Eigenständige Stadt- und Ortsführer werden entsprechend der Produktionssequenz ergänzt. Bis dahin lässt sich die Region direkt auf der Karte entdecken.",
    "back": "Zurück nach Slowenien",
    "tag": "Primorsko-notranjska · SLOWENIEN"
  },
  "en": {
    "locale": "en_SI",
    "name": "Primorsko-notranjska",
    "title": "Primorsko-notranjska – karst lakes, caves and Slovenia’s Green Karst | Europe Explorer",
    "description": "Explore Postojna Cave, changing Lake Cerknica, Rakov Škocjan, Snežnik’s forests and six municipalities in south-western Slovenia.",
    "kicker": "Slovenia’s Green Karst of underground rivers, forests and changing lakes",
    "lead": "Primorsko-notranjska is a sparsely populated region in south-western Slovenia where water shapes the landscape above and below ground. Karst caves, forests, seasonal lakes and small historic settlements form a quiet region with remarkable natural richness.",
    "scope": "The region comprises six municipalities: Bloke, Cerknica, Ilirska Bistrica, Loška dolina, Pivka and Postojna. Explore places on the map according to Europe Explorer’s actual coverage.",
    "cta": "Explore the region on the map",
    "sectionsHeading": "A landscape continually reshaped by water",
    "sectionsIntro": "Primorsko-notranjska brings together the karst underground, open lake plains and forested mountains. Three defining places reveal the variety of this landscape.",
    "cards": [
      {
        "h": "Lake Cerknica and wetlands",
        "p": "This intermittent lake changes with water flowing through the karst underground. When full, the plain becomes a lake; as water recedes, meadows and wetlands return."
      },
      {
        "h": "Postojna and the karst underworld",
        "p": "Postojna Cave is known for its extensive underground chambers. Nearby Predjama Castle is built into a cliff below the entrance to a cave system."
      },
      {
        "h": "Rakov Škocjan and Snežnik’s forests",
        "p": "Rakov Škocjan formed after a cave ceiling collapsed, leaving natural stone bridges. The south of the region holds the seasonal Pivka lakes and Snežnik’s forests."
      }
    ],
    "placesHeading": "Six municipalities, one Green Karst",
    "placesIntro": "Postojna, Cerknica, Pivka, Ilirska Bistrica, Loška dolina and Bloke make up the region, each offering a different way into its landscapes.",
    "placesNote": "Individual Europe Explorer guides to towns and local places are being added in sequence. For now, explore the region directly on the map.",
    "back": "Back to Slovenia",
    "tag": "Primorsko-notranjska · SLOVENIA"
  },
  "es": {
    "locale": "es_SI",
    "name": "Primorsko-notranjska",
    "title": "Primorsko-notranjska – lagos kársticos, cuevas y Karst Verde de Eslovenia | Europe Explorer",
    "description": "Descubre la cueva de Postojna, el lago de Cerknica, Rakov Škocjan, los bosques de Snežnik y seis municipios del suroeste esloveno.",
    "kicker": "El Karst Verde esloveno entre ríos subterráneos, bosques y lagos cambiantes",
    "lead": "Primorsko-notranjska es una región poco poblada del suroeste de Eslovenia donde el agua modela el paisaje tanto en la superficie como bajo tierra. Cuevas kársticas, bosques, lagos estacionales y pequeños pueblos históricos forman un territorio tranquilo de extraordinaria riqueza natural.",
    "scope": "La región reúne seis municipios: Bloke, Cerknica, Ilirska Bistrica, Loška dolina, Pivka y Postojna. Explora lugares en el mapa según la cobertura real de Europe Explorer.",
    "cta": "Explorar la región en el mapa",
    "sectionsHeading": "Un paisaje que cambia con el agua",
    "sectionsIntro": "Primorsko-notranjska reúne el subsuelo kárstico, llanuras lacustres abiertas y montañas boscosas. Tres lugares emblemáticos muestran la variedad del territorio.",
    "cards": [
      {
        "h": "El lago de Cerknica y los humedales",
        "p": "Este lago intermitente cambia según el agua del subsuelo kárstico. Cuando se llena, la llanura se convierte en lago; al bajar el nivel, regresan praderas y humedales."
      },
      {
        "h": "Postojna y el mundo kárstico subterráneo",
        "p": "La cueva de Postojna destaca por sus amplias galerías subterráneas. El cercano castillo de Predjama está construido en un acantilado bajo la entrada de una cueva."
      },
      {
        "h": "Rakov Škocjan y los bosques de Snežnik",
        "p": "Rakov Škocjan surgió al derrumbarse el techo de una cueva y conserva puentes naturales de piedra. Al sur se encuentran los lagos estacionales de Pivka y los bosques de Snežnik."
      }
    ],
    "placesHeading": "Seis municipios, un Karst Verde",
    "placesIntro": "Postojna, Cerknica, Pivka, Ilirska Bistrica, Loška dolina y Bloke forman la región y ofrecen distintas entradas a sus paisajes.",
    "placesNote": "Las guías individuales de Europe Explorer se incorporan según la secuencia de producción. Mientras tanto, explora la región directamente en el mapa.",
    "back": "Volver a Eslovenia",
    "tag": "Primorsko-notranjska · ESLOVENIA"
  },
  "fr": {
    "locale": "fr_SI",
    "name": "Primorsko-notranjska",
    "title": "Primorsko-notranjska – lacs karstiques, grottes et Karst vert slovène | Europe Explorer",
    "description": "Découvrez la grotte de Postojna, le lac de Cerknica, Rakov Škocjan, les forêts du Snežnik et six communes du sud-ouest slovène.",
    "kicker": "Le Karst vert slovène entre rivières souterraines, forêts et lacs changeants",
    "lead": "Primorsko-notranjska est une région peu peuplée du sud-ouest de la Slovénie où l’eau façonne le paysage en surface comme sous terre. Grottes karstiques, forêts, lacs saisonniers et petits villages historiques composent un territoire paisible d’une richesse naturelle remarquable.",
    "scope": "La région comprend six communes : Bloke, Cerknica, Ilirska Bistrica, Loška dolina, Pivka et Postojna. Explorez les lieux sur la carte selon la couverture réelle d’Europe Explorer.",
    "cta": "Explorer la région sur la carte",
    "sectionsHeading": "Un paysage sans cesse transformé par l’eau",
    "sectionsIntro": "Primorsko-notranjska rassemble le sous-sol karstique, les plaines lacustres et les montagnes boisées. Trois lieux caractéristiques illustrent la diversité de la région.",
    "cards": [
      {
        "h": "Le lac de Cerknica et les zones humides",
        "p": "Ce lac intermittent varie selon l’eau du sous-sol karstique. Lorsqu’il se remplit, la plaine devient lac ; quand l’eau se retire, prairies et zones humides réapparaissent."
      },
      {
        "h": "Postojna et le monde karstique souterrain",
        "p": "La grotte de Postojna est connue pour ses vastes galeries souterraines. Le château voisin de Predjama est construit dans une falaise, sous l’entrée d’une grotte."
      },
      {
        "h": "Rakov Škocjan et les forêts du Snežnik",
        "p": "Rakov Škocjan s’est formée après l’effondrement d’un plafond de grotte et conserve des ponts naturels de pierre. Au sud se trouvent les lacs intermittents de Pivka et les forêts du Snežnik."
      }
    ],
    "placesHeading": "Six communes, un Karst vert",
    "placesIntro": "Postojna, Cerknica, Pivka, Ilirska Bistrica, Loška dolina et Bloke composent la région, chacune ouvrant une autre porte sur ses paysages.",
    "placesNote": "Les guides Europe Explorer consacrés aux villes et localités seront ajoutés selon la séquence de production. En attendant, explorez la région directement sur la carte.",
    "back": "Retour en Slovénie",
    "tag": "Primorsko-notranjska · SLOVÉNIE"
  },
  "it": {
    "locale": "it_SI",
    "name": "Primorsko-notranjska",
    "title": "Primorsko-notranjska – laghi carsici, grotte e Carso Verde sloveno | Europe Explorer",
    "description": "Scopri la grotta di Postumia, il lago di Cerknica, Rakov Škocjan, le foreste del Snežnik e sei comuni del sud-ovest sloveno.",
    "kicker": "Il Carso Verde sloveno tra fiumi sotterranei, foreste e laghi mutevoli",
    "lead": "Primorsko-notranjska è una regione poco popolata nel sud-ovest della Slovenia, dove l’acqua modella il paesaggio in superficie e sottoterra. Grotte carsiche, foreste, laghi stagionali e piccoli centri storici formano un territorio tranquillo e ricco di straordinari tesori naturali.",
    "scope": "La regione comprende sei comuni: Bloke, Cerknica, Ilirska Bistrica, Loška dolina, Pivka e Postojna. Esplora i luoghi sulla mappa secondo la copertura effettiva di Europe Explorer.",
    "cta": "Esplora la regione sulla mappa",
    "sectionsHeading": "Un paesaggio continuamente trasformato dall’acqua",
    "sectionsIntro": "Primorsko-notranjska riunisce il sottosuolo carsico, le pianure lacustri e le montagne boscose. Tre luoghi caratteristici raccontano la varietà del territorio.",
    "cards": [
      {
        "h": "Il lago di Cerknica e le zone umide",
        "p": "Questo lago intermittente cambia in base all’acqua del sottosuolo carsico. Quando si riempie, la pianura diventa lago; quando l’acqua cala, tornano prati e zone umide."
      },
      {
        "h": "Postojna e il mondo carsico sotterraneo",
        "p": "La grotta di Postumia è famosa per le sue vaste gallerie sotterranee. Il vicino castello di Predjama è costruito nella parete rocciosa sotto l’ingresso di una grotta."
      },
      {
        "h": "Rakov Škocjan e le foreste del Snežnik",
        "p": "Rakov Škocjan si è formata dopo il crollo della volta di una grotta e conserva ponti naturali di pietra. A sud si trovano i laghi intermittenti di Pivka e le foreste del Snežnik."
      }
    ],
    "placesHeading": "Sei comuni, un Carso Verde",
    "placesIntro": "Postojna, Cerknica, Pivka, Ilirska Bistrica, Loška dolina e Bloke formano la regione, offrendo diversi accessi ai suoi paesaggi.",
    "placesNote": "Le guide Europe Explorer dedicate a città e località saranno aggiunte secondo la sequenza di produzione. Nel frattempo, esplora la regione direttamente sulla mappa.",
    "back": "Torna in Slovenia",
    "tag": "Primorsko-notranjska · SLOVENIA"
  },
  "nl": {
    "locale": "nl_SI",
    "name": "Primorsko-notranjska",
    "title": "Primorsko-notranjska – karstmeren, grotten en de Sloveense Groene Karst | Europe Explorer",
    "description": "Ontdek de grot van Postojna, het meer van Cerknica, Rakov Škocjan, de bossen van Snežnik en zes gemeenten in het zuidwesten van Slovenië.",
    "kicker": "De Sloveense Groene Karst met ondergrondse rivieren, bossen en wisselende meren",
    "lead": "Primorsko-notranjska is een dunbevolkte regio in het zuidwesten van Slovenië, waar water het landschap boven en onder de grond vormt. Karstgrotten, bossen, seizoensmeren en kleine historische plaatsen maken samen een rustige streek met een uitzonderlijke natuurlijke rijkdom.",
    "scope": "De regio omvat zes gemeenten: Bloke, Cerknica, Ilirska Bistrica, Loška dolina, Pivka en Postojna. Ontdek plaatsen op de kaart volgens de daadwerkelijke dekking van Europe Explorer.",
    "cta": "Ontdek de regio op de kaart",
    "sectionsHeading": "Een landschap dat steeds door water verandert",
    "sectionsIntro": "Primorsko-notranjska verenigt de karstondergrond, open merenvlakten en beboste bergen. Drie kenmerkende plaatsen tonen de veelzijdigheid van de regio.",
    "cards": [
      {
        "h": "Het meer van Cerknica en wetlands",
        "p": "Dit periodieke meer verandert door water uit de karstondergrond. Als het volloopt, wordt de vlakte een meer; wanneer het water zakt, keren weiden en wetlands terug."
      },
      {
        "h": "Postojna en de ondergrondse karstwereld",
        "p": "De grot van Postojna staat bekend om haar uitgestrekte ondergrondse gangen. Het nabijgelegen kasteel Predjama is gebouwd in een rotswand onder een grotopening."
      },
      {
        "h": "Rakov Škocjan en de bossen van Snežnik",
        "p": "Rakov Škocjan ontstond toen een grotdak instortte en heeft natuurlijke stenen bruggen behouden. In het zuiden liggen de periodieke meren van Pivka en de bossen van Snežnik."
      }
    ],
    "placesHeading": "Zes gemeenten, één Groene Karst",
    "placesIntro": "Postojna, Cerknica, Pivka, Ilirska Bistrica, Loška dolina en Bloke vormen de regio en bieden elk een andere toegang tot het landschap.",
    "placesNote": "Individuele Europe Explorer-gidsen voor steden en plaatsen worden volgens de productiesequentie toegevoegd. Verken de regio voorlopig rechtstreeks op de kaart.",
    "back": "Terug naar Slovenië",
    "tag": "Primorsko-notranjska · SLOVENIË"
  }
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
export async function onRequestGet({params}){const lang=String(params.lang||'').toLowerCase();if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404});const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG,alts=SUPPORTED.map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+SITE+'/'+x+SLUG+'">').join(''),links=SUPPORTED.map(x=>'<a href="/'+x+SLUG+'" lang="'+x+'" hreflang="'+x+'"'+(x===lang?' class="active" aria-current="page"':'')+'>'+x.toUpperCase()+'</a>').join(''),cards=t.cards.map(c=>'<article class="card"><h3>'+esc(c.h)+'</h3><p>'+esc(c.p)+'</p></article>').join(''),country=({cs:'Slovinsko',de:'Slowenien',en:'Slovenia',es:'Eslovenia',fr:'Slovénie',it:'Slovenia',nl:'Slovenië'})[lang],json=[{'@context':'https://schema.org','@type':'AdministrativeArea','name':'Primorsko-notranjska','containedInPlace':{'@type':'Country','name':'Slovenia'},'description':t.description,'url':canonical},{'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem',position:1,name:country,item:SITE+'/'+lang+'/places/slovenia'},{'@type':'ListItem',position:2,name:t.name,item:canonical}]}];return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alts}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><script type="application/ld+json">${JSON.stringify(json).replace(/</g,'\\u003c')}</script><style>@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace}.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 50px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:900px;color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.scope{max-width:900px;color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:250px;min-height:52px;margin-top:25px}.content{max-width:1400px;margin:auto;padding:52px clamp(24px,8vw,130px) 72px}.heading{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.intro{font-size:15px;line-height:1.85;color:#b9c6cf;margin:0 0 26px;max-width:1000px}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.card{padding:22px;border:1px solid #2b4052;border-radius:4px;background:#142437}.card h3{font:600 16px Manrope,sans-serif;color:#f0eee8;margin:0 0 12px}.card p{color:#aab7c0;font-size:13px;line-height:1.75;margin:0}.places{padding-top:52px}.note{color:#aab7c0;line-height:1.7;border:1px dashed #34495b;padding:20px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:40px 22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%;min-width:0}.content{padding:38px 22px 52px}.cards{grid-template-columns:1fr}.foot{align-items:flex-start;flex-direction:column}}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${links}</nav></header><main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/slovenia">${esc(country)}</a> / <span aria-current="page">${esc(t.name)}</span></nav><p class="kicker">${esc(t.kicker)}</p><h1>${esc(t.name)}</h1><p class="lead">${esc(t.lead)}</p><p class="scope">${esc(t.scope)}</p><a class="cta" href="/?view=map&amp;country=SI&amp;lat=${CENTER.lat}&amp;lon=${CENTER.lon}&amp;zoom=${CENTER.zoom}&amp;lang=${lang}">${esc(t.cta)} ↗</a></section><section class="content"><h2 class="heading" id="landscape">${esc(t.sectionsHeading)}</h2><p class="intro">${esc(t.sectionsIntro)}</p><div class="cards">${cards}</div><section class="places"><h2 class="heading">${esc(t.placesHeading)}</h2><p class="intro">${esc(t.placesIntro)}</p><p class="note">${esc(t.placesNote)}</p></section></section></main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovenia">${esc(t.back)} ↗</a></footer></div></body></html>`,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
