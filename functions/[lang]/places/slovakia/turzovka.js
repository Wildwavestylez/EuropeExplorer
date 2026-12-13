import page from "../../../_data/turzovka-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of Turzovka's landmark Baroque Church of the Assumption.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/1/12/Turzovka%2C_kostol%2C_Noc_kostolov_2015.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Turzovka,_kostol,_Noc_kostolov_2015.jpg",
  author: "Samuel Mudrík",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 2631,
  height: 3956
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
