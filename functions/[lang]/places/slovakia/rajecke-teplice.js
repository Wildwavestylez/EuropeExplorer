import page from "../../../_data/rajecke-teplice-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of the defining Spa Aphrodite building in Rajecké Teplice.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/0/0d/L%C3%A1ze%C5%88sk%C3%BD_d%C5%AFm_Aphrodite_Rajeck%C3%A9_Teplice.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:L%C3%A1ze%C5%88sk%C3%BD_d%C5%AFm_Aphrodite_Rajeck%C3%A9_Teplice.jpg",
  author: "Vlach Pavel",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 2736,
  height: 1824
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
