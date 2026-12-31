const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/7/7e/Saint_Bartholomew_church_in_Prievidza_03.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Saint_Bartholomew_church_in_Prievidza_03.jpg",author:"Doronenko",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0"};
import page from "../../_data/prievidza-page.json" with { type: "json" };
import { renderSlovakiaCityPage } from "../../_lib/slovakia-city-page.js";

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
