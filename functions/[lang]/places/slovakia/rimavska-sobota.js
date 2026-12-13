import page from "../../../_data/rimavska-sobota-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Rimavsk%C3%A1_Sobota_-_Hlavn%C3%A9_n%C3%A1mestie.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Rimavsk%C3%A1_Sobota_-_Hlavn%C3%A9_n%C3%A1mestie.jpg",
  author: "Ladislav Luppa",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};
export async function onRequestGet({ params }) { return renderSlovakiaCityPage({ params, page }); }
