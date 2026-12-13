import page from "../../../_data/kezmarok-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified Wikimedia Commons photograph of Kežmarok Castle.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Kezmarok_Castle.jpg/1280px-Kezmarok_Castle.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Kezmarok_Castle.jpg",
  author: "10ricardo",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
