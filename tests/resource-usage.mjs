import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source = fs.readFileSync(new URL('../uaa-full-book-titles.user.js', import.meta.url), 'utf8');
const start = source.indexOf('const WORD_COUNT_KEY =');
const end = source.indexOf('const parseDetailWordCount =', start);
const listeners = {};
let pending, writes = [];
const context = vm.createContext({
  GM_getValue: () => Object.fromEntries(Array.from({length: 2100}, (_, i) => [String(i), '1万字'])),
  GM_setValue: (key, value) => writes.push({...value}),
  setTimeout: (fn) => {pending = fn; return 1;}, clearTimeout: () => {},
  document: {hidden: true, addEventListener: (name, fn) => {listeners[name] = fn;}},
  window: {addEventListener: (name, fn) => {listeners[name] = fn;}},
});
vm.runInContext(source.slice(start, end) + '; globalThis.save = saveWordCounts;', context);
for (let i = 0; i < 100; i++) context.save();
assert.equal(writes.length, 0, 'updates should not write immediately');
pending();
assert.equal(writes.length, 1, 'a batch should produce one write');
assert.equal(Object.keys(writes[0]).length, 2000, 'cache should be bounded');
listeners.pagehide();
assert.equal(writes.length, 1, 'clean exit should not rewrite cache');
context.save();
listeners.visibilitychange();
assert.equal(writes.length, 2, 'backgrounding should flush dirty cache');
console.log('resource write batching and cache bounds passed');
