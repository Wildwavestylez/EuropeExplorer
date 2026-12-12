import page from "../../../_data/kysucke-nove-mesto-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Seven-locale city route; the shared contract test verifies localized SSR, map and photo attribution.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/0/03/Kysuck%C3%A9_Nov%C3%A9_Mesto%2C_Hlavn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Kysuck%C3%A9_Nov%C3%A9_Mesto%2C_Hlavn%C3%AD_n%C3%A1m%C4%9Bst%C3%AD.jpg",
  author: "Vojtěch Dočkal",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
