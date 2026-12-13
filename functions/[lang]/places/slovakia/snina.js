import page from "../../../_data/snina-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of Snina's Neoclassical manor house.
// Author: Jiří Komárek; Wikimedia Commons, CC BY-SA 4.0.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Ka%C5%A1tie%C4%BE%2C_Snina.jpg/1280px-Ka%C5%A1tie%C4%BE%2C_Snina.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Ka%C5%A1tie%C4%BE,_Snina.jpg",
  author: "Jiří Komárek",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
