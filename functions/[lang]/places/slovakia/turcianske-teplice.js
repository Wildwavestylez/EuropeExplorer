import page from "../../../_data/turcianske-teplice-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified Wikimedia Commons photograph of the historic Blue Bath (Modrý kúpeľ).
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/2/21/Modr%C3%BD_k%C3%BApe%C4%BE.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Modr%C3%BD_k%C3%BApe%C4%BE.jpg",
  author: "PosoniumAster",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
