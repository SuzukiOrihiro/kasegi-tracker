// ========== 定数・初期設定 ==========
const DEFAULT_SETTINGS = {
  monthlySalary: 240000,
  dailyRate: 12000,
  workingDaysPerMonth: 20
};

const DEFAULT_CHARACTERS = [
  {
    id: 'default-1',
    name: 'キャラ1',
    image: './images/character1.png',
    messages: {
      clockIn: [
        'えらいっ！きょうもがんばるんだね',
        'おはよ〜！いってらっしゃい',
        'きょうも一日がんばろ〜！'
      ],
      milestone: [
        '{amount}円かせいだよ！すごいっ',
        'もう{amount}円！がんばってるね〜',
        '{days}日もはたらいたの！えらすぎ'
      ],
      idle: [
        'きょうはおやすみ？ゆっくりしてね',
        'むりしないでね〜',
        'おつかれさま！'
      ]
    }
  },
  {
    id: 'default-2',
    name: 'キャラ2',
    image: './images/character2.png',
    messages: {
      clockIn: [
        'がんばれ〜！応援してるよ',
        'いってらっしゃ〜い！',
        'きょうもえらい！'
      ],
      milestone: [
        'わ〜！{amount}円！すごすぎ！',
        '{days}日がんばったね！天才！',
        '{amount}円もかせいでる…！かっこいい'
      ],
      idle: [
        'ゆっくり休んでね〜',
        'おやすみの日だ〜！えらい！',
        'のんびりしよ〜'
      ]
    }
  },
  {
    id: 'default-3',
    name: 'キャラ3',
    image: './images/character3.png',
    messages: {
      clockIn: [
        'おしごとえらい！！',
        'きょうもファイト〜！',
        'がんばりやさんだね〜'
      ],
      milestone: [
        '{amount}円！！すご！！',
        '{days}日もがんばった！尊敬する〜',
        'どんどん増えてくね！{amount}円！'
      ],
      idle: [
        'おやすみ満喫してね！',
        'たまにはゴロゴロしよ〜',
        'きょうはなにするの〜？'
      ]
    }
  },
  {
    id: 'default-4',
    name: 'キャラ4',
    image: './images/character4.png',
    messages: {
      clockIn: [
        'いってらっしゃい！まってるね',
        'きょうもおつかれさま！えらい！',
        'おしごとがんばってね〜！'
      ],
      milestone: [
        '{amount}円かせいだ！ごほうびだね',
        '{days}日連続えらすぎ…！',
        'すごいすごい！{amount}円！'
      ],
      idle: [
        'きょうはゆっくりだね〜',
        'おやすみはだいじ！',
        'リフレッシュしてね〜'
      ]
    }
  },
  {
    id: 'default-5',
    name: 'キャラ5',
    image: './images/character5.png',
    messages: {
      clockIn: [
        'えら〜い！きょうもありがとう',
        'おはよ！がんばろうね！',
        'しゅっきん！かっこいい！'
      ],
      milestone: [
        '{amount}円！つよい！',
        '{days}日はたらいた！レジェンド！',
        '{amount}円…！夢がひろがるね'
      ],
      idle: [
        'おやすみだ〜うれしいね',
        'ゆっくりすごしてね！',
        'なにたべる〜？'
      ]
    }
  },
  {
    id: 'default-6',
    name: 'キャラ6',
    image: './images/character6.png',
    messages: {
      clockIn: [
        'がんばりすぎないでね！',
        'きょうもおつかれさまです！',
        'いつもありがとう〜！'
      ],
      milestone: [
        '{amount}円！やったね！',
        'もう{days}日！すごいペース！',
        '{amount}円かせいだの！？天才！'
      ],
      idle: [
        'きょうはのんびり〜',
        'おやすみえらい！休むのもだいじ',
        'すきなことしてね〜'
      ]
    }
  }
];

// ========== データ管理 ==========
function getSettings() {
  const saved = localStorage.getItem('kasegi-settings');
  return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
}

function getCharacters() {
  const saved = localStorage.getItem('kasegi-characters');
  return saved ? JSON.parse(saved) : DEFAULT_CHARACTERS;
}

function getWorkLog() {
  const saved = localStorage.getItem('kasegi-worklog');
  return saved ? JSON.parse(saved) : {};
}

function saveWorkLog(log) {
  localStorage.setItem('kasegi-worklog', JSON.stringify(log));
}

// ========== 日付ユーティリティ ==========
function getTodayStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getCurrentMonthKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month - 1, 1).getDay();
}

