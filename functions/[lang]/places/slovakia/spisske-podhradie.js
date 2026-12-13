import page from "../../../_data/spisske-podhradie-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph showing Spiš Castle above part of Spišské Podhradie.
// Author: Honza Groh; Wikimedia Commons, CC BY-SA 3.0. Preserve this attribution when reusing the image.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Spi%C5%A1sk%C3%BD_hrad_a_Spi%C5%A1sk%C3%A9_Podhradie.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Spi%C5%A1sk%C3%BD_hrad_a_Spi%C5%A1sk%C3%A9_Podhradie.jpg",
  author: "Honza Groh",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page: { ...page, photo: { ...page.photo, ...PHOTO } } });
}
