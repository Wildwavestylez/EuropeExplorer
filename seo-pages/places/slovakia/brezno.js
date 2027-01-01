// Force incremental static HTML refresh after the verified Wikimedia photo-index update d1a8a7e4.
import page from "../../_data/brezno-page.json" with { type: "json" };
import { renderSlovakiaCityPage } from "../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/0/03/Brezno%2C_%C5%A0tef%C3%A1nikovo_n%C3%A1mest%C3%AD_%28duben_2026%29.jpg",
  filePage: "https://commons.wikimedia.org/wiki/File:Brezno,_Štefánikovo_náměstí_(duben_2026).jpg",
  author: "Vojtasekd",
  license: "CC0 1.0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
