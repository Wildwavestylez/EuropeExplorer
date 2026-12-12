import page from "../../../_data/namestovo-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified Slanický ostrov and Orava Reservoir hero photograph metadata.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/2/20/Slanick%C3%BD_ostrov_umenia%2C_Oravsk%C3%A1_priehrada.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Slanick%C3%BD_ostrov_umenia,_Oravsk%C3%A1_priehrada.jpg",
  author: "Oravská galéria v Dolnom Kubíne",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
