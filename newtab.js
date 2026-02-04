const STORAGE = 'quotes';
const DAY = 'quote-of-day';
const FREQUENCY = 'quote-frequency';

const defaultQuotes = [
  "Будь собой — остальные роли уже заняты.",
  "The best time to plant a tree was 20 years ago.\nThe second best time is now.",
  "Рӯзи нав — умеди нав.\nБаҳори нав — зиндагии нав."
];

// ---------- storage ----------

const getQuotes = () =>
  JSON.parse(localStorage.getItem(STORAGE)) || defaultQuotes;

const saveQuotes = quotes =>
  localStorage.setItem(STORAGE, JSON.stringify(quotes));

const getFrequency = () =>
  localStorage.getItem(FREQUENCY) || 'day';

const saveFrequency = frequency =>
  localStorage.setItem(FREQUENCY, frequency);

// ---------- date helpers ----------

const getTimestamp = () => new Date().getTime();

const getHourKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${d.getHours()}`;
};

const getDayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

const getWeekKey = () => {
  const d = new Date();
  const weekNum = Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 1)) / (7 * 24 * 60 * 60 * 1000));
  return `${d.getFullYear()}-W${weekNum}`;
};

const getMonthKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}`;
};

// ---------- quote of day (or hour, week, etc) ----------

function quoteOfDay() {
  const frequency = getFrequency();

  // если каждый раз - просто возвращаем случайную
  if (frequency === 'every') {
    const quotes = getQuotes();
    return quotes[Math.floor(Math.random() * quotes.length)];
  }

  // определяем ключ времени в зависимости от частоты
  let timeKey;
  switch(frequency) {
    case 'hour':
      timeKey = getHourKey();
      break;
    case 'day':
      timeKey = getDayKey();
      break;
    case 'week':
      timeKey = getWeekKey();
      break;
    case 'month':
      timeKey = getMonthKey();
      break;
    default:
      timeKey = getDayKey();
  }

  const saved = JSON.parse(localStorage.getItem(DAY));

  // если сохранённая цитата соответствует текущему периоду - возвращаем её
  if (saved?.timeKey === timeKey) {
    return saved.text;
  }

  // иначе выбираем новую случайную цитату
  const quotes = getQuotes();
  const text = quotes[Math.floor(Math.random() * quotes.length)];

  localStorage.setItem(DAY, JSON.stringify({
    timeKey,
    text
  }));

  return text;
}

// ---------- render ----------

function renderQuote() {
  // используем textContent вместо innerHTML для сохранения переносов
  document.getElementById('quote').textContent = quoteOfDay();
}

function renderList() {
  const list = document.getElementById('list');
  list.innerHTML = '';

  const quotes = getQuotes();

  if (quotes.length === 0) {
    list.innerHTML = '<div class="empty-state">Нет цитат. Добавьте первую!</div>';
    return;
  }

  quotes.forEach((q, i) => {
    const div = document.createElement('div');
    div.className = 'item';

    const textSpan = document.createElement('span');
    textSpan.textContent = q;
    textSpan.style.display = 'block';
    textSpan.style.marginBottom = '8px';

    const btnContainer = document.createElement('div');

    const editBtn = document.createElement('button');
    editBtn.textContent = '✏️ Изменить';
    editBtn.onclick = () => edit(i);

    const delBtn = document.createElement('button');
    delBtn.textContent = '🗑 Удалить';
    delBtn.onclick = () => remove(i);

    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(delBtn);

    div.appendChild(textSpan);
    div.appendChild(btnContainer);
    list.appendChild(div);
  });
}

function renderFrequency() {
  const select = document.getElementById('frequency');
  select.value = getFrequency();
}

// ---------- actions ----------

document.getElementById('add').onclick = () => {
  const ta = document.getElementById('newQuote');
  if (!ta.value.trim()) return;

  const quotes = getQuotes();
  quotes.push(ta.value.trim());
  saveQuotes(quotes);

  ta.value = '';
  renderList();
  renderQuote(); // обновляем цитату если добавили первую
};

function remove(i) {
  if (!confirm('Удалить эту цитату?')) return;

  const quotes = getQuotes();
  quotes.splice(i, 1);
  saveQuotes(quotes);
  renderList();
  renderQuote(); // обновляем цитату на случай если удалили текущую
}

function edit(i) {
  const quotes = getQuotes();
  const text = prompt('Редактировать цитату:', quotes[i]);
  if (text !== null && text.trim()) {
    quotes[i] = text.trim();
    saveQuotes(quotes);
    renderList();
    renderQuote(); // обновляем цитату на случай если изменили текущую
  }
}

// ---------- frequency change ----------

document.getElementById('frequency').onchange = (e) => {
  saveFrequency(e.target.value);
  localStorage.removeItem(DAY);
  renderQuote();
};

// ---------- sidebar toggle ----------

document.getElementById('toggle').onclick = () => {
  document.getElementById('sidebar').classList.toggle('open');
};

// закрытие при клике вне sidebar
document.addEventListener('click', (e) => {
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('toggle');

  if (sidebar.classList.contains('open') &&
      !sidebar.contains(e.target) &&
      e.target !== toggle) {
    sidebar.classList.remove('open');
  }
});

// ---------- init ----------

renderQuote();
renderList();
renderFrequency();