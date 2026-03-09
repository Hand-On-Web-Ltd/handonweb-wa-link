'use strict';

/**
 * Clean a phone number — strip spaces, dashes, brackets, and leading zeros/plus signs.
 * @param {string} phone - Raw phone number
 * @param {string} [countryCode] - Country code to prepend (e.g. "44" for UK)
 * @returns {string} Cleaned phone number with only digits
 */
function cleanPhone(phone, countryCode) {
  let cleaned = String(phone).replace(/[\s\-\(\)\+]/g, '');

  if (countryCode) {
    const code = String(countryCode).replace(/\D/g, '');
    // Strip leading zero if we're adding a country code
    if (cleaned.startsWith('0')) {
      cleaned = cleaned.slice(1);
    }
    // Don't double-add the country code
    if (!cleaned.startsWith(code)) {
      cleaned = code + cleaned;
    }
  }

  return cleaned;
}

/**
 * Generate a WhatsApp click-to-chat URL.
 *
 * @param {string} phone - Phone number (any format — spaces, dashes, brackets are fine)
 * @param {string} [message] - Pre-filled message text
 * @param {object} [options] - Extra options
 * @param {string} [options.countryCode] - Country code to prepend (e.g. "44")
 * @param {boolean} [options.useApi=false] - Use api.whatsapp.com instead of wa.me
 * @returns {string} The WhatsApp chat URL
 *
 * @example
 * waLink('07471487274', 'Hello!', { countryCode: '44' })
 * // => 'https://wa.me/447471487274?text=Hello!'
 */
function waLink(phone, message, options = {}) {
  if (!phone) {
    throw new Error('Phone number is required');
  }

  const cleaned = cleanPhone(phone, options.countryCode);
  const domain = options.useApi ? 'api.whatsapp.com/send' : 'wa.me';
  const base = options.useApi
    ? `https://${domain}?phone=${cleaned}`
    : `https://${domain}/${cleaned}`;

  if (message) {
    const encoded = encodeURIComponent(message);
    const separator = options.useApi ? '&' : '?';
    return `${base}${separator}text=${encoded}`;
  }

  return base;
}

/**
 * Generate an HTML string for a WhatsApp chat button.
 *
 * @param {string} phone - Phone number
 * @param {string} [message] - Pre-filled message
 * @param {object} [style] - Button styling
 * @param {string} [style.text='Chat on WhatsApp'] - Button label
 * @param {string} [style.color='#25D366'] - Background colour
 * @param {string} [style.textColor='#ffffff'] - Text colour
 * @param {string} [style.borderRadius='8px'] - Border radius
 * @param {string} [style.fontSize='16px'] - Font size
 * @param {string} [style.padding='12px 24px'] - Padding
 * @param {string} [style.countryCode] - Country code
 * @param {boolean} [style.useApi=false] - Use api.whatsapp.com
 * @returns {string} HTML anchor tag styled as a button
 *
 * @example
 * waButton('447471487274', 'Hi there')
 * // => '<a href="https://wa.me/447471487274?text=Hi%20there" target="_blank" ...'
 */
function waButton(phone, message, style = {}) {
  const url = waLink(phone, message, {
    countryCode: style.countryCode,
    useApi: style.useApi,
  });

  const btnText = style.text || 'Chat on WhatsApp';
  const bg = style.color || '#25D366';
  const fg = style.textColor || '#ffffff';
  const radius = style.borderRadius || '8px';
  const size = style.fontSize || '16px';
  const pad = style.padding || '12px 24px';

  return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:${bg};color:${fg};padding:${pad};border-radius:${radius};font-size:${size};text-decoration:none;font-family:sans-serif;">${btnText}</a>`;
}

module.exports = { waLink, waButton };
