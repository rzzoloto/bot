import { CONFIG } from './config.js';
import { createBus } from './core/events.js';
import { createState } from './core/state.js';
import { createStorage } from './core/storage.js';
import { createStream } from './game/stream.js';
import { createScene } from './game/scene.js';
import { createHud } from './ui/hud.js';
import { createJournal } from './ui/journal.js';

const bus = createBus();
const storage = createStorage();
const state = storage.load();
const stream = createStream(state, bus);
const hud = createHud(stream);
const save = () => storage.save(state);

const journal = createJournal({
  getState: () => state,
  storage,
  onReset() {
    storage.clear();
    Object.assign(state, createState());
    save();
    hud.render();
  },
});

bus.on('stream:change', () => {
  save();
  hud.render();
  journal.render();
});

stream.recover();
hud.render();

createScene(document.getElementById('scene'), {
  isLive: () => stream.live,
  onFirstTouch: () => { document.getElementById('hint').style.opacity = '0'; },
});

document.getElementById('streamBtn').addEventListener('click', () => {
  if (stream.live) stream.stop();
  else stream.start();
});

let sinceSave = 0;
setInterval(() => {
  if (!stream.live || document.hidden) return;
  stream.tick();
  hud.render();
  sinceSave += 500;
  if (sinceSave >= CONFIG.autosaveMs) {
    sinceSave = 0;
    save();
  }
}, 500);

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stream.pause();
    save();
  } else {
    stream.resume();
  }
});
addEventListener('pagehide', () => { stream.pause(); save(); });
addEventListener('pageshow', () => stream.resume());
