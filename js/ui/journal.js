import { formatDuration } from './format.js';

export function createJournal({ getState, onReset, storage }) {
  const $ = (id) => document.getElementById(id);
  const sheet = $('sheet');
  const reset = $('resetBtn');
  let armed = false;

  function disarm() {
    armed = false;
    reset.textContent = 'Сбросить прогресс';
  }

  function render() {
    const { totals, history } = getState();
    $('totals').textContent = `Эфиров: ${totals.streams} · всего в эфире: ${formatDuration(totals.airMs)}`;
    $('history').replaceChildren(...(history.length ? history : [null]).map((record) => {
      const item = document.createElement('li');
      if (!record) {
        item.textContent = 'Пока нет завершённых эфиров';
        return item;
      }
      const date = document.createElement('span');
      date.textContent = new Date(record.startedAt).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' });
      const duration = document.createElement('span');
      duration.textContent = formatDuration(record.durationMs);
      item.append(date, duration);
      return item;
    }));
    $('saveWarn').hidden = storage.available;
  }

  function close() {
    sheet.hidden = true;
    disarm();
  }

  $('journalBtn').addEventListener('click', () => { render(); sheet.hidden = false; });
  $('closeBtn').addEventListener('click', close);
  sheet.addEventListener('click', (event) => { if (event.target === sheet) close(); });
  reset.addEventListener('click', () => {
    if (!armed) {
      armed = true;
      reset.textContent = 'Нажмите ещё раз: всё удалится';
      return;
    }
    disarm();
    onReset();
    render();
  });

  return { render: () => { if (!sheet.hidden) render(); } };
}
