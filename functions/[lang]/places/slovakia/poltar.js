import page from "../../../_data/poltar-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/8/88/Polt%C3%A1r_-_Evanjelick%C3%BD_kostol_-a.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Polt%C3%A1r_-_Evanjelick%C3%BD_kostol_-a.jpg",
  author: "Ladislav Luppa",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
