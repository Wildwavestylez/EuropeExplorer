import page from "../../../_data/sabinov-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of Sabinov town centre on Námestie slobody.
// Author: Ing.Mgr.Jozef Kotulič; Wikimedia Commons, CC BY-SA 4.0.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Centrum%2C_Sabinov_21_Slovakia.jpg/1280px-Centrum%2C_Sabinov_21_Slovakia.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Centrum,_Sabinov_21_Slovakia.jpg",
  author: "Ing.Mgr.Jozef Kotulič",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
