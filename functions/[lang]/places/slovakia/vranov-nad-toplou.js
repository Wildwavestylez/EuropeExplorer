const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Basilica_Vranov_nad_Top%C4%BEou_front_side.JPG/960px-Basilica_Vranov_nad_Top%C4%BEou_front_side.JPG",
  filePage: "https://commons.wikimedia.org/wiki/File:Basilica_Vranov_nad_Top%C4%BEou_front_side.JPG",
  author: "3pa3ck3",
  license: "Public domain",
  licenseUrl: "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain"
};

import page from "../../../_data/vranov-nad-toplou-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
