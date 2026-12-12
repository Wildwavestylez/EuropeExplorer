import page from "../../../_data/ruzomberok-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified Ružomberok town hall hero photograph metadata for the generated destination photo index.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Radnica_Ru%C5%BEomberok_1.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Radnica_Ru%C5%BEomberok_1.jpg",
  author: "xabeldiz",
  license: "CC BY 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
