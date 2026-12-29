const test = require('node:test');
const assert = require('node:assert');
const YTF = require('../settings.js');

test('missing settings fall back to defaults', () => {
  const s = YTF.withDefaults({ hide: { comments: false } });
  assert.equal(s.hide.comments, false);
  assert.equal(s.hide.autoplay, true);
});

test('focus is on unless it was switched off', () => {
  assert.equal(YTF.withDefaults({}).enabled, true);
  assert.equal(YTF.withDefaults({ enabled: false }).enabled, false);
});

test('unknown keys and junk in storage are ignored', () => {
  const s = YTF.withDefaults({ hide: { 'bad name"': false, explore: 'no' } });
  assert.deepEqual(Object.keys(s.hide), Object.keys(YTF.DEFAULTS.hide));
  assert.equal(s.hide.explore, true);
  assert.equal(YTF.withDefaults({ hide: null }).hide.comments, true);
});

test('only Shorts paths are redirected', () => {
  for (const path of ['/shorts', '/shorts/', '/shorts/abc123']) assert.ok(YTF.isShortsPath(path), path);
  for (const path of ['/', '/watch', '/shortstories', '/@name/shorts']) assert.ok(!YTF.isShortsPath(path), path);
});
