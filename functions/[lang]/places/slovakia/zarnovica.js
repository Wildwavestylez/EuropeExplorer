import page from "../../../_data/zarnovica-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/d/de/04_Hrad_Revi%C5%A1te_-_1._4._2017.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:04_Hrad_Revi%C5%A1te_-_1._4._2017.jpg",
  author: "Patrik Kunec",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
