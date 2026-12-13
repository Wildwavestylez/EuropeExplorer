import page from "../../../_data/revuca-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";
const PHOTO = { src: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Rev%C3%BAca-Budova_1.slov.gymn%C3%A1zium%2C_Mur%C3%A1nska_ulica_%C4%8D.18.jpg", filePage: "https://commons.wikimedia.org/wiki/File:Rev%C3%BAca-Budova_1.slov.gymn%C3%A1zium,_Mur%C3%A1nska_ulica_%C4%8D.18.jpg", author: "zuzana medveová", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
export async function onRequestGet({ params }) { return renderSlovakiaCityPage({ params, page }); }
