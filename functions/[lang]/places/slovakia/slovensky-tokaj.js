import page from "../../../_data/slovensky-tokaj-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// The shared photo-index generator reads this verified PHOTO record for destination cards; keep it aligned with page.photo.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/2/26/Vineyards_in_Slovakian_Tokaj.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Vineyards_in_Slovakian_Tokaj.jpg",
  author: "Igor.vizner",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 1332,
  height: 454
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
