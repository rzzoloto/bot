import { CONFIG } from '../config.js';

// Жизненный цикл трансляции. Время эфира копится только пока игра на экране.
export function createStream(state, bus, clock = () => Date.now()) {
  let lastTick = null;

  function tick() {
    if (!state.activeStream || lastTick === null) return;
    const now = clock();
    state.activeStream.airMs += Math.max(0, now - lastTick);
    lastTick = now;
  }

  function finish() {
    const { startedAt, airMs } = state.activeStream;
    state.history.unshift({ startedAt, durationMs: airMs });
    state.history.length = Math.min(state.history.length, CONFIG.historyLimit);
    state.totals.streams += 1;
    state.totals.airMs += airMs;
    state.activeStream = null;
    lastTick = null;
    bus.emit('stream:change');
  }

  return {
    get live() { return state.activeStream !== null; },
    get airMs() { return state.activeStream?.airMs ?? 0; },
    start() {
      if (state.activeStream) return;
      lastTick = clock();
      state.activeStream = { startedAt: lastTick, airMs: 0 };
      bus.emit('stream:change');
    },
    stop() {
      if (!state.activeStream) return;
      tick();
      finish();
    },
    tick,
    pause() { tick(); lastTick = null; },
    resume() { if (state.activeStream) lastTick = clock(); },
    // Эфир, оборванный закрытием игры, уходит в журнал с накопленным временем.
    recover() { if (state.activeStream) finish(); },
  };
}
