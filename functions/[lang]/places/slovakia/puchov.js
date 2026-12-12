import page from "../../../_data/puchov-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Reusable hero photograph metadata for the generated destination photo index.
const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/P%C3%BAchov%20%C5%BDupn%C3%BD%20dom.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:P%C3%BAchov_%C5%BDupn%C3%BD_dom.jpg",
  author: "Peter Mikšík",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
