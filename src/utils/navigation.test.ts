import assert from 'node:assert/strict';
import test from 'node:test';
import {
  HOME_ROUTE,
  RESULTS_ROUTE,
  getPageMetadata,
  getPathForPage,
  resolveInitialSectionHash,
  resolvePageFromPathname,
} from './navigation.ts';

test('resolvePageFromPathname maps home, results, trailing slashes, and proof aliases', () => {
  assert.equal(resolvePageFromPathname('/'), 'home');
  assert.equal(resolvePageFromPathname(''), 'home');
  assert.equal(resolvePageFromPathname('/reviews'), 'home');
  assert.equal(resolvePageFromPathname('/unknown-path'), 'home');
  assert.equal(resolvePageFromPathname(RESULTS_ROUTE), 'results');
  assert.equal(resolvePageFromPathname('/results/'), 'results');
  assert.equal(resolvePageFromPathname(' /RESULTS/ '), 'results');
  assert.equal(resolvePageFromPathname('/proofs'), 'results');
  assert.equal(resolvePageFromPathname('/payment-proofs'), 'results');
});

test('resolveInitialSectionHash preserves hash and maps legacy /reviews to #reviews', () => {
  assert.equal(resolveInitialSectionHash('/', ''), null);
  assert.equal(resolveInitialSectionHash('/', '#pricing'), '#pricing');
  assert.equal(resolveInitialSectionHash('/reviews', ''), '#reviews');
  assert.equal(resolveInitialSectionHash('/student-reviews/', ''), '#reviews');
  assert.equal(resolveInitialSectionHash('/reviews', '#faq'), '#faq');
});

test('getPathForPage formats home, hash sections, and results paths safely', () => {
  assert.equal(getPathForPage('home'), HOME_ROUTE);
  assert.equal(getPathForPage('home', '#reviews'), '/#reviews');
  assert.equal(getPathForPage('home', 'pricing'), '/#pricing');
  assert.equal(getPathForPage('home', '###'), HOME_ROUTE);
  assert.equal(getPathForPage('home', '  '), HOME_ROUTE);
  assert.equal(getPathForPage('results'), RESULTS_ROUTE);
  assert.equal(getPathForPage('results', '#ignored'), RESULTS_ROUTE);
});

test('getPageMetadata returns distinct RewardHub Pro page titles', () => {
  const homeMeta = getPageMetadata('home');
  const resultsMeta = getPageMetadata('results');
  assert.match(homeMeta.title, /RewardHub Pro/);
  assert.match(resultsMeta.title, /Payment Proofs & Results/);
  assert.notEqual(homeMeta.title, resultsMeta.title);
});
