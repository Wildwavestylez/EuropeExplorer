const SITE="https://europe-explorer.org",SLUG="/places/slovakia/bratislava/grassalkovich-palace";
const CENTER={lat:"48.1491",lon:"17.1077",zoom:"17"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/Grassalkovich_Palace_or_Presidents_Palace,_Bratislava.JPG?width=1280",filePage:"https://commons.wikimedia.org/wiki/File:Grassalkovich_Palace_or_Presidents_Palace,_Bratislava.JPG",author:"Kiwiev",license:"CC0 1.0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Bratislavský kraj",de:"Bratislavaer Region",en:"Bratislava Region",es:"Región de Bratislava",fr:"Région de Bratislava",it:"Regione di Bratislava",nl:"Regio Bratislava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Grasalkovičův palác",
    "title": "Grasalkovičův palác v Bratislavě – prezidentský palác | Europe Explorer",
    "description": "Poznejte Grasalkovičův palác v Bratislavě: pozdně barokní sídlo prezidenta Slovenska a francouzskou zahradu na Hodžově náměstí.",
    "kicker": "Barokní palác, současné sídlo prezidenta",
    "lead": "Na Hodžově náměstí stojí někdejší šlechtické sídlo, které dnes reprezentuje Slovenskou republiku. Za pozdně barokním průčelím se skrývá příběh aristokratických slavností, státní historie a zahrady otevřené veřejnosti.",
    "support": "Najděte prezidentský palác na mapě a objevte další historické památky v pěší vzdálenosti.",
    "cta": "Prozkoumat palác na mapě",
    "storyTitle": "Od šlechtického sídla k prezidentskému paláci",
    "story": "Grasalkovičův palác vznikl v 18. století jako reprezentativní sídlo uherského šlechtice Antala Grassalkoviche. Pozdně barokní stavba hostila aristokratické slavnosti a koncerty; podle bratislavského turistického portálu zde vystupoval také Joseph Haydn. Po rozsáhlé obnově se roku 1996 stala oficiálním sídlem prezidenta Slovenské republiky. Interiéry nejsou běžně přístupné, ale průčelí na Hodžově náměstí patří k výrazným pohledům města. Za palácem leží francouzsky komponovaná zahrada s alejemi, trávníky a fontánou Radosti ze života. Po rekonstrukci znovu otevřela na jaře 2024. Místo spojuje dvorskou kulturu 18. století, současnou státní reprezentaci a klidnou veřejnou zeleň jen několik minut od historického centra.",
    "factLabel": "Věděli jste?",
    "fact": "Palác je oficiálním sídlem prezidenta Slovenské republiky od roku 1996.",
    "imageAlt": "Pozdně barokní Grasalkovičův palác na Hodžově náměstí v Bratislavě",
    "back": "Zpět na Bratislavu"
  },
  "de": {
    "locale": "de_SK",
    "h1": "Grassalkovich-Palais",
    "title": "Grassalkovich-Palais in Bratislava – Präsidentenpalast | Europe Explorer",
    "description": "Entdecken Sie das Grassalkovich-Palais in Bratislava, den spätbarocken Amtssitz des slowakischen Präsidenten mit französischem Garten.",
    "kicker": "Barockes Palais, heutiger Amtssitz",
    "lead": "Am Hodžovo námestie steht ein ehemaliger Adelspalast, der heute die Slowakische Republik repräsentiert. Seine spätbarocke Fassade erzählt von höfischen Festen, Staatsgeschichte und einem öffentlich zugänglichen Garten.",
    "support": "Finde den Präsidentenpalast auf der Karte und entdecke weitere historische Sehenswürdigkeiten in Laufnähe.",
    "cta": "Palais auf der Karte entdecken",
    "storyTitle": "Vom Adelssitz zum Präsidentenpalast",
    "story": "Der Grassalkovich-Palast entstand im 18. Jahrhundert als Stadtpalast des ungarischen Adligen Antal Grassalkovich. Das spätbarocke Gebäude war Schauplatz aristokratischer Feste und Konzerte; laut dem Tourismusportal Bratislavas trat hier auch Joseph Haydn auf. Nach einer Restaurierung wurde der Palast 1996 zum offiziellen Amtssitz des Präsidenten der Slowakischen Republik. Die Innenräume sind normalerweise nicht öffentlich zugänglich, doch die Fassade am Hodžovo námestie prägt das Stadtbild. Dahinter liegt ein französisch gestalteter Garten mit Alleen, Rasenflächen und dem Brunnen „Freude am Leben“. Nach einer Sanierung wurde er im Frühjahr 2024 wieder geöffnet. Hier treffen höfische Kultur, heutige Staatsrepräsentation und eine ruhige Grünanlage nahe der Altstadt aufeinander.",
    "factLabel": "Schon gewusst?",
    "fact": "Seit 1996 ist das Palais der offizielle Amtssitz des slowakischen Präsidenten.",
    "imageAlt": "Spätbarocke Fassade des Grassalkovich-Palais am Hodžovo námestie in Bratislava",
    "back": "Zurück nach Bratislava"
  },
  "en": {
    "locale": "en_SK",
    "h1": "Grassalkovich Palace",
    "title": "Grassalkovich Palace in Bratislava – Presidential Palace | Europe Explorer",
    "description": "Discover Bratislava’s Grassalkovich Palace, a late-Baroque landmark and the official seat of Slovakia’s president, with a formal garden.",
    "kicker": "A baroque palace with a modern role",
    "lead": "On Hodžovo Square, a former aristocratic residence now represents the Slovak Republic. Its late-Baroque façade connects a history of courtly celebrations with the country’s present-day state ceremonies and a garden open to visitors.",
    "support": "Find the Presidential Palace on the map and explore other historic landmarks within walking distance.",
    "cta": "Explore the palace on the map",
    "storyTitle": "From aristocratic residence to presidential palace",
    "story": "The Grassalkovich Palace was built in the 18th century as a residence for the Hungarian nobleman Antal Grassalkovich. The late-Baroque palace hosted aristocratic celebrations and concerts; Bratislava’s tourism board notes that Joseph Haydn performed here. After restoration, it became the official seat of the President of the Slovak Republic in 1996. The interiors are not normally open to visitors, but the façade remains a defining feature of Hodžovo Square. Behind it, a formal French-style garden offers tree-lined paths, lawns and the Fountain of Joy of Life. Following renovation, the garden reopened in spring 2024. The site brings together court culture, contemporary state ceremony and a peaceful public green space near Bratislava’s Old Town.",
    "factLabel": "Did you know?",
    "fact": "The palace has been the official seat of Slovakia’s president since 1996.",
    "imageAlt": "Late-Baroque Grassalkovich Palace on Hodžovo Square in Bratislava",
    "back": "Back to Bratislava"
  },
  "es": {
    "locale": "es_SK",
    "h1": "Palacio Grassalkovich",
    "title": "Palacio Grassalkovich de Bratislava – Palacio Presidencial | Europe Explorer",
    "description": "Descubre el Palacio Grassalkovich de Bratislava, un monumento tardobarroco y sede oficial del presidente eslovaco, con jardín formal.",
    "kicker": "Un palacio barroco con función actual",
    "lead": "En la plaza Hodžovo se alza una antigua residencia aristocrática que hoy representa a la República Eslovaca. Su fachada tardobarroca enlaza las celebraciones cortesanas del pasado con la vida institucional actual y un jardín abierto al público.",
    "support": "Localiza el Palacio Presidencial en el mapa y descubre otros monumentos históricos a poca distancia.",
    "cta": "Explorar el palacio en el mapa",
    "storyTitle": "De residencia aristocrática a palacio presidencial",
    "story": "El palacio Grassalkovich se construyó en el siglo XVIII como residencia del noble húngaro Antal Grassalkovich. El edificio tardobarroco acogió fiestas aristocráticas y conciertos; la oficina de turismo de Bratislava señala que también actuó aquí Joseph Haydn. Tras su restauración, en 1996 se convirtió en la sede oficial del presidente de la República Eslovaca. Sus interiores no suelen estar abiertos al público, pero la fachada de la plaza Hodžovo es uno de los perfiles reconocibles de la ciudad. Detrás se extiende un jardín francés, con avenidas arboladas, césped y la fuente Alegría de la Vida. Tras su renovación, volvió a abrir en la primavera de 2024. El conjunto reúne cultura cortesana, representación institucional y un espacio verde a pocos pasos del casco antiguo.",
    "factLabel": "¿Sabías que…?",
    "fact": "El palacio es sede oficial del presidente eslovaco desde 1996.",
    "imageAlt": "Fachada tardobarroca del Palacio Grassalkovich en la plaza Hodžovo de Bratislava",
    "back": "Volver a Bratislava"
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Palais Grassalkovich",
    "title": "Palais Grassalkovich à Bratislava – palais présidentiel | Europe Explorer",
    "description": "Découvrez le palais Grassalkovich de Bratislava, édifice baroque tardif et siège officiel du président slovaque, avec son jardin à la française.",
    "kicker": "Un palais baroque toujours au cœur de l’État",
    "lead": "Sur la place Hodžovo, une ancienne résidence aristocratique représente aujourd’hui la République slovaque. Sa façade baroque tardive relie l’histoire des fêtes de cour aux cérémonies officielles contemporaines et à un jardin ouvert au public.",
    "support": "Repérez le palais présidentiel sur la carte et découvrez d’autres monuments historiques accessibles à pied.",
    "cta": "Explorer le palais sur la carte",
    "storyTitle": "D’une résidence aristocratique au palais présidentiel",
    "story": "Le palais Grassalkovich fut construit au XVIIIe siècle comme résidence de prestige du noble hongrois Antal Grassalkovich. Cet édifice baroque tardif accueillait fêtes aristocratiques et concerts ; l’office du tourisme de Bratislava indique que Joseph Haydn s’y est également produit. Après une vaste restauration, il est devenu en 1996 le siège officiel du président de la République slovaque. Les intérieurs ne sont généralement pas ouverts au public, mais la façade de la place Hodžovo marque le paysage urbain. À l’arrière, un jardin à la française déploie allées arborées, pelouses et fontaine de la Joie de vivre. Rénové, il a rouvert au public au printemps 2024. Le lieu associe culture de cour, représentation de l’État et espace vert paisible près de la vieille ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le palais est le siège officiel du président slovaque depuis 1996.",
    "imageAlt": "Façade baroque tardive du palais Grassalkovich sur la place Hodžovo à Bratislava",
    "back": "Retour à Bratislava"
  },
  "it": {
    "locale": "it_SK",
    "h1": "Palazzo Grassalkovich",
    "title": "Palazzo Grassalkovich a Bratislava – Palazzo presidenziale | Europe Explorer",
    "description": "Scopri il Palazzo Grassalkovich a Bratislava, edificio tardo-barocco e sede ufficiale del presidente slovacco, con il suo giardino formale.",
    "kicker": "Un palazzo barocco, una funzione contemporanea",
    "lead": "In piazza Hodžovo sorge un’antica residenza aristocratica che oggi rappresenta la Repubblica Slovacca. La facciata tardo-barocca racconta feste di corte, storia istituzionale e un giardino aperto ai visitatori.",
    "support": "Trova il Palazzo presidenziale sulla mappa e scopri altri monumenti storici raggiungibili a piedi.",
    "cta": "Esplora il palazzo sulla mappa",
    "storyTitle": "Da residenza aristocratica a palazzo presidenziale",
    "story": "Il Palazzo Grassalkovich fu costruito nel XVIII secolo come residenza del nobile ungherese Antal Grassalkovich. L’edificio tardo-barocco ospitò feste aristocratiche e concerti; secondo l’ente turistico di Bratislava, qui si esibì anche Joseph Haydn. Dopo un importante restauro, nel 1996 divenne la sede ufficiale del presidente della Repubblica Slovacca. Gli interni normalmente non sono aperti al pubblico, ma la facciata su piazza Hodžovo è uno dei segni distintivi della città. Sul retro si trova un giardino di gusto francese, con viali alberati, prati e la fontana della Gioia di vivere. Dopo i lavori, il giardino ha riaperto nella primavera del 2024. Il luogo unisce cultura di corte, rappresentanza istituzionale e uno spazio verde vicino al centro storico.",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1996 il palazzo è la sede ufficiale del presidente slovacco.",
    "imageAlt": "Facciata tardo-barocca del Palazzo Grassalkovich in piazza Hodžovo a Bratislava",
    "back": "Torna a Bratislava"
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Grassalkovich-paleis",
    "title": "Grassalkovich-paleis in Bratislava – presidentieel paleis | Europe Explorer",
    "description": "Ontdek het Grassalkovich-paleis in Bratislava, een laatbarok monument en de officiële zetel van de Slowaakse president, met formele tuin.",
    "kicker": "Een barok paleis met een hedendaagse rol",
    "lead": "Aan het Hodžovo-plein staat een voormalige adellijke residentie die nu de Slowaakse Republiek vertegenwoordigt. De laatbarokke gevel verbindt hofgeschiedenis met hedendaagse staatsceremonies en een tuin die toegankelijk is voor bezoekers.",
    "support": "Vind het presidentiële paleis op de kaart en ontdek andere historische bezienswaardigheden op loopafstand.",
    "cta": "Ontdek het paleis op de kaart",
    "storyTitle": "Van adellijke residentie tot presidentieel paleis",
    "story": "Het Grassalkovich-paleis werd in de achttiende eeuw gebouwd als residentie voor de Hongaarse edelman Antal Grassalkovich. Het laatbarokke gebouw vormde het decor voor aristocratische feesten en concerten; volgens de toeristische dienst van Bratislava trad ook Joseph Haydn hier op. Na een restauratie werd het paleis in 1996 de officiële zetel van de president van de Slowaakse Republiek. De interieurs zijn doorgaans niet toegankelijk, maar de gevel aan het Hodžovo-plein is herkenbaar in het stadsbeeld. Achter het paleis ligt een Franse tuin met lanen, gazons en de fontein Joy of Life. Na renovatie ging de tuin in het voorjaar van 2024 opnieuw open. Hier komen hofcultuur, hedendaagse staatsceremonie en een rustige groene plek bij de oude binnenstad samen.",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 1996 is het paleis de officiële zetel van de Slowaakse president.",
    "imageAlt": "Laatbarokke gevel van het Grassalkovich-paleis aan het Hodžovo-plein in Bratislava",
    "back": "Terug naar Bratislava"
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava-region">'+REGION[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava">Bratislava</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"TouristAttraction","name":"Grassalkovich Palace","alternateName":["Grasalkovičov palác","Prezidentský palác","Grassalkovich-Palais","Palais Grassalkovich"],"containedInPlace":{"@type":"City","name":"Bratislava"},"address":{"@type":"PostalAddress","streetAddress":"Hodžovo námestie 2978/1","addressLocality":"Bratislava","postalCode":"811 06","addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.1491,"longitude":17.1077},"description":t.description,"sameAs":["https://www.visitbratislava.com/sights-attractions/grassalkovich-palace/","https://www.visitbratislava.com/sights-attractions/grassalkovich-garden/","https://archiv.prezident.sk/zuzana-caputova/en/page/presidential-palace/"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/bratislava-region"},{"@type":"ListItem","position":3,"name":"Bratislava","item":SITE+"/"+lang+"/places/slovakia/bratislava"},{"@type":"ListItem","position":4,"name":t.h1,"item":canonical}]}]const SITE="https://europe-explorer.org",SLUG="/places/slovakia/bratislava/grassalkovich-palace";
const CENTER={lat:"48.1491",lon:"17.1077",zoom:"17"};
const PHOTO={src:"https://commons.wikimedia.org/wiki/Special:FilePath/Grassalkovich_Palace_or_Presidents_Palace,_Bratislava.JPG?width=1280",filePage:"https://commons.wikimedia.org/wiki/File:Grassalkovich_Palace_or_Presidents_Palace,_Bratislava.JPG",author:"Kiwiev",license:"CC0 1.0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"};
const COUNTRY={cs:"Slovensko",de:"Slowakei",en:"Slovakia",es:"Eslovaquia",fr:"Slovaquie",it:"Slovacchia",nl:"Slowakije"};
const REGION={cs:"Bratislavský kraj",de:"Bratislavaer Region",en:"Bratislava Region",es:"Región de Bratislava",fr:"Région de Bratislava",it:"Regione di Bratislava",nl:"Regio Bratislava"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LANGS={
  "cs": {
    "locale": "cs_SK",
    "h1": "Grasalkovičův palác",
    "title": "Grasalkovičův palác v Bratislavě – prezidentský palác | Europe Explorer",
    "description": "Poznejte Grasalkovičův palác v Bratislavě: pozdně barokní sídlo prezidenta Slovenska a francouzskou zahradu na Hodžově náměstí.",
    "kicker": "Barokní palác, současné sídlo prezidenta",
    "lead": "Na Hodžově náměstí stojí někdejší šlechtické sídlo, které dnes reprezentuje Slovenskou republiku. Za pozdně barokním průčelím se skrývá příběh aristokratických slavností, státní historie a zahrady otevřené veřejnosti.",
    "support": "Najděte prezidentský palác na mapě a objevte další historické památky v pěší vzdálenosti.",
    "cta": "Prozkoumat palác na mapě",
    "storyTitle": "Od šlechtického sídla k prezidentskému paláci",
    "story": "Grasalkovičův palác vznikl v 18. století jako reprezentativní sídlo uherského šlechtice Antala Grassalkoviche. Pozdně barokní stavba hostila aristokratické slavnosti a koncerty; podle bratislavského turistického portálu zde vystupoval také Joseph Haydn. Po rozsáhlé obnově se roku 1996 stala oficiálním sídlem prezidenta Slovenské republiky. Interiéry nejsou běžně přístupné, ale průčelí na Hodžově náměstí patří k výrazným pohledům města. Za palácem leží francouzsky komponovaná zahrada s alejemi, trávníky a fontánou Radosti ze života. Po rekonstrukci znovu otevřela na jaře 2024. Místo spojuje dvorskou kulturu 18. století, současnou státní reprezentaci a klidnou veřejnou zeleň jen několik minut od historického centra.",
    "factLabel": "Věděli jste?",
    "fact": "Palác je oficiálním sídlem prezidenta Slovenské republiky od roku 1996.",
    "imageAlt": "Pozdně barokní Grasalkovičův palác na Hodžově náměstí v Bratislavě",
    "back": "Zpět na Bratislavu"
  },
  "de": {
    "locale": "de_SK",
    "h1": "Grassalkovich-Palais",
    "title": "Grassalkovich-Palais in Bratislava – Präsidentenpalast | Europe Explorer",
    "description": "Entdecken Sie das Grassalkovich-Palais in Bratislava, den spätbarocken Amtssitz des slowakischen Präsidenten mit französischem Garten.",
    "kicker": "Barockes Palais, heutiger Amtssitz",
    "lead": "Am Hodžovo námestie steht ein ehemaliger Adelspalast, der heute die Slowakische Republik repräsentiert. Seine spätbarocke Fassade erzählt von höfischen Festen, Staatsgeschichte und einem öffentlich zugänglichen Garten.",
    "support": "Finde den Präsidentenpalast auf der Karte und entdecke weitere historische Sehenswürdigkeiten in Laufnähe.",
    "cta": "Palais auf der Karte entdecken",
    "storyTitle": "Vom Adelssitz zum Präsidentenpalast",
    "story": "Der Grassalkovich-Palast entstand im 18. Jahrhundert als Stadtpalast des ungarischen Adligen Antal Grassalkovich. Das spätbarocke Gebäude war Schauplatz aristokratischer Feste und Konzerte; laut dem Tourismusportal Bratislavas trat hier auch Joseph Haydn auf. Nach einer Restaurierung wurde der Palast 1996 zum offiziellen Amtssitz des Präsidenten der Slowakischen Republik. Die Innenräume sind normalerweise nicht öffentlich zugänglich, doch die Fassade am Hodžovo námestie prägt das Stadtbild. Dahinter liegt ein französisch gestalteter Garten mit Alleen, Rasenflächen und dem Brunnen „Freude am Leben“. Nach einer Sanierung wurde er im Frühjahr 2024 wieder geöffnet. Hier treffen höfische Kultur, heutige Staatsrepräsentation und eine ruhige Grünanlage nahe der Altstadt aufeinander.",
    "factLabel": "Schon gewusst?",
    "fact": "Seit 1996 ist das Palais der offizielle Amtssitz des slowakischen Präsidenten.",
    "imageAlt": "Spätbarocke Fassade des Grassalkovich-Palais am Hodžovo námestie in Bratislava",
    "back": "Zurück nach Bratislava"
  },
  "en": {
    "locale": "en_SK",
    "h1": "Grassalkovich Palace",
    "title": "Grassalkovich Palace in Bratislava – Presidential Palace | Europe Explorer",
    "description": "Discover Bratislava’s Grassalkovich Palace, a late-Baroque landmark and the official seat of Slovakia’s president, with a formal garden.",
    "kicker": "A baroque palace with a modern role",
    "lead": "On Hodžovo Square, a former aristocratic residence now represents the Slovak Republic. Its late-Baroque façade connects a history of courtly celebrations with the country’s present-day state ceremonies and a garden open to visitors.",
    "support": "Find the Presidential Palace on the map and explore other historic landmarks within walking distance.",
    "cta": "Explore the palace on the map",
    "storyTitle": "From aristocratic residence to presidential palace",
    "story": "The Grassalkovich Palace was built in the 18th century as a residence for the Hungarian nobleman Antal Grassalkovich. The late-Baroque palace hosted aristocratic celebrations and concerts; Bratislava’s tourism board notes that Joseph Haydn performed here. After restoration, it became the official seat of the President of the Slovak Republic in 1996. The interiors are not normally open to visitors, but the façade remains a defining feature of Hodžovo Square. Behind it, a formal French-style garden offers tree-lined paths, lawns and the Fountain of Joy of Life. Following renovation, the garden reopened in spring 2024. The site brings together court culture, contemporary state ceremony and a peaceful public green space near Bratislava’s Old Town.",
    "factLabel": "Did you know?",
    "fact": "The palace has been the official seat of Slovakia’s president since 1996.",
    "imageAlt": "Late-Baroque Grassalkovich Palace on Hodžovo Square in Bratislava",
    "back": "Back to Bratislava"
  },
  "es": {
    "locale": "es_SK",
    "h1": "Palacio Grassalkovich",
    "title": "Palacio Grassalkovich de Bratislava – Palacio Presidencial | Europe Explorer",
    "description": "Descubre el Palacio Grassalkovich de Bratislava, un monumento tardobarroco y sede oficial del presidente eslovaco, con jardín formal.",
    "kicker": "Un palacio barroco con función actual",
    "lead": "En la plaza Hodžovo se alza una antigua residencia aristocrática que hoy representa a la República Eslovaca. Su fachada tardobarroca enlaza las celebraciones cortesanas del pasado con la vida institucional actual y un jardín abierto al público.",
    "support": "Localiza el Palacio Presidencial en el mapa y descubre otros monumentos históricos a poca distancia.",
    "cta": "Explorar el palacio en el mapa",
    "storyTitle": "De residencia aristocrática a palacio presidencial",
    "story": "El palacio Grassalkovich se construyó en el siglo XVIII como residencia del noble húngaro Antal Grassalkovich. El edificio tardobarroco acogió fiestas aristocráticas y conciertos; la oficina de turismo de Bratislava señala que también actuó aquí Joseph Haydn. Tras su restauración, en 1996 se convirtió en la sede oficial del presidente de la República Eslovaca. Sus interiores no suelen estar abiertos al público, pero la fachada de la plaza Hodžovo es uno de los perfiles reconocibles de la ciudad. Detrás se extiende un jardín francés, con avenidas arboladas, césped y la fuente Alegría de la Vida. Tras su renovación, volvió a abrir en la primavera de 2024. El conjunto reúne cultura cortesana, representación institucional y un espacio verde a pocos pasos del casco antiguo.",
    "factLabel": "¿Sabías que…?",
    "fact": "El palacio es sede oficial del presidente eslovaco desde 1996.",
    "imageAlt": "Fachada tardobarroca del Palacio Grassalkovich en la plaza Hodžovo de Bratislava",
    "back": "Volver a Bratislava"
  },
  "fr": {
    "locale": "fr_SK",
    "h1": "Palais Grassalkovich",
    "title": "Palais Grassalkovich à Bratislava – palais présidentiel | Europe Explorer",
    "description": "Découvrez le palais Grassalkovich de Bratislava, édifice baroque tardif et siège officiel du président slovaque, avec son jardin à la française.",
    "kicker": "Un palais baroque toujours au cœur de l’État",
    "lead": "Sur la place Hodžovo, une ancienne résidence aristocratique représente aujourd’hui la République slovaque. Sa façade baroque tardive relie l’histoire des fêtes de cour aux cérémonies officielles contemporaines et à un jardin ouvert au public.",
    "support": "Repérez le palais présidentiel sur la carte et découvrez d’autres monuments historiques accessibles à pied.",
    "cta": "Explorer le palais sur la carte",
    "storyTitle": "D’une résidence aristocratique au palais présidentiel",
    "story": "Le palais Grassalkovich fut construit au XVIIIe siècle comme résidence de prestige du noble hongrois Antal Grassalkovich. Cet édifice baroque tardif accueillait fêtes aristocratiques et concerts ; l’office du tourisme de Bratislava indique que Joseph Haydn s’y est également produit. Après une vaste restauration, il est devenu en 1996 le siège officiel du président de la République slovaque. Les intérieurs ne sont généralement pas ouverts au public, mais la façade de la place Hodžovo marque le paysage urbain. À l’arrière, un jardin à la française déploie allées arborées, pelouses et fontaine de la Joie de vivre. Rénové, il a rouvert au public au printemps 2024. Le lieu associe culture de cour, représentation de l’État et espace vert paisible près de la vieille ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le palais est le siège officiel du président slovaque depuis 1996.",
    "imageAlt": "Façade baroque tardive du palais Grassalkovich sur la place Hodžovo à Bratislava",
    "back": "Retour à Bratislava"
  },
  "it": {
    "locale": "it_SK",
    "h1": "Palazzo Grassalkovich",
    "title": "Palazzo Grassalkovich a Bratislava – Palazzo presidenziale | Europe Explorer",
    "description": "Scopri il Palazzo Grassalkovich a Bratislava, edificio tardo-barocco e sede ufficiale del presidente slovacco, con il suo giardino formale.",
    "kicker": "Un palazzo barocco, una funzione contemporanea",
    "lead": "In piazza Hodžovo sorge un’antica residenza aristocratica che oggi rappresenta la Repubblica Slovacca. La facciata tardo-barocca racconta feste di corte, storia istituzionale e un giardino aperto ai visitatori.",
    "support": "Trova il Palazzo presidenziale sulla mappa e scopri altri monumenti storici raggiungibili a piedi.",
    "cta": "Esplora il palazzo sulla mappa",
    "storyTitle": "Da residenza aristocratica a palazzo presidenziale",
    "story": "Il Palazzo Grassalkovich fu costruito nel XVIII secolo come residenza del nobile ungherese Antal Grassalkovich. L’edificio tardo-barocco ospitò feste aristocratiche e concerti; secondo l’ente turistico di Bratislava, qui si esibì anche Joseph Haydn. Dopo un importante restauro, nel 1996 divenne la sede ufficiale del presidente della Repubblica Slovacca. Gli interni normalmente non sono aperti al pubblico, ma la facciata su piazza Hodžovo è uno dei segni distintivi della città. Sul retro si trova un giardino di gusto francese, con viali alberati, prati e la fontana della Gioia di vivere. Dopo i lavori, il giardino ha riaperto nella primavera del 2024. Il luogo unisce cultura di corte, rappresentanza istituzionale e uno spazio verde vicino al centro storico.",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1996 il palazzo è la sede ufficiale del presidente slovacco.",
    "imageAlt": "Facciata tardo-barocca del Palazzo Grassalkovich in piazza Hodžovo a Bratislava",
    "back": "Torna a Bratislava"
  },
  "nl": {
    "locale": "nl_SK",
    "h1": "Grassalkovich-paleis",
    "title": "Grassalkovich-paleis in Bratislava – presidentieel paleis | Europe Explorer",
    "description": "Ontdek het Grassalkovich-paleis in Bratislava, een laatbarok monument en de officiële zetel van de Slowaakse president, met formele tuin.",
    "kicker": "Een barok paleis met een hedendaagse rol",
    "lead": "Aan het Hodžovo-plein staat een voormalige adellijke residentie die nu de Slowaakse Republiek vertegenwoordigt. De laatbarokke gevel verbindt hofgeschiedenis met hedendaagse staatsceremonies en een tuin die toegankelijk is voor bezoekers.",
    "support": "Vind het presidentiële paleis op de kaart en ontdek andere historische bezienswaardigheden op loopafstand.",
    "cta": "Ontdek het paleis op de kaart",
    "storyTitle": "Van adellijke residentie tot presidentieel paleis",
    "story": "Het Grassalkovich-paleis werd in de achttiende eeuw gebouwd als residentie voor de Hongaarse edelman Antal Grassalkovich. Het laatbarokke gebouw vormde het decor voor aristocratische feesten en concerten; volgens de toeristische dienst van Bratislava trad ook Joseph Haydn hier op. Na een restauratie werd het paleis in 1996 de officiële zetel van de president van de Slowaakse Republiek. De interieurs zijn doorgaans niet toegankelijk, maar de gevel aan het Hodžovo-plein is herkenbaar in het stadsbeeld. Achter het paleis ligt een Franse tuin met lanen, gazons en de fontein Joy of Life. Na renovatie ging de tuin in het voorjaar van 2024 opnieuw open. Hier komen hofcultuur, hedendaagse staatsceremonie en een rustige groene plek bij de oude binnenstad samen.",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 1996 is het paleis de officiële zetel van de Slowaakse president.",
    "imageAlt": "Laatbarokke gevel van het Grassalkovich-paleis aan het Hodžovo-plein in Bratislava",
    "back": "Terug naar Bratislava"
  }
};
function mapUrl(lang){return "/?"+new URLSearchParams({view:"map",country:"SK",lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
function crumbs(lang,t){return '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/'+lang+'/places/slovakia">'+COUNTRY[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava-region">'+REGION[lang]+'</a><span>›</span><a href="/'+lang+'/places/slovakia/bratislava">Bratislava</a><span>›</span><span aria-current="page">'+esc(t.h1)+'</span></nav>'}
export async function onRequestGet({params}){
const lang=String(params.lang||"").toLowerCase();if(!Object.hasOwn(LANGS,lang))return new Response("Not found",{status:404});
const t=LANGS[lang],canonical=SITE+"/"+lang+SLUG,locales=Object.keys(LANGS);
const alternates=locales.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+"/"+code+SLUG+'">').join("\n");
const switcher=locales.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' class="active" aria-current="page"':'')+'>'+code.toUpperCase()+'</a>').join("");
const schema=[{"@context":"https://schema.org","@type":"TouristAttraction","name":"Eurovea Waterfront","alternateName":["Nábrežie Eurovea","Promenáda Eurovea","Eurovea Danube Promenade"],"containedInPlace":{"@type":"City","name":"Bratislava"},"address":{"@type":"PostalAddress","streetAddress":"Pribinova 8","addressLocality":"Bratislava","postalCode":"811 09","addressCountry":"SK"},"geo":{"@type":"GeoCoordinates","latitude":48.139694,"longitude":17.122361},"description":t.description,"sameAs":["https://www.visitbratislava.com/shopping/eurovea/","https://eurovea.sk/en/promenade-by-the-danube","https://euroveacity.com/"],"url":canonical,"image":PHOTO.src},{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":COUNTRY[lang],"item":SITE+"/"+lang+"/places/slovakia"},{"@type":"ListItem","position":2,"name":REGION[lang],"item":SITE+"/"+lang+"/places/slovakia/bratislava-region"},{"@type":"ListItem","position":3,"name":"Bratislava","item":SITE+"/"+lang+"/places/slovakia/bratislava"},{"@type":"ListItem","position":4,"name":t.h1,"item":canonical}]}]
const html=["<!doctype html>",'<html lang="'+lang+'">',"<head>",'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',"<title>"+esc(t.title)+"</title><meta name=\"description\" content=\""+esc(t.description)+"\">",'<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+"/en"+SLUG+'">'+alternates,'<meta name="robots" content="index,follow,max-image-preview:large">','<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+esc(t.title)+'"><meta property="og:description" content="'+esc(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+esc(t.imageAlt)+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="852">','<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'"><meta name="twitter:image:alt" content="'+esc(t.imageAlt)+'">','<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+"</script>","<style>","@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);",":root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh}",".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px monospace}.languages a.active{color:#f2a65a;background:#263647}",".hero{padding:30px clamp(23px,7vw,100px) 44px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:9px;margin:0 0 25px;color:#91a2ae;font:11px monospace}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb [aria-current=page]{color:#e9edf0}.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.kicker{margin:0 0 15px;color:#e5a45f;font:11px monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 18px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.72;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:15px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid white;outline-offset:3px}",".photo-wrap{margin:0;min-width:0;background:#142437;border:1px solid #34495b;border-radius:8px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:10px 13px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}",".story{padding:48px clamp(23px,7vw,100px) 56px}.story article{max-width:920px;margin:auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:24px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}",".foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}","@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:22px}.hero{padding-top:27px}.photo-wrap{max-width:760px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.hero{padding:23px 20px 32px}.breadcrumb{font-size:10px;gap:6px;margin-bottom:20px}.hero-grid{gap:20px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:32px 20px 40px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}","</style>","</head>",'<body><div class="shell">','<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">'+switcher+"</nav></header>","<main>",'<section class="hero"><div class="hero-inner">'+crumbs(lang,t)+'<div class="hero-grid"><div><p class="kicker">'+esc(t.kicker)+'</p><h1>'+esc(t.h1)+'</h1><p class="lead">'+esc(t.lead)+'</p><p class="map-support">'+esc(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+esc(t.cta)+' ↗</a></div></div>','<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="852" alt="'+esc(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure></div></div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+esc(t.storyTitle)+'</h2><p>'+esc(t.story)+'</p><div class="fact"><strong>'+esc(t.factLabel)+'</strong> '+esc(t.fact)+'</div></article></section>',"</main>",'<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/'+lang+'/places/slovakia/bratislava'+'">'+esc(t.back)+' ↗</a></footer>',"</div></body></html>"].join("\n");
return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=1800","x-content-type-options":"nosniff"}});
}
