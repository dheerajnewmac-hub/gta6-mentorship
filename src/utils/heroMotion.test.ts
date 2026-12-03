import assert from 'node:assert/strict';
import test from 'node:test';
import {
  HERO_ORBS,
  HERO_WORDMARK,
  buildWordmarkGlyphs,
} from './heroMotion.ts';

test('buildWordmarkGlyphs tracks visible letters and preserves space separator', () => {
  const result = buildWordmarkGlyphs(HERO_WORDMARK);
  assert.equal(result.visibleLetterCount, 12);
  const spaceGlyphs = result.glyphs.filter((g) => g.isSpace);
  assert.equal(spaceGlyphs.length, 1);
  assert.equal(result.glyphs[0].letterIndex, 0);
  assert.equal(result.glyphs[result.glyphs.length - 1].letterIndex, 11);
});

test('HERO_ORBS defines 4 niche pill badges and 2 icon-only orbs within safe bounds', () => {
  const pills = HERO_ORBS.filter((orb) => orb.variant === 'pill');
  const iconOnly = HERO_ORBS.filter((orb) => orb.variant === 'icon');
  assert.equal(pills.length, 4);
  assert.equal(iconOnly.length, 2);
  for (const orb of HERO_ORBS) {
    assert.ok(orb.leftPercent >= 5 && orb.leftPercent <= 95);
    assert.ok(orb.topPercent >= 0 && orb.topPercent <= 95);
    assert.ok(orb.label.trim().length > 0);
  }
});
