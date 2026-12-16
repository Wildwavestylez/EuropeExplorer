import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { onRequestGet as mondseeLakeRequest } from "../../functions/[lang]/places/austria/mondsee-lake.js";
const source = readFileSync(new URL("../../functions/[lang]/places/austria/mondsee-lake.js", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../../public/sitemap.xml", import.meta.url), "utf8");
const languages = ["cs", "de", "en", "es", "fr", "it", "nl"];
test("Lake Mondsee is a distinct seven-language natural destination", async () => {
  const stories = [...source.matchAll(/"story": "([^"]+)"/g)].map(match => match[1]);
  assert.equal(stories.length, 7, "seven localized editorial stories");
  for (const story of stories) assert.ok(story.length >= 700 && story.length <= 800, "story length: " + story.length);
  for (const language of languages) {
    const response = await mondseeLakeRequest({ params: { lang: language } });
    assert.equal(response.status, 200, language);
    const html = await response.text();
    assert.ok(html.includes('<html lang="' + language + '">'), language + ": locale");
    assert.ok(html.includes('https://europe-explorer.org/' + language + '/places/austria/mondsee-lake'), language + ": canonical");
    assert.ok(html.includes('hreflang="x-default"'), language + ": x-default");
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), language + ": alternate " + locale);
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=47.856400&amp;lon=13.349300&amp;zoom=12&amp;lang=' + language), language + ": map link");
    assert.ok(html.includes("Drachenwand_from_Mondsee.jpg"), language + ": photo");
    assert.ok(html.includes("Bernhard Frena") && html.includes("CC BY-SA 3.0"), language + ": photo attribution");
    assert.ok(html.includes('class="story"'), language + ": editorial story");
    const url = "https://europe-explorer.org/" + language + "/places/austria/mondsee-lake";
    assert.equal(sitemap.split("<loc>" + url + "</loc>").length - 1, 1, language + ": single sitemap entry");
  }
});
