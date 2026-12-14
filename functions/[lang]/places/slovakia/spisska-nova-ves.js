import page from "../../../_data/spisska-nova-ves-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified photograph of Spišská Nová Ves Town Hall and the Church of the Assumption.
// Author: Pudelek; Wikimedia Commons, CC BY-SA 3.0.
export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
