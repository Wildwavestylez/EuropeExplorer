import page from "../../../_data/medzilaborce-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Public-domain photograph of Andy Warhol's statue-fountain outside the museum.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/9/97/Medzilaborce_Andy.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Medzilaborce_Andy.jpg",
  author: "PM",
  license: "Public domain (PD-self)",
  licenseUrl: "https://commons.wikimedia.org/wiki/Template:PD-self"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
