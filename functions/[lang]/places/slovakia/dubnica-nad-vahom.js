import page from "../../../_data/dubnica-nad-vahom-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://commons.wikimedia.org/wiki/Special:FilePath/Dubnica%20nad%20V%C3%A1hom%20%E2%80%93%20manor%20house%2C%20courtyard%20and%20tower.jpg?width=1600",
  filePage: "https://commons.wikimedia.org/wiki/File:Dubnica_nad_V%C3%A1hom_%E2%80%93_manor_house,_courtyard_and_tower.jpg",
  author: "Punteador",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
