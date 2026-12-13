import page from "../../../_data/presov-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of the Co-Cathedral of St Nicholas.
// Author: Pierre Bona; Wikimedia Commons, CC BY-SA 3.0.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Presov_St_Nicholas.jpg/1280px-Presov_St_Nicholas.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Presov_St_Nicholas.jpg",
  author: "Pierre Bona",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
