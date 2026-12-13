const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Vysok%C3%A9_Tatry_panorama.jpg/960px-Vysok%C3%A9_Tatry_panorama.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Vysok%C3%A9_Tatry_panorama.jpg",
  author: "Midnight Runner",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

import page from "../../../_data/vysoke-tatry-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