// ========== 今月の出勤データ ==========
function getMonthlyData() {
  const log = getWorkLog();
  const monthKey = getCurrentMonthKey();
  const settings = getSettings();
  const today = getTodayStr();

  let workedDays = 0;
  const workedDates = [];

  for (const date in log) {
    if (date.startsWith(monthKey) && log[date]) {
      workedDays++;
      workedDates.push(date);
    }
  }

  return {
    workedDays,
    workedDates,
    totalAmount: workedDays * settings.dailyRate,
    dailyRate: settings.dailyRate,
    isClockedInToday: !!log[today]
  };
}

// ========== メイン画面の描画 ==========
function renderMain() {
  const data = getMonthlyData();
  const settings = getSettings();
  const now = new Date();

  // 月ラベル
  const monthLabel = document.getElementById('month-label');
  if (monthLabel) {
    monthLabel.textContent = `${now.getFullYear()}年${now.getMonth() + 1}月`;
  }

  // 金額表示
  const amountEl = document.getElementById('total-amount');
  if (amountEl) {
    amountEl.innerHTML = `${data.totalAmount.toLocaleString()}<span class="yen">円</span>`;
  }

  // サブ情報
  const subEl = document.getElementById('amount-sub');
  if (subEl) {
    subEl.textContent = `${data.workedDays}日出勤 × ${settings.dailyRate.toLocaleString()}円/日`;
  }

  // 出勤ボタン
  const btn = document.getElementById('clock-in-btn');
  if (btn) {
    if (data.isClockedInToday) {
      btn.classList.add('done');
      btn.innerHTML = '<span class="icon">✓</span><span class="label">出勤済み</span>';
    } else {
      btn.classList.remove('done');
      btn.innerHTML = '<span class="icon">☀</span><span class="label">出勤する</span>';
    }
  }

  // キャラクター
  renderCharacter(data);

  // カレンダー
  renderCalendar(data.workedDates);
}

// ========== 出勤処理 ==========
function handleClockIn() {
  const data = getMonthlyData();
  if (data.isClockedInToday) return;

  const log = getWorkLog();
  log[getTodayStr()] = true;
  saveWorkLog(log);

  renderMain();
}

// ========== キャラクター表示 ==========
function renderCharacter(data) {
  const characters = getCharacters();
  const charArea = document.getElementById('character-area');
  if (!charArea || characters.length === 0) {
    if (charArea) charArea.innerHTML = '<div class="no-character">設定からキャラクターを追加してね</div>';
    return;
  }

  // ランダムにキャラクターを選択（日付ベースで固定）
  const today = getTodayStr();
  const seed = today.split('-').reduce((a, b) => a + parseInt(b), 0);
  const charIndex = seed % characters.length;
  const character = characters[charIndex];

  // メッセージタイプを決定
  let messageType = 'idle';
  let messages = character.messages.idle || ['がんばってるね！'];

  if (data.isClockedInToday) {
    messageType = 'clockIn';
    messages = character.messages.clockIn || ['おつかれさま！'];
  }

  if (data.workedDays >= 10) {
    messageType = 'milestone';
    messages = character.messages.milestone || ['{amount}円もかせいだ！'];
  }

  // ランダムにメッセージ選択
  const msgIndex = (seed + new Date().getDate()) % messages.length;
  let message = messages[msgIndex];

  // プレースホルダー置換
  message = message.replace('{amount}', data.totalAmount.toLocaleString());
  message = message.replace('{days}', data.workedDays);
  message = message.replace('{daily}', data.dailyRate.toLocaleString());

  charArea.innerHTML = `
    <div class="character-img-wrapper">
      <img src="${character.image}" alt="${character.name}" onerror="this.style.display='none'">
    </div>
    <div class="speech-bubble">${message}</div>
  `;
}

// ========== カレンダー表示 ==========
function renderCalendar(workedDates) {
  const grid = document.getElementById('calendar-grid');
  if (!grid) return;

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const today = now.getDate();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const dayHeaders = ['日', '月', '火', '水', '木', '金', '土'];
  let html = dayHeaders.map(d => `<div class="day-header">${d}</div>`).join('');

  // 空白セル
  for (let i = 0; i < firstDay; i++) {
    html += '<div class="day empty"></div>';
  }

  // 日付セル
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isWorked = workedDates.includes(dateStr);
    const isToday = d === today;
    const classes = ['day'];
    if (isWorked) classes.push('worked');
    if (isToday) classes.push('today');
    html += `<div class="${classes.join(' ')}">${d}</div>`;
  }

  grid.innerHTML = html;
}

// ========== 初期化 ==========
document.addEventListener('DOMContentLoaded', () => {
  // Service Worker登録
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js');
  }

  // 出勤ボタン
  const btn = document.getElementById('clock-in-btn');
  if (btn) {
    btn.addEventListener('click', handleClockIn);
  }

  // 描画
  renderMain();
});
