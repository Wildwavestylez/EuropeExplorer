import page from "../../../_data/herliansky-gejzir-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// The shared photo-index generator reads this verified PHOTO record; keep it aligned with page.photo.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Erupcia_Gejz%C3%ADr_Her%C4%BEany_18_Slovakia33.jpg/960px-Erupcia_Gejz%C3%ADr_Her%C4%BEany_18_Slovakia33.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Erupcia_Gejz%C3%ADr_Her%C4%BEany_18_Slovakia33.jpg",
  author: "Ing.Mgr.Jozef Kotulič",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  width: 960,
  height: 720
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
