const defaultFoods = [
  { menu: 'ข้าวกะเพราไก่', portion: 'Normal', calories: 600 },
  { menu: 'ข้าวกะเพราไก่ไข่ดาว', portion: 'Normal', calories: 750 },
  { menu: 'ข้าวกะเพราหมู', portion: 'Normal', calories: 650 },
  { menu: 'ข้าวกะเพราหมูไข่ดาว', portion: 'Normal', calories: 800 },
  { menu: 'ข้าวกะเพราเนื้อ', portion: 'Normal', calories: 700 },
  { menu: 'ข้าวผัดหมู', portion: 'Normal', calories: 650 },
  { menu: 'ข้าวผัดไก่', portion: 'Normal', calories: 620 },
  { menu: 'ข้าวผัดกุ้ง', portion: 'Normal', calories: 600 },
  { menu: 'ข้าวไข่เจียว', portion: 'Normal', calories: 550 },
  { menu: 'ข้าวหมูทอดกระเทียม', portion: 'Normal', calories: 720 },
  { menu: 'ข้าวไก่ทอดกระเทียม', portion: 'Normal', calories: 680 },
  { menu: 'ข้าวคะน้าหมูกรอบ', portion: 'Normal', calories: 750 },
  { menu: 'ข้าวผัดพริกแกงหมู', portion: 'Normal', calories: 650 },
  { menu: 'ข้าวผัดพริกแกงไก่', portion: 'Normal', calories: 620 },
  { menu: 'ข้าวผัดผักรวมหมู', portion: 'Normal', calories: 580 },
  { menu: 'ข้าวราดผัดผักบุ้งหมูกรอบ', portion: 'Normal', calories: 720 },
  { menu: 'ข้าวมันไก่', portion: 'Normal', calories: 700 },
  { menu: 'ข้าวมันไก่ทอด', portion: 'Normal', calories: 800 },
  { menu: 'ข้าวหมูแดง', portion: 'Normal', calories: 650 },
  { menu: 'ข้าวหมูกรอบ', portion: 'Normal', calories: 750 },
  { menu: 'ข้าวขาหมู', portion: 'Normal', calories: 800 },
  { menu: 'ข้าวหน้าเป็ด', portion: 'Normal', calories: 700 },
  { menu: 'ข้าวต้มหมู', portion: 'Normal', calories: 320 },
  { menu: 'โจ๊กหมู', portion: 'Normal', calories: 350 },
  { menu: 'ผัดซีอิ๊วหมู', portion: 'Normal', calories: 700 },
  { menu: 'ผัดซีอิ๊วไก่', portion: 'Normal', calories: 650 },
  { menu: 'ราดหน้าหมู', portion: 'Normal', calories: 600 },
  { menu: 'สุกี้น้ำหมู', portion: 'Normal', calories: 400 },
  { menu: 'สุกี้แห้งหมู', portion: 'Normal', calories: 550 },
  { menu: 'ก๋วยเตี๋ยวน้ำใส', portion: 'Normal', calories: 350 },
  { menu: 'ก๋วยเตี๋ยวต้มยำ', portion: 'Normal', calories: 450 },
  { menu: 'ก๋วยเตี๋ยวเรือ', portion: 'Normal', calories: 400 },
  { menu: 'บะหมี่เกี๊ยวหมูแดง', portion: 'Normal', calories: 500 },
  { menu: 'เย็นตาโฟ', portion: 'Normal', calories: 450 },
  { menu: 'ส้มตำไทย', portion: 'Normal', calories: 250 },
  { menu: 'ส้มตำปูปลาร้า', portion: 'Normal', calories: 150 },
  { menu: 'ลาบหมู', portion: 'Normal', calories: 350 },
  { menu: 'น้ำตกหมู', portion: 'Normal', calories: 400 },
  { menu: 'ไก่ย่าง', portion: 'Normal', calories: 300 },
  { menu: 'ข้าวเหนียว', portion: 'Normal', calories: 170 },
  { menu: 'ไข่ดาว', portion: 'Normal', calories: 180 },
  { menu: 'ไข่ต้ม', portion: 'Normal', calories: 80 },
  { menu: 'ไข่เจียว', portion: 'Normal', calories: 250 },
  { menu: 'ชาไทยเย็น', portion: 'Normal', calories: 300 },
  { menu: 'กาแฟเย็น', portion: 'Normal', calories: 250 },
  { menu: 'ชานมไข่มุก', portion: 'Normal', calories: 450 },
  { menu: 'น้ำอัดลม', portion: 'Normal', calories: 150 }
];

