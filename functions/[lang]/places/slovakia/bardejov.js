import page from "../../../_data/bardejov-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified Wikimedia Commons photograph of Radničné námestie, Bardejov.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Radni%C4%8Dn%C3%A9_n%C3%A1mestie_Bardejov_%282009%29.JPG/1280px-Radni%C4%8Dn%C3%A9_n%C3%A1mestie_Bardejov_%282009%29.JPG",
  filePage: "https://commons.wikimedia.org/wiki/File:Radničné_námestie_Bardejov_(2009).JPG",
  author: "J.Dncsn",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
