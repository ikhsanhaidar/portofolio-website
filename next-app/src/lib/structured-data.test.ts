import test from 'node:test';
import assert from 'node:assert/strict';
import { buildStructuredData } from './structured-data.ts';

test('tanpa SITE_URL hanya ada node Person tanpa url', () => {
  const data = buildStructuredData(undefined);
  assert.equal(data['@context'], 'https://schema.org');
  assert.equal(data['@graph'].length, 1);
  assert.equal(data['@graph'][0]['@type'], 'Person');
  assert.equal('url' in data['@graph'][0], false);
  assert.equal('@id' in data['@graph'][0], false);
});

test('dengan SITE_URL ada Person beralamat dan WebSite', () => {
  const data = buildStructuredData('https://portfolio-check.pages.dev');
  assert.equal(data['@graph'].length, 2);
  const [person, website] = data['@graph'];
  assert.equal(person['@id'], 'https://portfolio-check.pages.dev/#person');
  assert.equal(person.url, 'https://portfolio-check.pages.dev/');
  assert.equal(person.image, 'https://portfolio-check.pages.dev/images/portrait.webp');
  assert.equal(website['@type'], 'WebSite');
  assert.equal(website.inLanguage, 'en');
});
