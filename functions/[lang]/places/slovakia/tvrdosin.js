import page from "../../../_data/tvrdosin-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified Tvrdošín town house photograph metadata for the generated destination photo index.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Mestsk%C3%BD_dom.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Mestský_dom.jpg",
  author: "Cvmu123",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
