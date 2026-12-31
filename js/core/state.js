import { CONFIG } from '../config.js';

export function createState() {
  return {
    version: CONFIG.saveVersion,
    activeStream: null,          // { startedAt, airMs }
    history: [],                 // [{ startedAt, durationMs }], новые в начале
    totals: { streams: 0, airMs: 0 },
  };
}

const isCount = (n) => Number.isFinite(n) && n >= 0;
const isRecord = (r) => !!r && isCount(r.startedAt) && isCount(r.durationMs);

export function isValidState(s) {
  return !!s
    && s.version === CONFIG.saveVersion
    && (s.activeStream === null
      || (!!s.activeStream && isCount(s.activeStream.startedAt) && isCount(s.activeStream.airMs)))
    && Array.isArray(s.history) && s.history.every(isRecord)
    && !!s.totals && isCount(s.totals.streams) && isCount(s.totals.airMs);
}
