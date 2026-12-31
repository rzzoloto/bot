import { formatDuration } from './format.js';

export function createHud(stream) {
  const badge = document.getElementById('liveBadge');
  const text = document.getElementById('liveText');
  const time = document.getElementById('liveTime');
  const button = document.getElementById('streamBtn');

  return {
    render() {
      badge.dataset.on = button.dataset.on = String(stream.live);
      text.textContent = stream.live ? 'В эфире' : 'Не в эфире';
      button.textContent = stream.live ? 'Завершить эфир' : 'Начать эфир';
      time.textContent = formatDuration(stream.airMs);
    },
  };
}
