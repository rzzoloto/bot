import test from 'node:test';
import assert from 'node:assert/strict';
import { createBus } from '../js/core/events.js';
import { createStorage } from '../js/core/storage.js';
import { createStream } from '../js/game/stream.js';
import { createState } from '../js/core/state.js';
import { CONFIG } from '../js/config.js';

const memory = () => {
  const map = new Map();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: (k) => map.delete(k) };
};

test('эфир считает только время на экране', () => {
  let now = 1000;
  const state = createState();
  const stream = createStream(state, createBus(), () => now);
  stream.start(); now += 3000; stream.pause();
  now += 60000; stream.resume(); now += 2000; stream.stop();
  assert.deepEqual(state.totals, { streams: 1, airMs: 5000 });
  stream.stop();
  assert.equal(state.history.length, 1);
});

test('оборванный эфир восстанавливается в журнал', () => {
  const state = { ...createState(), activeStream: { startedAt: 1, airMs: 700 } };
  createStream(state, createBus()).recover();
  assert.equal(state.activeStream, null);
  assert.equal(state.history[0].durationMs, 700);
});

test('повреждённое сохранение берётся из резервной копии', () => {
  const backend = memory();
  const storage = createStorage(() => backend);
  const state = createState();
  state.totals.streams = 3;
  storage.save(state); storage.save(state);
  backend.setItem(CONFIG.saveKey, '{broken');
  assert.equal(storage.load().totals.streams, 3);
});

test('недоступное хранилище не ломает игру', () => {
  const storage = createStorage(() => { throw new Error('denied'); });
  assert.equal(storage.save(createState()), false);
  assert.equal(storage.load().totals.streams, 0);
});
