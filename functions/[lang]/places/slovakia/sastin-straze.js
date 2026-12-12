const SITE="https://europe-explorer.org",SLUG="/places/slovakia/sastin-straze";
const CENTER={lat:"48.6388",lon:"17.1429",zoom:"16"};
const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Bazilika_v_%C5%A0a%C5%A1t%C3%ADne-Str%C3%A1%C5%BEach.jpg/1280px-Bazilika_v_%C5%A0a%C5%A1t%C3%ADne-Str%C3%A1%C5%BEach.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Bazilika_v_%C5%A0a%C5%A1t%C3%ADne-Str%C3%A1%C5%BEach.jpg",author:"Qwerty Qwertik",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Trnavský kraj",de:"Region Trnava",en:"Trnava Region",es:"Región de Trnava",fr:"Région de Trnava",it:"Regione di Trnava",nl:"Regio Trnava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Šaštín-Stráže",
    "title": "Šaštín-Stráže – národní bazilika a poutní tradice Záhoří | Europe Explorer",
    "description": "Objevte Šaštín-Stráže: národní baziliku Sedmibolestné Panny Marie, paulánský klášter, středověké kořeny Šaštína i Stráží a krajinu Záhoří.",
    "kicker": "Poutní srdce Záhoří",
    "lead": "Dvojměstí Šaštín-Stráže je známé především národní bazilikou Sedmibolestné Panny Marie. Barokní chrám s paulánským klášterem však vypráví jen část příběhu místa, jehož kořeny sahají do středověku.",
    "support": "Otevřete mapu Europe Exploreru přímo u baziliky a prozkoumejte poutní areál i okolí města.",
    "cta": "Prozkoumat Šaštín-Stráže na mapě",
    "storyTitle": "Dvě historické obce a slovenské poutní místo",
    "factLabel": "Věděli jste?",
    "fact": "Bazilika byla roku 1964 první stavbou na Slovensku povýšenou na baziliku minor.",
    "imageAlt": "Barokní bazilika Sedmibolestné Panny Marie s klášterním areálem v Šaštíně",
    "back": "Zpět na průvodce Slovenskem",
    "story": "Šaštín a Stráže nad Myjavou mají vlastní středověké kořeny. Šaštín se v písemných pramenech objevuje roku 1218 jako Saswar, zatímco kostel ve Strážích připomíná letopočet 1339; osada kdysi střežila přístup ke královskému hradu v Šaštíně. Příběh zdejší poutní tradice se váže k soše Sedmibolestné Panny Marie, kterou nechala roku 1564 zhotovit Angelika Bakičová. Pauláni získali sochu roku 1733 a rozhodli se vybudovat chrám s klášterem. Základní kámen položili roku 1736, barokní kostel byl slavnostně vysvěcen 15. srpna 1764 za účasti Marie Terezie a Františka Štěpána Lotrinského. Roku 1964 povýšil Pavel VI. chrám na baziliku minor, první na Slovensku. Dvě původně samostatné obce se spojily roku 1960; dnešní město tak propojuje poutní Šaštín, historické Stráže i krajinu Záhoří."
  },
  "de": {
    "locale": "de_SK",
    "h1": "Šaštín-Stráže",
    "title": "Šaštín-Stráže – Nationalbasilika und Wallfahrtstradition im Záhorie | Europe Explorer",
    "description": "Entdecken Sie Šaštín-Stráže mit der Nationalbasilika der Sieben Schmerzen Mariens, dem Paulinerkloster und der mittelalterlichen Geschichte von Šaštín und Stráže.",
    "kicker": "Ein Wallfahrtsort im Herzen des Záhorie",
    "lead": "Šaštín-Stráže ist vor allem für die Nationalbasilika der Sieben Schmerzen Mariens bekannt. Die barocke Kirche und das Paulinerkloster erzählen jedoch nur einen Teil der Geschichte dieses Ortes mit mittelalterlichen Wurzeln.",
    "support": "Öffnen Sie die Europe-Explorer-Karte direkt an der Basilika und entdecken Sie den Wallfahrtskomplex und seine Umgebung.",
    "cta": "Šaštín-Stráže auf der Karte entdecken",
    "storyTitle": "Zwei historische Orte und ein slowakisches Wallfahrtszentrum",
    "factLabel": "Schon gewusst?",
    "fact": "1964 wurde die Kirche als erste in der Slowakei zur Basilica minor erhoben.",
    "imageAlt": "Barocke Basilika der Sieben Schmerzen Mariens mit dem Klosterkomplex in Šaštín",
    "back": "Zurück zum Slowakei-Reiseführer",
    "story": "Šaštín und Stráže nad Myjavou besitzen mittelalterliche Wurzeln. Šaštín erscheint 1218 als Saswar; die Kirche von Stráže trägt die Jahreszahl 1339. Stráže bewachte einst den Zugang zur Burg Šaštín. Angelika Bakičová ließ 1564 die Statue der Schmerzensmutter anfertigen. 1733 übernahmen die Pauliner die Statue und planten Kirche und Kloster. Der Grundstein wurde 1736 gelegt; Maria Theresia nahm 1764 an der Weihe teil. Die barocke Kirche wurde am 15. August 1764 geweiht. 1964 erhob Papst Paul VI. sie zur Basilica minor, zur ersten in der Slowakei. Die zuvor selbstständigen Gemeinden Šaštín und Stráže wurden 1960 vereint. Die heutige Stadt verbindet damit einen bedeutenden Wallfahrtsort, mittelalterliche Ortsgeschichte und die Landschaft des Záhorie."
  },
  "en": {
    "locale": "en_SK",
    "h1": "Šaštín-Stráže",
    "title": "Šaštín-Stráže – National Basilica and pilgrimage heritage in Záhorie | Europe Explorer",
    "description": "Discover Šaštín-Stráže, home to Slovakia’s National Basilica of Our Lady of the Seven Sorrows, its Pauline monastery and the medieval roots of Šaštín and Stráže.",
    "kicker": "A pilgrimage landmark in the heart of Záhorie",
    "lead": "Šaštín-Stráže is best known for Slovakia’s National Basilica of Our Lady of the Seven Sorrows. The Baroque church and Pauline monastery reveal only part of a place whose story reaches back to the Middle Ages.",
    "support": "Open the Europe Explorer map at the basilica and explore the pilgrimage complex and the town around it.",
    "cta": "Explore Šaštín-Stráže on the map",
    "storyTitle": "Two historic communities and Slovakia’s pilgrimage landmark",
    "factLabel": "Did you know?",
    "fact": "In 1964, the church became the first building in Slovakia to receive the title of minor basilica.",
    "imageAlt": "Baroque Basilica of Our Lady of the Seven Sorrows and its monastery complex in Šaštín",
    "back": "Back to the Slovakia guide",
    "story": "Šaštín and Stráže nad Myjavou have distinct medieval roots. Šaštín appears in records in 1218 as Saswar, while the church in Stráže bears the date 1339. Stráže once guarded the approach to Šaštín Castle. The pilgrimage tradition centres on a statue of Our Lady of the Seven Sorrows, commissioned by Angelika Bakičová in 1564. The Pauline order received it in 1733 and planned a pilgrimage church and monastery. Work began in 1736; the Baroque church was consecrated on 15 August 1764 in the presence of Empress Maria Theresa. In 1964, Pope Paul VI raised it to minor-basilica status, the first in Slovakia. The formerly separate communities of Šaštín and Stráže joined in 1960. Today, the town brings together a major pilgrimage destination, medieval history and the wider landscape of Záhorie."
  },
  "es": {
    "locale": "es_SK",
    "h1": "Šaštín-Stráže",
    "title": "Šaštín-Stráže – basílica nacional y tradición de peregrinación en Záhorie | Europe Explorer",
    "description": "Descubra Šaštín-Stráže y la basílica nacional de Nuestra Señora de los Siete Dolores, el monasterio paulino y la historia medieval de Šaštín y Stráže.",
    "kicker": "Un gran destino de peregrinación en Záhorie",
    "lead": "Šaštín-Stráže es conocido sobre todo por la basílica nacional de Nuestra Señora de los Siete Dolores. El templo barroco y el monasterio paulino forman parte de una historia local que se remonta a la Edad Media.",
    "support": "Abra el mapa de Europe Explorer junto a la basílica y explore el recinto de peregrinación y sus alrededores.",
    "cta": "Explorar Šaštín-Stráže en el mapa",
    "storyTitle": "Dos localidades históricas y un centro de peregrinación eslovaco",
    "factLabel": "¿Sabía que…?",
    "fact": "En 1964, el templo se convirtió en el primer edificio de Eslovaquia elevado a basílica menor.",
    "imageAlt": "Basílica barroca de Nuestra Señora de los Siete Dolores y su monasterio en Šaštín",
    "back": "Volver a la guía de Eslovaquia",
    "story": "Šaštín y Stráže nad Myjavou tienen raíces medievales. Šaštín aparece en documentos de 1218 como Saswar, mientras que la iglesia de Stráže lleva la fecha de 1339. Stráže protegía el acceso al castillo de Šaštín. La tradición de peregrinación gira en torno a la imagen de Nuestra Señora de los Siete Dolores, encargada por Angelika Bakičová en 1564. Los paulinos recibieron la imagen en 1733 y planearon construir una iglesia y un monasterio. Las obras comenzaron en 1736; el templo barroco fue consagrado el 15 de agosto de 1764 en presencia de María Teresa. En 1964, el papa Pablo VI lo elevó a basílica menor, la primera de Eslovaquia. Šaštín y Stráže, antes localidades independientes, se unieron en 1960. La ciudad reúne un destino de peregrinación, memoria medieval y el paisaje de Záhorie."
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Šaštín-Stráže",
    "title": "Šaštín-Stráže – basilique nationale et tradition de pèlerinage dans le Záhorie | Europe Explorer",
    "description": "Découvrez Šaštín-Stráže, sa basilique nationale Notre-Dame-des-Sept-Douleurs, son monastère paulinien et l’histoire médiévale de Šaštín et Stráže.",
    "kicker": "Un haut lieu de pèlerinage au cœur du Záhorie",
    "lead": "Šaštín-Stráže est surtout connu pour sa basilique nationale Notre-Dame-des-Sept-Douleurs. L’église baroque et le monastère des Paulins s’inscrivent dans une histoire locale qui remonte au Moyen Âge.",
    "support": "Ouvrez la carte Europe Explorer sur la basilique et explorez le sanctuaire ainsi que les environs de la ville.",
    "cta": "Découvrir Šaštín-Stráže sur la carte",
    "storyTitle": "Deux localités historiques et un haut lieu de pèlerinage slovaque",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1964, l’église est devenue le premier édifice de Slovaquie élevé au rang de basilique mineure.",
    "imageAlt": "Basilique baroque Notre-Dame-des-Sept-Douleurs et son monastère à Šaštín",
    "back": "Retour au guide de la Slovaquie",
    "story": "Šaštín et Stráže nad Myjavou possèdent des racines médiévales. Šaštín apparaît dans les sources en 1218 sous le nom de Saswar ; l’église de Stráže porte la date de 1339. Stráže protégeait l’accès au château de Šaštín. La tradition de pèlerinage est liée à la statue de Notre-Dame des Sept-Douleurs, commandée par Angelika Bakičová en 1564. Les Paulins reçurent la statue en 1733 et projetèrent une église et un monastère. Les travaux commencèrent en 1736 ; l’église baroque fut consacrée le 15 août 1764 en présence de Marie-Thérèse. En 1964, le pape Paul VI l’éleva au rang de basilique mineure, la première de Slovaquie. Šaštín et Stráže, jusque-là communes distinctes, furent réunies en 1960. La ville associe un haut lieu de pèlerinage, une histoire médiévale et les paysages du Záhorie."
  },
  "it": {
    "locale": "it_SK",
    "h1": "Šaštín-Stráže",
    "title": "Šaštín-Stráže – basilica nazionale e tradizione di pellegrinaggio nello Záhorie | Europe Explorer",
    "description": "Scoprite Šaštín-Stráže, la basilica nazionale della Madonna dei Sette Dolori, il monastero dei Paolini e le radici medievali di Šaštín e Stráže.",
    "kicker": "Un luogo di pellegrinaggio nel cuore dello Záhorie",
    "lead": "Šaštín-Stráže è noto soprattutto per la basilica nazionale della Madonna dei Sette Dolori. La chiesa barocca e il monastero dei Paolini raccontano una storia locale che affonda le radici nel Medioevo.",
    "support": "Aprite la mappa di Europe Explorer sulla basilica e scoprite il complesso di pellegrinaggio e i dintorni della città.",
    "cta": "Esplorare Šaštín-Stráže sulla mappa",
    "storyTitle": "Due comunità storiche e un luogo di pellegrinaggio slovacco",
    "factLabel": "Lo sapevate?",
    "fact": "Nel 1964 la chiesa divenne il primo edificio in Slovacchia elevato a basilica minore.",
    "imageAlt": "Basilica barocca della Madonna dei Sette Dolori e complesso monastico a Šaštín",
    "back": "Torna alla guida della Slovacchia",
    "story": "Šaštín e Stráže nad Myjavou hanno origini medievali. Šaštín compare nelle fonti nel 1218 con il nome di Saswar, mentre la chiesa di Stráže reca la data 1339. Un tempo Stráže proteggeva l’accesso al castello di Šaštín. La tradizione di pellegrinaggio ruota attorno alla statua della Madonna dei Sette Dolori, fatta realizzare da Angelika Bakičová nel 1564. I Paolini ricevettero la statua nel 1733 e progettarono una chiesa e un monastero. I lavori iniziarono nel 1736; la chiesa barocca fu consacrata il 15 agosto 1764 alla presenza di Maria Teresa. Nel 1964 papa Paolo VI la elevò a basilica minore, la prima in Slovacchia. Šaštín e Stráže, un tempo comuni autonomi, furono uniti nel 1960. La città riunisce oggi un luogo di pellegrinaggio, testimonianze medievali e il paesaggio dello Záhorie."
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Šaštín-Stráže",
    "title": "Šaštín-Stráže – nationale basiliek en bedevaartstraditie in Záhorie | Europe Explorer",
    "description": "Ontdek Šaštín-Stráže met de nationale basiliek van Onze-Lieve-Vrouw van Zeven Smarten, het paulinenklooster en de middeleeuwse geschiedenis van Šaštín en Stráže.",
    "kicker": "Een belangrijk bedevaartsoord in Záhorie",
    "lead": "Šaštín-Stráže is vooral bekend om de nationale basiliek van Onze-Lieve-Vrouw van Zeven Smarten. De barokkerk en het paulinenklooster maken deel uit van een plaatselijke geschiedenis die teruggaat tot de middeleeuwen.",
    "support": "Open de Europe Explorer-kaart bij de basiliek en ontdek het bedevaartcomplex en de omgeving van de stad.",
    "cta": "Ontdek Šaštín-Stráže op de kaart",
    "storyTitle": "Twee historische plaatsen en een Slowaaks bedevaartsoord",
    "factLabel": "Wist je dat?",
    "fact": "In 1964 werd de kerk het eerste gebouw in Slowakije dat de titel basilica minor kreeg.",
    "imageAlt": "Barokke basiliek van Onze-Lieve-Vrouw van Zeven Smarten met klooster in Šaštín",
    "back": "Terug naar de Slowakije-gids",
    "story": "Šaštín en Stráže nad Myjavou hebben middeleeuwse wortels. Šaštín wordt in bronnen uit 1218 genoemd als Saswar; de kerk van Stráže draagt het jaartal 1339. Stráže bewaakte ooit de toegang tot het kasteel van Šaštín. De bedevaartstraditie draait om het beeld van Onze-Lieve-Vrouw van Zeven Smarten, dat Angelika Bakičová in 1564 liet maken. De paulinen kregen het beeld in 1733 en planden een bedevaartskerk met klooster. De bouw begon in 1736; de barokkerk werd op 15 augustus 1764 ingewijd in aanwezigheid van Maria Theresia. In 1964 verhief paus Paulus VI de kerk tot basilica minor, de eerste in Slowakije. Šaštín en Stráže, voorheen zelfstandige gemeenten, werden in 1960 samengevoegd. De stad verbindt een belangrijk bedevaartsoord, middeleeuwse geschiedenis en het landschap van Záhorie."
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/trnava-region">'+esc(REGION[lang])+'</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"City","name":"Šaštín-Stráže","alternateName":["Šaštín","Stráže nad Myjavou","Saswar"],"containedInPlace":{"@type":"AdministrativeArea","name":REGION[lang]},"address":{"@type":"PostalAddress","addressLocality":"Šaštín-Stráže","addressRegion":REGION[lang],"addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.63681,"longitude":17.14535},"description":t.description,"sameAs":["https://www.mestosastinstraze.sk/mesto/o-meste/","https://www.mestosastinstraze.sk/mesto/o-meste/historia/","https://slovakia.travel/en/places-to-go/on-wanderings-through-slovakia/monastery-and-basilica-of-our-lady-of-sorrows-in-sastin-straze"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/trnava-region"},{"@type":"ListItem","position":3,"name":"Šaštín-Stráže","item":canonical}]}]
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="960">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}