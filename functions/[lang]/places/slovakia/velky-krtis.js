import page from "../../../_data/velky-krtis-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Ve%C4%BEk%C3%BD_Krt%C3%AD%C5%A1_-_Evanjelick%C3%BD_kostol_a_fara.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Ve%C4%BEk%C3%BD_Krt%C3%AD%C5%A1_-_Evanjelick%C3%BD_kostol_a_fara.jpg",
  author: "Ladislav Luppa",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
