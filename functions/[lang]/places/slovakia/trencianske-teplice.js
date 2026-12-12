import page from "../../../_data/trencianske-teplice-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Tren%C4%8Dianske_Teplice%2C_Hammam.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Tren%C4%8Dianske_Teplice,_Hammam.jpg",
  author: "Jan Polák",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
