const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/d/dc/089_01_Svidn%C3%ADk%2C_Slovakia_-_panoramio.jpg",filePage:"https://commons.wikimedia.org/wiki/File:089_01_Svidník,_Slovakia_-_panoramio.jpg",author:"Szodorai Imre [Hun ]",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0"};
import page from "../../_data/svidnik-page.json" with { type: "json" };
import { renderSlovakiaCityPage } from "../../_lib/slovakia-city-page.js";

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
