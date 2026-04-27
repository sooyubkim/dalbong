const history = [];

function getBallColor(num) {
  if (num <= 10) return 'yellow';
  if (num <= 20) return 'blue';
  if (num <= 30) return 'red';
  if (num <= 40) return 'gray';
  return 'green';
}

function pickNumbers() {
  const pool = Array.from({ length: 45 }, (_, i) => i + 1);
  const picked = [];
  while (picked.length < 6) {
    const idx = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked.sort((a, b) => a - b);
}

function renderBalls(numbers, container) {
  container.innerHTML = '';
  numbers.forEach(num => {
    const ball = document.createElement('div');
    ball.className = `ball ${getBallColor(num)}`;
    ball.textContent = num;
    container.appendChild(ball);
  });
}

function generate() {
  const numbers = pickNumbers();
  const ballsEl = document.getElementById('balls');

  ballsEl.classList.add('animate');
  setTimeout(() => ballsEl.classList.remove('animate'), 400);

  renderBalls(numbers, ballsEl);
  addHistory(numbers);
}

function addHistory(numbers) {
  history.unshift(numbers);
  if (history.length > 5) history.pop();

  const historyEl = document.getElementById('history');
  if (history.length === 0) { historyEl.innerHTML = ''; return; }

  historyEl.innerHTML = '<h2>최근 생성 내역</h2>' +
    history.map((nums, i) => {
      const balls = nums.map(n =>
        `<div class="ball small ${getBallColor(n)}">${n}</div>`
      ).join('');
      return `<div class="history-row"><span class="history-index">${i + 1}회</span><div class="history-balls">${balls}</div></div>`;
    }).join('');
}
