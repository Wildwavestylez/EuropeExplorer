import page from "../../../_data/zvolen-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Zvolen_z%C3%A1mok.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Zvolen_z%C3%A1mok.jpg",
  author: "Martinlv",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
