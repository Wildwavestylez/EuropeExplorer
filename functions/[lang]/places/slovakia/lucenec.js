import page from "../../../_data/lucenec-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Lu%C4%8Denec%2C_Slovakia-_Neological_Synagogue_-_2024.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Lu%C4%8Denec,_Slovakia-_Neological_Synagogue_-_2024.jpg",
  author: "Patrik Kunec",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
