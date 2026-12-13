import page from "../../../_data/spisska-stara-ves-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of the Gothic Church of the Assumption of the Virgin Mary.
// Author: Ing.Mgr.Jozef Kotulič; Wikimedia Commons, CC BY-SA 4.0.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/5/54/Spi%C5%A1sk%C3%A1_Star%C3%A1_Ves_17_Slovakia55.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Spi%C5%A1sk%C3%A1_Stará_Ves_17_Slovakia55.jpg",
  author: "Ing.Mgr.Jozef Kotulič",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 2560,
  height: 1920
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page: { ...page, photo: { ...page.photo, ...PHOTO } } });
}
