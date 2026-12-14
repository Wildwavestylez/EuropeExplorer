import page from "../../../_data/morske-oko-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Morské oko is an independent natural destination, not a child page of a city hub.
// Its SSR output is gated by the shared seven-locale destination-page contract.
// The shared photo-index generator reads this verified PHOTO record; keep it aligned with page.photo.
const PHOTO = {
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Morsk%C3%A9_Oko_Lake.jpg/960px-Morsk%C3%A9_Oko_Lake.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Morsk%C3%A9_Oko_Lake.jpg",
  author: "Packa",
  license: "CC BY-SA 2.5",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/",
  width: 960,
  height: 720
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
