import page from "../../../_data/zemplinska-sirava-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Zempl%C3%ADnska_%C5%A0%C3%ADrava_-_hr%C3%A1dza%2C_poh%C4%BEad_na_Vihorlat._-_panoramio.jpg/960px-Zempl%C3%ADnska_%C5%A0%C3%ADrava_-_hr%C3%A1dza%2C_poh%C4%BEad_na_Vihorlat._-_panoramio.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Zempl%C3%ADnska_%C5%A0%C3%ADrava_-_hr%C3%A1dza,_poh%C4%BEad_na_Vihorlat._-_panoramio.jpg",
  author: "jaronizner",
  license: "CC BY 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  width: 960,
  height: 720
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
