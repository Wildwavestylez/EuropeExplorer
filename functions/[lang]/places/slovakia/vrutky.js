import page from "../../../_data/vrutky-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of the main building of Vrútky railway station.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Vr%C3%BAtky_railway_station01.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Vr%C3%BAtky_railway_station01.jpg",
  author: "Kamil Korecz",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 2751,
  height: 1734
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
