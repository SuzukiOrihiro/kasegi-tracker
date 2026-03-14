// ========== 設定管理 ==========
const DEFAULT_SETTINGS = {
  monthlySalary: 240000,
  dailyRate: 12000,
  workingDaysPerMonth: 20
};

const DEFAULT_CHARACTERS = [
  {
    id: 'default-1', name: 'キャラ1', image: './images/character1.png',
    messages: {
      clockIn: ['えらいっ！きょうもがんばるんだね', 'おはよ〜！いってらっしゃい', 'きょうも一日がんばろ〜！'],
      milestone: ['{amount}円かせいだよ！すごいっ', 'もう{amount}円！がんばってるね〜', '{days}日もはたらいたの！えらすぎ'],
      idle: ['きょうはおやすみ？ゆっくりしてね', 'むりしないでね〜', 'おつかれさま！']
    }
  },
  {
    id: 'default-2', name: 'キャラ2', image: './images/character2.png',
    messages: {
      clockIn: ['がんばれ〜！応援してるよ', 'いってらっしゃ〜い！', 'きょうもえらい！'],
      milestone: ['わ〜！{amount}円！すごすぎ！', '{days}日がんばったね！天才！', '{amount}円もかせいでる…！かっこいい'],
      idle: ['ゆっくり休んでね〜', 'おやすみの日だ〜！えらい！', 'のんびりしよ〜']
    }
  },
  {
    id: 'default-3', name: 'キャラ3', image: './images/character3.png',
    messages: {
      clockIn: ['おしごとえらい！！', 'きょうもファイト〜！', 'がんばりやさんだね〜'],
      milestone: ['{amount}円！！すご！！', '{days}日もがんばった！尊敬する〜', 'どんどん増えてくね！{amount}円！'],
      idle: ['おやすみ満喫してね！', 'たまにはゴロゴロしよ〜', 'きょうはなにするの〜？']
    }
  },
  {
    id: 'default-4', name: 'キャラ4', image: './images/character4.png',
    messages: {
      clockIn: ['いってらっしゃい！まってるね', 'きょうもおつかれさま！えらい！', 'おしごとがんばってね〜！'],
      milestone: ['{amount}円かせいだ！ごほうびだね', '{days}日連続えらすぎ…！', 'すごいすごい！{amount}円！'],
      idle: ['きょうはゆっくりだね〜', 'おやすみはだいじ！', 'リフレッシュしてね〜']
    }
  },
  {
    id: 'default-5', name: 'キャラ5', image: './images/character5.png',
    messages: {
      clockIn: ['えら〜い！きょうもありがとう', 'おはよ！がんばろうね！', 'しゅっきん！かっこいい！'],
      milestone: ['{amount}円！つよい！', '{days}日はたらいた！レジェンド！', '{amount}円…！夢がひろがるね'],
      idle: ['おやすみだ〜うれしいね', 'ゆっくりすごしてね！', 'なにたべる〜？']
    }
  },
  {
    id: 'default-6', name: 'キャラ6', image: './images/character6.png',
    messages: {
      clockIn: ['がんばりすぎないでね！', 'きょうもおつかれさまです！', 'いつもありがとう〜！'],
      milestone: ['{amount}円！やったね！', 'もう{days}日！すごいペース！', '{amount}円かせいだの！？天才！'],
      idle: ['きょうはのんびり〜', 'おやすみえらい！休むのもだいじ', 'すきなことしてね〜']
    }
  }
];

function getSettings() {
  const saved = localStorage.getItem('kasegi-settings');
  return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
}

function saveSettings(settings) {
  localStorage.setItem('kasegi-settings', JSON.stringify(settings));
}

function getCharacters() {
  const saved = localStorage.getItem('kasegi-characters');
  return saved ? JSON.parse(saved) : DEFAULT_CHARACTERS;
}

function saveCharacters(characters) {
  localStorage.setItem('kasegi-characters', JSON.stringify(characters));
}

// ========== 設定画面の初期化 ==========
function initSettingsForm() {
  const settings = getSettings();

  document.getElementById('monthly-salary').value = settings.monthlySalary;
  document.getElementById('daily-rate').value = settings.dailyRate;
  document.getElementById('working-days').value = settings.workingDaysPerMonth;

  // 月額変更時に日額を自動計算
  document.getElementById('monthly-salary').addEventListener('input', () => {
    const monthly = parseInt(document.getElementById('monthly-salary').value) || 0;
    const days = parseInt(document.getElementById('working-days').value) || 20;
    document.getElementById('daily-rate').value = Math.round(monthly / days);
  });

  document.getElementById('working-days').addEventListener('input', () => {
    const monthly = parseInt(document.getElementById('monthly-salary').value) || 0;
    const days = parseInt(document.getElementById('working-days').value) || 20;
    document.getElementById('daily-rate').value = Math.round(monthly / days);
  });
}

