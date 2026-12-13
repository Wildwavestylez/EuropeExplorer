import page from "../../../_data/svit-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/7/72/Mesto_Svit_20_Slovakia.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Mesto_Svit_20_Slovakia.jpg",
  author: "Ing. Mgr. Jozef Kotulič",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page: { ...page, photo: { ...page.photo, ...PHOTO } } });
}
