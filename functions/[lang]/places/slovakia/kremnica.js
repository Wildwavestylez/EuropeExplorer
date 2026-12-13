import page from "../../../_data/kremnica-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/1/12/Kremnica_-_%C5%A0tef%C3%A1nikovo_n%C3%A1mestie.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Kremnica_-_Štefánikovo_námestie.jpg",
  author: "Ladislav Luppa",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
