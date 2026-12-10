const messages = [
  'Show up. Get stronger.',
  'Progress loves consistency.',
  'Your next rep is waiting.',
  'Stronger every session.',
  'You vs you. Keep moving.',
];

function tickerItems() {
  return messages.map((message) => `<span class="ticker-item">${message}<i aria-hidden="true">✦</i></span>`).join('');
}

export function motivationTickerMarkup() {
  const items = tickerItems();
  return `<div class="motivation-ticker" role="region" aria-label="Motivational messages" tabindex="0"><div class="ticker-track"><div class="ticker-group">${items}</div><div class="ticker-group" aria-hidden="true">${items}</div></div></div>`;
}
