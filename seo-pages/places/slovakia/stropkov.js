const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/3/37/Stropkov_17_Slovakia24.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Stropkov_17_Slovakia24.jpg",author:"Ing.Mgr.Jozef Kotulič",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0"};
import page from "../../_data/stropkov-page.json" with { type: "json" };
import { renderSlovakiaCityPage } from "../../_lib/slovakia-city-page.js";

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
