/* Os valores vazios mantêm os fluxos em prévia. O webhook deve acionar o backup no servidor. */
const bsideCommerce = Object.freeze({
  checkoutUrl: '',
  contactUrl: '',
  leadEndpoint: '',
  ga4MeasurementId: '',
  metaPixelId: '',
});

function bsideAttribution() {
  const query = new URLSearchParams(location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  return Object.fromEntries(keys.filter((key) => query.has(key)).map((key) => [key, query.get(key).slice(0, 150)]));
}

/* Conecte este evento a um gerenciador de consentimento antes de ativar GA4 ou Pixel.
   Apenas dados operacionais são incluídos. Nunca encaminhe campos do formulário. */
function bsideConversion(event) {
  document.dispatchEvent(new CustomEvent('bside:conversion', {detail: {event}}));
}
