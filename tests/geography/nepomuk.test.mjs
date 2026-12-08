import test from 'node:test'
import assert from 'node:assert/strict'
import destinationPhotos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/nepomuk.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const imageUrl = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Nepomuk%2C_Szent_Jakab-templom_2023_05.jpg/800px-Nepomuk%2C_Szent_Jakab-templom_2023_05.jpg'
const filePage = 'https://commons.wikimedia.org/wiki/File:Nepomuk,_Szent_Jakab-templom_2023_05.jpg'

test('Nepomuk renders its licensed local church photograph and attribution in all locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes(imageUrl), locale + ': hero image URL')
    assert.ok(html.includes(filePage), locale + ': Commons file page')
    assert.ok(html.includes('Pasztilla aka Attila Terbócs'), locale + ': author')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.match(html, /class="hero-photo"[^>]+width="800" height="1200" alt="[^"]+"/, locale + ': accessible hero image')
    assert.ok(html.includes('property="og:image"'), locale + ': Open Graph image')
    assert.ok(html.includes('twitter:image'), locale + ': Twitter image')
    assert.ok(html.includes('"latitude":49.48639,"longitude":13.58222'), locale + ': structured coordinates')
  }
})

test('Nepomuk photo is included in the generated global destination photo index', () => {
  assert.deepEqual(destinationPhotos.photos['cz-nepomuk'], {
    src: imageUrl,
    filePage,
    author: 'Pasztilla aka Attila Terbócs',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  })
})
