import page from "../../../_data/detva-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/9/99/Detva%2C_pre%C4%9Dejo_de_sankta_Francisko_el_Asizo%2C_fronto.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Detva,_preĝejo_de_sankta_Francisko_el_Asizo,_fronto.jpg",
  author: "Michal Matúšov",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
