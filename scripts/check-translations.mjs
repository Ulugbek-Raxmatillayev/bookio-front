import {readFile} from 'node:fs/promises';

const locales = ['uz', 'en', 'ru'];
const entries = await Promise.all(locales.map(async (locale) => [locale, JSON.parse(await readFile(new URL(`../messages/${locale}.json`, import.meta.url)))]));

function keys(value, prefix = '') {
  return Object.entries(value).flatMap(([key, child]) => child && typeof child === 'object' && !Array.isArray(child)
    ? keys(child, `${prefix}${key}.`)
    : [`${prefix}${key}`]);
}

const [baseLocale, baseMessages] = entries[0];
const expected = new Set(keys(baseMessages));
let valid = true;
for (const [locale, messages] of entries.slice(1)) {
  const actual = new Set(keys(messages));
  const missing = [...expected].filter((key) => !actual.has(key));
  const extra = [...actual].filter((key) => !expected.has(key));
  if (missing.length || extra.length) {
    valid = false;
    console.error(`${locale}: missing [${missing.join(', ')}], extra [${extra.join(', ')}]`);
  }
}
if (!valid) process.exit(1);
console.log(`Translation keys are synchronized with ${baseLocale}.`);
