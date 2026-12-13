import page from "../../../_data/banska-stiavnica-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Bansk%C3%A1_%C5%A0tiavnica%2C_N%C3%A1mestie_Sv%C3%A4tej_Trojice.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Bansk%C3%A1_%C5%A0tiavnica,_N%C3%A1mestie_Svätej_Trojice.jpg",
  author: "Palickap",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
