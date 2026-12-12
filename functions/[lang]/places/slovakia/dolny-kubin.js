import page from "../../../_data/dolny-kubin-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Reusable hero photograph metadata for the generated destination photo index.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Wooden_colonnade_bridge_over_the_Orava_river_in_Doln%C3%BD_Kub%C3%ADn%2C_Slovakia%2C_March_26%2C_2022.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Wooden_colonnade_bridge_over_the_Orava_river_in_Doln%C3%BD_Kub%C3%ADn%2C_Slovakia%2C_March_26%2C_2022.jpg",
  author: "Oto Zapletal",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