// ========== 設定保存 ==========
function handleSaveSettings() {
  const settings = {
    monthlySalary: parseInt(document.getElementById('monthly-salary').value) || 240000,
    dailyRate: parseInt(document.getElementById('daily-rate').value) || 12000,
    workingDaysPerMonth: parseInt(document.getElementById('working-days').value) || 20
  };

  saveSettings(settings);
  alert('保存しました！');
}

// ========== キャラクター管理 ==========
function renderCharacterList() {
  const characters = getCharacters();
  const list = document.getElementById('character-list');
  if (!list) return;

  let html = '';

  characters.forEach((char, index) => {
    html += `
      <div class="character-card" data-index="${index}">
        <img src="${char.image}" alt="${char.name}" onerror="this.style.background='#eee'">
        <div class="info">
          <div class="name">${char.name}</div>
          <div class="msg-count">セリフ ${getTotalMessages(char)}個</div>
        </div>
        <button class="btn-delete" onclick="deleteCharacter(${index})">×</button>
      </div>
    `;
  });

  html += '<button class="btn-add-character" onclick="showAddCharacterModal()">＋ キャラクターを追加</button>';

  list.innerHTML = html;
}

function getTotalMessages(char) {
  let count = 0;
  for (const type in char.messages) {
    count += char.messages[type].length;
  }
  return count;
}

function deleteCharacter(index) {
  if (!confirm('このキャラクターを削除しますか？')) return;
  const characters = getCharacters();
  characters.splice(index, 1);
  saveCharacters(characters);
  renderCharacterList();
}

// ========== キャラクター追加モーダル ==========
function showAddCharacterModal() {
  document.getElementById('modal-overlay').classList.add('active');
  document.getElementById('char-name').value = '';
  document.getElementById('char-messages-clockin').value = '';
  document.getElementById('char-messages-milestone').value = '';
  document.getElementById('char-messages-idle').value = '';
  document.getElementById('image-preview').src = '';
  document.getElementById('image-preview').style.border = '2px dashed #e8d5c8';
  selectedImageData = null;
}

function hideAddCharacterModal() {
  document.getElementById('modal-overlay').classList.remove('active');
}

let selectedImageData = null;

function handleImageSelect(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    selectedImageData = event.target.result;
    document.getElementById('image-preview').src = selectedImageData;
    document.getElementById('image-preview').style.border = 'none';
  };
  reader.readAsDataURL(file);
}

function handleAddCharacter() {
  const name = document.getElementById('char-name').value.trim();
  if (!name) {
    alert('キャラクター名を入力してください');
    return;
  }

  const parseMessages = (text) => {
    return text.split('\n').map(s => s.trim()).filter(s => s.length > 0);
  };

  const clockIn = parseMessages(document.getElementById('char-messages-clockin').value);
  const milestone = parseMessages(document.getElementById('char-messages-milestone').value);
  const idle = parseMessages(document.getElementById('char-messages-idle').value);

  if (clockIn.length === 0 && milestone.length === 0 && idle.length === 0) {
    alert('セリフを最低1つ入力してください');
    return;
  }

  const newChar = {
    id: 'char-' + Date.now(),
    name: name,
    image: selectedImageData || './images/default.png',
    messages: {
      clockIn: clockIn.length > 0 ? clockIn : ['がんばって！'],
      milestone: milestone.length > 0 ? milestone : ['{amount}円！すごい！'],
      idle: idle.length > 0 ? idle : ['おつかれさま〜']
    }
  };

  const characters = getCharacters();
  characters.push(newChar);
  saveCharacters(characters);

  hideAddCharacterModal();
  renderCharacterList();
}

// ========== 出勤ログリセット ==========
function handleResetLog() {
  if (!confirm('今月の出勤記録をリセットしますか？\nこの操作は取り消せません。')) return;
  if (!confirm('本当にリセットしますか？')) return;

  localStorage.removeItem('kasegi-worklog');
  alert('リセットしました');
}

// ========== 初期化 ==========
document.addEventListener('DOMContentLoaded', () => {
  initSettingsForm();
  renderCharacterList();

  document.getElementById('btn-save').addEventListener('click', handleSaveSettings);
  document.getElementById('btn-reset').addEventListener('click', handleResetLog);
  document.getElementById('char-image-input').addEventListener('change', handleImageSelect);
  document.getElementById('btn-add-char').addEventListener('click', handleAddCharacter);
  document.getElementById('btn-cancel-modal').addEventListener('click', hideAddCharacterModal);

  // モーダル外クリックで閉じる
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) hideAddCharacterModal();
  });
});
