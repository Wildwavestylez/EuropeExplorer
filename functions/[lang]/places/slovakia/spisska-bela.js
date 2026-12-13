import page from "../../../_data/spisska-bela-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of the Church of St Anthony the Hermit in Spišská Belá.
// Author: Petr Vilgus; Wikimedia Commons, CC BY-SA 3.0.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Spisska_Bela_kostel.JPG",
  filePage: "https://commons.wikimedia.org/wiki/File:Spisska_Bela_kostel.JPG",
  author: "Petr Vilgus",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page: { ...page, photo: { ...page.photo, ...PHOTO } } });
}
