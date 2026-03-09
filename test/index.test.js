'use strict';

const assert = require('assert');
const { waLink, waButton } = require('../index');

// Basic link generation
assert.strictEqual(
  waLink('447471487274'),
  'https://wa.me/447471487274'
);

// Link with message
assert.strictEqual(
  waLink('447471487274', 'Hello there'),
  'https://wa.me/447471487274?text=Hello%20there'
);

// Country code option
assert.strictEqual(
  waLink('07471487274', 'Hi', { countryCode: '44' }),
  'https://wa.me/447471487274?text=Hi'
);

// useApi option
assert.strictEqual(
  waLink('447471487274', 'Test', { useApi: true }),
  'https://api.whatsapp.com/send?phone=447471487274&text=Test'
);

// Strips formatting from phone
assert.strictEqual(
  waLink('+44 (747) 148-7274'),
  'https://wa.me/447471487274'
);

// Throws on missing phone
assert.throws(() => waLink(), /Phone number is required/);
assert.throws(() => waLink(''), /Phone number is required/);

// waButton returns HTML
const html = waButton('447471487274', 'Hi');
assert.ok(html.includes('href="https://wa.me/447471487274?text=Hi"'));
assert.ok(html.includes('Chat on WhatsApp'));
assert.ok(html.includes('target="_blank"'));
assert.ok(html.includes('#25D366'));

// waButton custom text
const custom = waButton('447471487274', null, { text: 'Message Us', color: '#128C7E' });
assert.ok(custom.includes('Message Us'));
assert.ok(custom.includes('#128C7E'));

// No message — no text param in URL
assert.strictEqual(
  waLink('447471487274'),
  'https://wa.me/447471487274'
);

// useApi without message
const apiNoMsg = waLink('447471487274', null, { useApi: true });
assert.strictEqual(apiNoMsg, 'https://api.whatsapp.com/send?phone=447471487274');

console.log('✅ All handonweb-wa-link tests passed');
