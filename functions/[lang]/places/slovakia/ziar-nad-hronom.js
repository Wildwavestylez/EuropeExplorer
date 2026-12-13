import page from "../../../_data/ziar-nad-hronom-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/b/ba/%C5%BDiar_nad_Hronom_-_Ka%C5%A1tie%C4%BE.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Žiar_nad_Hronom_-_Kaštieľ.jpg",
  author: "Ladislav Luppa",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
