import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { onRequestGet as carinthiaRequest } from "../../functions/[lang]/places/austria/kaernten.js";
import { onRequestGet as austriaCountryRequest } from "../../functions/[lang]/places/austria.js";
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const regions = readJson("../../data/geography/regions.json");
const schema = readJson("../../data/geography/regions.schema.json");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
const pageSource = readFileSync(new URL("../../functions/[lang]/places/austria/kaernten.js", import.meta.url), "utf8");
const langStart = pageSource.indexOf("const LANGS = ") + "const LANGS = ".length;
const langEnd = pageSource.indexOf("\nfunction escapeHtml", langStart);
const localizedContent = JSON.parse(pageSource.slice(langStart, langEnd));
test("Carinthia is registered as an administrative regional guide", () => {
  const ajv = new Ajv2020({ allErrors: true }); addFormats(ajv);
  const validate = ajv.compile(schema);
  assert.equal(validate(regions), true, JSON.stringify(validate.errors, null, 2));
  const region = regions.regions.find(item => item.id === "at-kaernten");
  assert.ok(region); assert.equal(region.name, "Kärnten"); assert.equal(region.type, "administrative");
  assert.equal(region.route, "/places/austria/kaernten");
  assert.equal(region.source_file, "functions/[lang]/places/austria/kaernten.js");
  assert.equal(region.publication_status, "source_implemented");
  assert.deepEqual(region.country_codes, ["AT"]); assert.deepEqual(region.supported_languages, languages);
  assert.deepEqual(region.destination_ids, []); assert.deepEqual(region.map_scope.country_codes, ["AT"]);
});
test("Carinthia regional hub renders complete localized SSR in all seven languages", async () => {
  const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
  const names = {cs:"Korutany",de:"Kärnten",en:"Carinthia",es:"Carintia",fr:"Carinthie",it:"Carinzia",nl:"Karinthië"};
  for (const language of languages) {
    const response = await carinthiaRequest({params:{lang:language}}); assert.equal(response.status,200,language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="'+language+'">'),language+": locale");
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+language+'/places/austria/kaernten">'),language+": canonical");
    assert.ok(html.includes('hreflang="x-default"'),language+": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="'+locale+'"'),language+": alternate "+locale);
    assert.ok(html.includes('href="/'+language+'/places/austria"'),language+": Austria breadcrumb");
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=46.75&amp;lon=13.8&amp;zoom=7&amp;lang='+language),language+": map deep link");
    assert.ok(html.includes('"@type":"AdministrativeArea"'),language+": structured data");
    assert.ok(html.includes('class="hero-photo"')&&html.includes('Karawanken_und_W%C3%B6rthersee'),language+": regional photo");
    assert.ok(html.includes('class="story"')&&html.includes('id="story-heading"'),language+": editorial story");
    assert.equal((html.match(/class="area-card"/g)||[]).length,5,language+": five geographic areas");
    assert.ok(sitemap.includes("https://europe-explorer.org/"+language+"/places/austria/kaernten"),language+": sitemap");
    assert.ok(html.includes(names[language]),language+": localized name");
  }
});
test("Carinthia regional hub rejects unsupported locales",async()=>{const r=await carinthiaRequest({params:{lang:"pl"}});assert.equal(r.status,404)});
test("Austria country guide links to Carinthia in every locale",async()=>{
  const names={cs:"Korutany",de:"Kärnten",en:"Carinthia",es:"Carintia",fr:"Carinthie",it:"Carinzia",nl:"Karinthië"};
  for(const language of languages){const response=await austriaCountryRequest({params:{lang:language}});assert.equal(response.status,200,language);const html=await response.text();assert.ok(html.includes('href="/'+language+'/places/austria/kaernten"'),language+": route");assert.ok(html.includes(names[language]),language+": name")}
});
