const PHOTO={src:"https://upload.wikimedia.org/wikipedia/commons/d/d2/Ivy-Covered_Outer_Walls_of_Bojnice_%28Bajm%C3%B3c%29_Castle%2C_Slovakia.jpg",filePage:"https://commons.wikimedia.org/wiki/File:Ivy-Covered_Outer_Walls_of_Bojnice_(Bajmóc)_Castle,_Slovakia.jpg",author:"Noemi Alzayadi",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0"};
import page from "../../_data/bojnice-page.json" with { type: "json" };
import { renderSlovakiaCityPage } from "../../_lib/slovakia-city-page.js";

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
