const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])

export const DESTINATION_FRAME_STYLES = String.raw`
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}
*{box-sizing:border-box}
html,body{margin:0;min-width:320px;background:#101c2b;color:#e9edf0}
.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}
.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}
.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}
.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}
.primary-nav{display:flex;align-items:center;gap:8px}
.primary-nav a{padding:8px 11px;color:#c4d0d7;text-decoration:none;font:600 12px Manrope,sans-serif;border:1px solid #34495b;border-radius:4px}
.primary-nav a:hover,.primary-nav a:focus-visible{color:#f2a65a;border-color:#f2a65a}
.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}
.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}
.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}
.foot a{color:#c4d0d7;text-decoration:none}
.foot a:hover{color:#f2a65a}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.foot{align-items:flex-start;flex-direction:column}}
`

export function renderDestinationFrame({ lang, languageLinks, countryHref, countryLabel, footerHref, footerLabel }) {
  const header = '<header class="topbar"><a class="brand" href="/"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="primary-nav" aria-label="Primary navigation"><a href="' + esc(countryHref) + '">' + esc(countryLabel) + '</a></nav><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>'
  const footer = '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="' + esc(footerHref) + '">' + esc(footerLabel) + ' ↗</a></footer>'
  return { header, footer }
}
