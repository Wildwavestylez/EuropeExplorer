import page from "../../../_data/poprad-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of St Egidius Church and the town bell tower.
// Author: Antimuonium; Wikimedia Commons, CC BY-SA 4.0.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Kostol_sv%C3%A4t%C3%A9ho_Eg%C3%ADdia_%26_Zvonica_v_Poprade%2C_Poprad%2C_2026.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Kostol_svätého_Egídia_&_Zvonica_v_Poprade,_Poprad,_2026.jpg",
  author: "Antimuonium",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
