import page from "../../../_data/krasno-nad-kysucou-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

// Verified panoramic town photograph; source and CC BY-SA 4.0 attribution are retained in page data.
export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
