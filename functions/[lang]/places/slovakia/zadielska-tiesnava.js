import page from "../../../_data/zadielska-tiesnava-page.json" assert { type: "json" };
import { renderSlovakiaCityPage } from "../../../_lib/slovakia-city-page.js";

const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Z%C3%A1dielsk%C3%A1_ties%C5%88ava_%2808%29.jpg/960px-Z%C3%A1dielsk%C3%A1_ties%C5%88ava_%2808%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%A1dielsk%C3%A1_ties%C5%88ava_%2808%29.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 720
};

export async function onRequestGet({ params }) {
  return renderSlovakiaCityPage({ params, page });
}
