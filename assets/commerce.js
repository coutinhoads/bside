/* Configuração pública: nunca inserir senhas, tokens, chaves privadas ou credenciais aqui. Os valores vazios mantêm o fluxo em prévia. O recebimento, validação, controle de abuso e backup pertencem ao servidor. */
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

/* Envio somente de página HTTPS para endpoint HTTPS explícito.
   O endpoint é público; não é uma credencial. A validação do navegador não substitui o servidor. */
function bsideSecureEndpoint(value) {
  if (location.protocol !== 'https:') throw new Error('Origem sem HTTPS');
  const endpoint = new URL(value);
  if (endpoint.protocol !== 'https:' || endpoint.username || endpoint.password || endpoint.hash || endpoint.search) {
    throw new Error('Endpoint inválido');
  }
  return endpoint.href;
}
