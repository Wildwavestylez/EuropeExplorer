// Force incremental static HTML refresh after the verified Wikimedia photo-index update d1a8a7e4.
// Final static SEO cache refresh retry 2 for verified photo batch 588f0ca8.
import page from "../../_data/liptovsky-mikulas-page.json" with { type: "json" };
import { renderSlovakiaCityPage } from "../../_lib/slovakia-city-page.js";

// Reusable hero photograph metadata for the generated destination photo index.

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
