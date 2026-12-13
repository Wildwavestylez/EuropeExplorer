import page from "../../../_data/humenne-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified Wikimedia Commons photograph of the Humenné Renaissance-Baroque manor.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Humenn%C3%A9_manor_house_ka%C5%A1tie%C4%BE_kast%C3%A9ly_%28April_2025%29_western_side%2C_northwestern_and_southwestern_corner_towers%2C_southern_side.jpg/1280px-Humenn%C3%A9_manor_house_ka%C5%A1tie%C4%BE_kast%C3%A9ly_%28April_2025%29_western_side%2C_northwestern_and_southwestern_corner_towers%2C_southern_side.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Humenn%C3%A9_manor_house_ka%C5%A1tie%C4%BE_kast%C3%A9ly_(April_2025)_western_side,_northwestern_and_southwestern_corner_towers,_southern_side.jpg",
  author: "ZemplinTemplar",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
