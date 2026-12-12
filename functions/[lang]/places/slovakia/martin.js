import page from "../../../_data/martin-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified SNP Square hero photograph metadata for the generated destination photo index.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Martin%2C_n%C3%A1m%C4%9Bst%C3%AD_SNP.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Martin,_n%C3%A1m%C4%9Bst%C3%AD_SNP.jpg",
  author: "Aktron",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
