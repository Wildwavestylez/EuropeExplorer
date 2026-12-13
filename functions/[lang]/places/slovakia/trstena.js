import page from "../../../_data/trstena-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of M. R. Štefánik Square in Trstená.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/3/33/Trsten%C3%A1%2C_main_square.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Trsten%C3%A1,_main_square.jpg",
  author: "Kamil Czainski",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 4127,
  height: 2886
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
