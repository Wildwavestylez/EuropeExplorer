// Text-only disclosure may be visible; partner scripts and Stay22 remain OFF until contracts,
// consent UI and destination-level review are approved. No partner URLs, scripts,
// widgets, cookies, analytics or outbound links are emitted while disabled.
export const AFFILIATE_FEATURES = Object.freeze({
  disclosure: true,
  partnerScripts: false,
  stay22HotelCta: false
});
const COPY = {
 cs:{disclosure:'Europe Explorer může v budoucnu získávat provizi z partnerských odkazů.',hotel:'Ubytování v okolí {destination}',consent:'Povolit partnerské služby'},
 de:{disclosure:'Europe Explorer kann künftig Provisionen über Partnerlinks erhalten.',hotel:'Unterkünfte in der Nähe von {destination}',consent:'Partnerdienste erlauben'},
 en:{disclosure:'Europe Explorer may earn a commission from affiliate links in the future.',hotel:'Places to stay near {destination}',consent:'Allow partner services'},
 es:{disclosure:'Europe Explorer podría recibir comisiones de enlaces de afiliados en el futuro.',hotel:'Alojamiento cerca de {destination}',consent:'Permitir servicios asociados'},
 fr:{disclosure:'Europe Explorer pourra à l’avenir percevoir une commission via des liens partenaires.',hotel:'Hébergements près de {destination}',consent:'Autoriser les services partenaires'},
 it:{disclosure:'Europe Explorer potrebbe in futuro ricevere commissioni tramite link affiliati.',hotel:'Alloggi vicino a {destination}',consent:'Consenti servizi partner'},
 nl:{disclosure:'Europe Explorer kan in de toekomst commissie ontvangen via partnerlinks.',hotel:'Accommodaties bij {destination}',consent:'Partnerdiensten toestaan'}
};
export function affiliateDisclosureHtml(lang){
  if(!AFFILIATE_FEATURES.disclosure)return '';
  const copy=COPY[lang];return copy?'<p class="affiliate-disclosure">'+escapeHtml(copy.disclosure)+'</p>':'';
}
export function stay22HotelCtaHtml(lang,destination){
  if(!AFFILIATE_FEATURES.stay22HotelCta)return '';
  const copy=COPY[lang];if(!copy||!destination)return '';
  // Context copy only: intentionally no Stay22 URL, embed, tracking or partner call.
  return '<section class="stay22-hotel-cta" data-destination="'+escapeHtml(destination.name||'')+'"><h2>'+escapeHtml(copy.hotel.replace('{destination}',destination.localized_names?.[lang]||destination.name))+'</h2></section>';
}
export function partnerScriptsAllowed(consent){
  return AFFILIATE_FEATURES.partnerScripts===true && consent===true;
}
export function partnerConsentHtml(lang){
  // Consent UI stays dormant until a real partner integration is approved.
  if(!AFFILIATE_FEATURES.partnerScripts)return '';
  const copy=COPY[lang];return copy?'<div class="partner-consent">'+escapeHtml(copy.consent)+'</div>':'';
}
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
