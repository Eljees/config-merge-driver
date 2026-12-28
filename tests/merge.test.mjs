import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { mergeConfig } from '../dist/index.mjs';

const require = createRequire(import.meta.url);

test('resolves non-conflicting JSON, i18n, YAML, and lockfile 3-way merges cleanly', () => {
  const base = JSON.stringify({ a: 1, b: 2 });
  const ours = JSON.stringify({ a: 1, b: 2, c: 3 });
  const theirs = JSON.stringify({ a: 10, b: 2, d: 4 });
  const res = mergeConfig('config.json', base, ours, theirs);
  assert.equal(res.resolved, true);
  assert.deepEqual(JSON.parse(res.content), { a: 10, b: 2, c: 3, d: 4 });

  const i18n = mergeConfig('locales/en.json', '{"b":"B"}', '{"b":"B","z":"Z"}', '{"a":"A","b":"B"}');
  assert.equal(i18n.resolved, true);
  assert.deepEqual(Object.keys(JSON.parse(i18n.content)), ['a', 'b', 'z']);

  const yaml = mergeConfig('app.yaml', 'host: localhost\nport: 3000', 'host: prod\nport: 3000', 'host: localhost\nport: 8080');
  assert.equal(yaml.resolved, true);
  assert.match(yaml.content, /host: prod/);
  assert.match(yaml.content, /port: 8080/);

  const lock = mergeConfig('package-lock.json', '{"packages":{"b":{}}}', '{"packages":{"b":{},"z":{}}}', '{"packages":{"a":{},"b":{}}}');
  assert.equal(lock.resolved, true);
  assert.deepEqual(Object.keys(JSON.parse(lock.content).packages), ['a', 'b', 'z']);
});

test('reports real conflicting key edits and supports CJS', () => {
  const cjs = require('../dist/index.cjs');
  const res = cjs.mergeConfig('data.json', '{"x":1}', '{"x":2}', '{"x":3}');
  assert.equal(res.resolved, false);
  assert.deepEqual(res.conflicts, ['x']);
});
