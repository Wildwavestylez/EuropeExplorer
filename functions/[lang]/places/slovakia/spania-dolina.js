import page from "../../../_data/spania-dolina-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/e/ec/%C5%A0pania_Dolina_-_panor%C3%A1ma_2019.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:%C5%A0pania_Dolina_-_panor%C3%A1ma_2019.jpg",
  author: "Mineralysk",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
