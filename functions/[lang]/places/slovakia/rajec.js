import page from "../../../_data/rajec-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of Rajec's defining Renaissance town hall on SNP Square.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Square_with_the_Townhall_in_Rajec.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Square_with_the_Townhall_in_Rajec.jpg",
  author: "Schliemann",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  width: 6031,
  height: 3996
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
