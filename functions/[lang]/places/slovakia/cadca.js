import page from "../../../_data/cadca-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Reusable hero photograph metadata for the generated destination photo index.
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Cadca_kostol_sv_Bartolomeja.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Cadca_kostol_sv_Bartolomeja.jpg",
  author: "Samuel Mudrik",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
