import page from "../../../_data/trebisov-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of the Neo-Gothic Andrássy Mausoleum in Trebišov.
// Author: Investigatio; Wikimedia Commons, CC BY-SA 3.0.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/8/87/Trebisov_Andrassyovsky_kastiel_%28Mausoleum%29-04.JPG",
  filePage: "https://commons.wikimedia.org/wiki/File:Trebisov_Andrassyovsky_kastiel_(Mausoleum)-04.JPG",
  author: "Investigatio",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
