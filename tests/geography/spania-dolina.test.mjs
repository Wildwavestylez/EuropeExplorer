import test from "node:test";
import assert from "node:assert/strict";
import page from "../../functions/_data/spania-dolina-page.json" assert { type: "json" };

test("Špania Dolina editorial stories meet the seven-language length standard", () => {
  for (const locale of ["cs", "de", "en", "es", "fr", "it", "nl"]) {
    assert.ok(page.stories[locale].length >= 700 && page.stories[locale].length <= 800, locale + " story length: " + page.stories[locale].length);
  }
});
