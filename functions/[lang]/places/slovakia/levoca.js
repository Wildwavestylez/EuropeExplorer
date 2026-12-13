import page from "../../../_data/levoca-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified Wikimedia Commons photograph of the Basilica of St James in Levoča.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Church_of_St._James_in_Levo%C4%8Da.jpg/1280px-Church_of_St._James_in_Levo%C4%8Da.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Church_of_St._James_in_Levo%C4%8Da.jpg",
  author: "Keith Page",
  license: "CC BY-SA 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
