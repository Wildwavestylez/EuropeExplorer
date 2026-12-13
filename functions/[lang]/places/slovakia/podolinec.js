import page from "../../../_data/podolinec-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of Marian Square, the Church of the Assumption and the Renaissance bell tower.
// Author: Andrej Macko; Wikimedia Commons, CC BY-SA 3.0.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Podol%C3%ADnec_0111628.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Podol%C3%ADnec_0111628.jpg",
  author: "Andrej Macko",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page: { ...page, photo: { ...page.photo, ...PHOTO } } });
}
