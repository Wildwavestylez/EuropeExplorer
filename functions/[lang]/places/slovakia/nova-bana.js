// Nová Baňa uses the shared seven-language Slovakia city renderer.
import page from "../../../_data/nova-bana-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
