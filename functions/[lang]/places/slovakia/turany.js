import page from "../../../_data/turany-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of the fortified Church of St Gall in Turany.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Turany02.JPG",
  filePage: "https://commons.wikimedia.org/wiki/File:Turany02.JPG",
  author: "Szeder László",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 1600,
  height: 1200
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
