import page from "../../../_data/liptovsky-hradok-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified hero photograph of the town's defining Gothic castle; attribution is retained in page data.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Liptovsky_Hradok_-_Castle.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Liptovsky_Hradok_-_Castle.jpg",
  author: "Ingo Mehling",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
