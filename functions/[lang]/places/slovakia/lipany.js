import page from "../../../_data/lipany-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of the Church of St Martin in Lipany.
// Author: Bednarcakovad; Wikimedia Commons, CC BY-SA 4.0.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Kostol_sv._Martina_z_Tours.jpg/1920px-Kostol_sv._Martina_z_Tours.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Kostol_sv._Martina_z_Tours.jpg",
  author: "Bednarcakovad",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 1920,
  height: 2560
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page: { ...page, photo: { ...page.photo, ...PHOTO } } });
}
