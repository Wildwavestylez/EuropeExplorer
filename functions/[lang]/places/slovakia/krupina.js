import page from "../../../_data/krupina-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Krupina_-_Vartovka.JPG",
  filePage: "https://commons.wikimedia.org/wiki/File:Krupina_-_Vartovka.JPG",
  author: "Patrik Kunec",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
