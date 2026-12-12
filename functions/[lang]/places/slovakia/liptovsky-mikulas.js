import page from "../../../_data/liptovsky-mikulas-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Reusable hero photograph metadata for the generated destination photo index.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Liptovsk%C3%BD_Mikul%C3%A1%C5%A1%2C_N%C3%A1mest%C3%AD_Osvoboditel%C5%AF_%28kv%C4%9Bten_2024%29.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Liptovsk%C3%BD_Mikul%C3%A1%C5%A1%2C_N%C3%A1m%C4%9Bst%C3%AD_Osvoboditel%C5%AF_%28kv%C4%9Bten_2024%29.jpg",
  author: "Vojtasekd",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
