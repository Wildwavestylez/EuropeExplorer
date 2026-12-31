const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/7/74/Stara_Lubovna_castle_ID_710-9750.JPG",filePage:"https://commons.wikimedia.org/wiki/File:Stara_Lubovna_castle_ID_710-9750.JPG",author:"Miro Svorc",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0"};
import page from "../../_data/stara-lubovna-page.json" with { type: "json" };
import { renderSlovakiaCityPage } from "../../_lib/slovakia-city-page.js";

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
