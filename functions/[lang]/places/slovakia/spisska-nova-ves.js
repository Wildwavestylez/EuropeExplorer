import page from "../../../_data/spisska-nova-ves-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// The photo index generator reads this verified reusable image metadata.
// Author: Pudelek; Wikimedia Commons, CC BY-SA 3.0.
const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/4/47/Spi%C5%A1sk%C3%A1_Nov%C3%A1_Ves_-_centrum.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Spišská_Nová_Ves_-_centrum.jpg",
  author: "Pudelek",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
};

// Verified photograph of Spišská Nová Ves Town Hall and the Church of the Assumption.
// Author: Pudelek; Wikimedia Commons, CC BY-SA 3.0.
export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