const $ = (id) => document.getElementById(id);
const todayISO = () => new Date().toISOString().slice(0, 10);
const storage = {
  get(key, fallback) { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
};

let foods = storage.get('foods', defaultFoods);
let logs = storage.get('logs', []);

$('date').value = todayISO();
$('todayLabel').textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

function saveState() {
  storage.set('foods', foods);
  storage.set('logs', logs);
}

function populateMenuList() {
  $('menuList').innerHTML = foods.map(f => `<option value="${f.menu}"></option>`).join('');
}

function findFood(menu, portion) {
  const cleanMenu = menu.trim().toLowerCase();
  return foods.find(f => f.menu.trim().toLowerCase() === cleanMenu && f.portion === portion);
}

$('menu').addEventListener('input', () => {
  const found = findFood($('menu').value, $('portion').value);
  if (found) $('calories').value = found.calories;
});
$('portion').addEventListener('change', () => {
  const found = findFood($('menu').value, $('portion').value);
  $('calories').value = found ? found.calories : '';
});

$('foodForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const entry = {
    id: crypto.randomUUID(),
    date: $('date').value,
    meal: $('meal').value,
    menu: $('menu').value.trim(),
    portion: $('portion').value,
    calories: Number($('calories').value)
  };
  if (!entry.menu || !entry.calories) return;

  if (!findFood(entry.menu, entry.portion)) {
    foods.push({ menu: entry.menu, portion: entry.portion, calories: entry.calories });
  }
  logs.push(entry);
  saveState();
  $('menu').value = '';
  $('calories').value = '';
  render();
});

$('target').addEventListener('input', render);
$('clearAll').addEventListener('click', () => {
  if (confirm('Clear all food logs? Food master will remain.')) {
    logs = [];
    saveState();
    render();
  }
});

function sumCalories(items) { return items.reduce((sum, item) => sum + Number(item.calories || 0), 0); }
function getLast7Dates() {
  return [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().slice(0, 10);
  });
}
function dailyTotal(date) { return sumCalories(logs.filter(l => l.date === date)); }

function renderToday() {
  const todayLogs = logs.filter(l => l.date === todayISO());
  const total = sumCalories(todayLogs);
  $('todayTotal').textContent = total;
  const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
  $('mealSummary').innerHTML = meals.map(meal => {
    const kcal = sumCalories(todayLogs.filter(l => l.meal === meal));
    return `<div class="summary-item"><span>${meal}</span><strong>${kcal} kcal</strong></div>`;
  }).join('');
}

function renderWeek() {
  const target = Number($('target').value || 1800);
  const totals = getLast7Dates().map(date => dailyTotal(date));
  const nonZero = totals.filter(v => v > 0);
  const avg = Math.round(sumCalories(totals) / 7);
  $('weekAvg').textContent = `${avg} kcal`;
  $('weekHigh').textContent = `${Math.max(...totals, 0)} kcal`;
  $('weekLow').textContent = `${nonZero.length ? Math.min(...nonZero) : 0} kcal`;
  $('overDays').textContent = totals.filter(v => v > target).length;
}

function renderLog() {
  const sorted = [...logs].sort((a, b) => `${b.date}${b.id}`.localeCompare(`${a.date}${a.id}`));
  $('logList').innerHTML = sorted.length ? sorted.map(item => `
    <div class="log-item">
      <div>
        <div class="log-title">${item.menu}</div>
        <small>${item.date} · ${item.meal} · ${item.portion}</small>
      </div>
      <div>
        <strong>${item.calories} kcal</strong><br />
        <button class="delete-btn" onclick="deleteLog('${item.id}')">Delete</button>
      </div>
    </div>
  `).join('') : '<p class="hint">No food logged yet.</p>';
}

window.deleteLog = function(id) {
  logs = logs.filter(l => l.id !== id);
  saveState();
  render();
};

function renderChart() {
  const canvas = $('trendChart');
  const ctx = canvas.getContext('2d');
  const dates = getLast7Dates();
  const totals = dates.map(date => dailyTotal(date));
  const target = Number($('target').value || 1800);
  const max = Math.max(target, ...totals, 1000) * 1.15;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const pad = 42;
  const w = canvas.width - pad * 2;
  const h = canvas.height - pad * 2;
  const x = i => pad + (w / 6) * i;
  const y = v => pad + h - (v / max) * h;

  ctx.strokeStyle = '#e7e2da';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const yy = pad + (h / 4) * i;
    ctx.beginPath(); ctx.moveTo(pad, yy); ctx.lineTo(pad + w, yy); ctx.stroke();
  }

  ctx.strokeStyle = '#b45309';
  ctx.setLineDash([6, 6]);
  ctx.beginPath(); ctx.moveTo(pad, y(target)); ctx.lineTo(pad + w, y(target)); ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#7c5c3b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  totals.forEach((v, i) => i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v)));
  ctx.stroke();

  ctx.fillStyle = '#1f2933';
  ctx.font = '13px system-ui';
  totals.forEach((v, i) => {
    ctx.beginPath(); ctx.arc(x(i), y(v), 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(String(v), x(i) - 12, y(v) - 12);
    const label = dates[i].slice(5).replace('-', '/');
    ctx.fillText(label, x(i) - 16, pad + h + 24);
  });
  ctx.fillText(`Target ${target}`, pad + w - 80, y(target) - 8);
}

function render() {
  populateMenuList();
  renderToday();
  renderWeek();
  renderLog();
  renderChart();
}

render();
