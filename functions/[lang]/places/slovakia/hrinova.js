import page from "../../../_data/hrinova-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Hri%C5%88ov%C3%A1_-_poh%C4%BEad_na_Hri%C5%88ov%C3%BA-1.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Hri%C5%88ov%C3%A1_-_poh%C4%BEad_na_Hri%C5%88ov%C3%BA-1.jpg",
  author: "Ladislav Luppa",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
