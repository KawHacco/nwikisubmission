/**
 * N-High Group Wiki Tip & Spotting Submission Portal
 * Core Application Logic - Editorial & Sharp Style
 */

// Storage Keys
const STORAGE_TIPS_KEY = 'nhigh_wiki_tips_v1';
const STORAGE_WANTED_KEY = 'nhigh_wiki_wanted_v1';
const STORAGE_SETTINGS_KEY = 'nhigh_wiki_settings_v1';

// Initial Sample Data for Tips
const INITIAL_TIPS = [
  {
    id: 'tip-1724450100000',
    school: 'N高',
    course: '通学コース',
    campus: '代々木キャンパス',
    category: 'campus',
    title: '5階自習エリアのコンセント事情＆混雑時間帯',
    content: '5階の奥の窓際席は午後3時以降日差しが強くなりますが、全席にACコンセントとUSB-Aポートが2口ずつ備え付けられています。16時〜17時半が最も混み合うため、静かにレポートを進めたい場合は午前中か18時以降の利用がおすすめです。',
    details: 'Wi-Fi実測速度は上り下りともに約150Mbpsで安定しています。',
    tags: ['代々木', '自習室', 'Wi-Fi', 'コンセント'],
    imageUrl: '',
    nickname: '通りすがりの3期生',
    creditConsent: true,
    status: 'processed',
    createdAt: '2026-08-20T14:30:00Z',
    likes: 12
  },
  {
    id: 'tip-1724450200000',
    school: 'S高',
    course: 'ネットコース',
    campus: '全国 / オンライン',
    category: 'study',
    title: 'N予備校の数学レポートを効率よく進める小ワザ',
    content: '章末問題の解説動画は1.5倍速で視聴しつつ、要点メモをNotionのテンプレートにまとめておくと単位認定テスト前の復習が非常にスムーズになります。特に三角関数とベクトルの公式一覧は自前でまとめておくと重宝します。',
    details: 'ネットコースの生徒同士でDiscord作業通話を行いながら進めるとモチベーションが維持しやすいです。',
    tags: ['N予備校', 'レポート攻略', '数学', 'ネットコース'],
    imageUrl: '',
    nickname: 'つくばS高民',
    creditConsent: true,
    status: 'new',
    createdAt: '2026-08-23T09:15:00Z',
    likes: 19
  },
  {
    id: 'tip-1724450300000',
    school: 'N高',
    course: '通学コース',
    campus: '心斎橋キャンパス',
    category: 'gourmet',
    title: 'キャンパス徒歩3分の安くて美味しい学割ランチ',
    content: 'アメリカ村方面に少し歩いたところにある定食屋さん（詳細はWiki本文参照）で学生証を提示すると、大盛り無料＆ソフトドリンク1杯サービスになります。ワンコイン前後でしっかり食事がとれます。',
    details: 'お昼休み（12:00〜13:00）は周辺専門学生の利用も多いため、12:15前の移動を推奨します。',
    tags: ['心斎橋', 'ランチ', '学割', 'おすすめスポット'],
    imageUrl: '',
    nickname: 'たこやきボーイ',
    creditConsent: false,
    status: 'new',
    createdAt: '2026-08-24T10:00:00Z',
    likes: 7
  },
  {
    id: 'tip-1724450400000',
    school: 'R高',
    course: 'オンライン通学コース',
    campus: '全国 / オンライン',
    category: 'club',
    title: 'プログラミング同好会の週次LT大会の雰囲気',
    content: '毎週水曜夜に開催されているオンラインLT会は完全初心者歓迎の雰囲気です。Discordのボイスチャンネルで画面共有しながら進行し、Unity、Web制作、競技プログラミングなどテーマ不問で聞き専参加も可能です。',
    details: 'Slackで募集告知が行われています。興味のある方は同好会チャンネルをご確認ください。',
    tags: ['同好会', 'プログラミング', 'Discord', 'LT会'],
    imageUrl: '',
    nickname: '名無しコード',
    creditConsent: true,
    status: 'pending',
    createdAt: '2026-08-24T10:45:00Z',
    likes: 15
  }
];

// Initial Wanted (Requests)
const INITIAL_WANTED = [
  {
    id: 'w-1',
    school: '全校共通',
    category: 'campus',
    campus: '各キャンパス',
    title: '【急募】新設キャンパスの内装・設備・周辺環境の写真と感想',
    description: '今年度オープンした新設キャンパスの自習ブースや共有エリアの設備、最寄り駅からの実際の徒歩所要時間に関する情報をお待ちしています。',
    urgency: 'high',
    count: 8
  },
  {
    id: 'w-2',
    school: 'N高 / S高 / R高',
    category: 'event',
    campus: '全国',
    title: '磁石祭・ニコニコ超会議のブース出展・参加体験談',
    description: '有志ブースやステージ企画に参加された方の準備期間のスケジュール感、当日の混雑状況、参加上の注意点などを教えてください。',
    urgency: 'medium',
    count: 14
  },
  {
    id: 'w-3',
    school: 'N高グループ',
    category: 'club',
    campus: 'オンライン / 各地',
    title: '非公式・有志サークル＆同好会の活動紹介',
    description: '部活動・同好会・有志グループの活動内容、参加方法、活動頻度などの情報をWikiにまとめたいと考えています。代表者・メンバーからの情報提供歓迎です。',
    urgency: 'medium',
    count: 6
  },
  {
    id: 'w-4',
    school: '全校共通',
    category: 'study',
    campus: 'オンライン',
    title: 'スクーリング（本校・各会場）の持ち物＆過ごし方アドバイス',
    description: '伊波・綾部・つくば等のスクーリングに参加する生徒へ向けた「持参すると役立つ便利グッズ」「現地の気候・注意点」のタレコミをお願いします。',
    urgency: 'high',
    count: 21
  }
];

// Category Definitions - Sharp & Navy Palette
const CATEGORIES = {
  campus: { label: 'キャンパス事情・設備', icon: 'building-2', color: 'bg-slate-100 text-[#010066] border-slate-300' },
  club: { label: '部活・同好会・サークル', icon: 'users', color: 'bg-indigo-50 text-indigo-900 border-indigo-200' },
  event: { label: 'イベント・行事・文化祭', icon: 'calendar', color: 'bg-amber-50 text-amber-900 border-amber-200' },
  study: { label: '授業・レポート・学習法', icon: 'book-open', color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
  gourmet: { label: '周辺スポット・学割・グルメ', icon: 'map-pin', color: 'bg-rose-50 text-rose-900 border-rose-200' },
  daily: { label: '日常・小ネタ・あるある', icon: 'coffee', color: 'bg-cyan-50 text-cyan-900 border-cyan-200' },
  other: { label: 'その他・ご意見', icon: 'help-circle', color: 'bg-slate-100 text-slate-800 border-slate-300' }
};

// Major Campuses for Quick Auto-Suggest
const MAJOR_CAMPUSES = [
  '代々木キャンパス', '御茶ノ水キャンパス', '池袋キャンパス', '新宿キャンパス', '渋谷キャンパス',
  '立川キャンパス', '町田キャンパス', '横浜キャンパス', '大宮キャンパス', '千葉キャンパス',
  '柏キャンパス', '札幌キャンパス', '仙台キャンパス', '新潟キャンパス', '金沢キャンパス',
  '静岡キャンパス', '名古屋名駅キャンパス', '京都キャンパス', '梅田キャンパス', '心斎橋キャンパス',
  '神戸キャンパス', '広島キャンパス', '福岡キャンパス', '那覇キャンパス', 'つくば本校', '伊波本校', '綾部本校', '全国 / オンライン'
];

// Application State
let tipsState = [];
let wantedState = [];
let settingsState = {
  discordWebhookUrl: '',
  wikiUrl: 'https://example.com/nhigh-wiki',
  wikiName: 'N高グループ非公式Wiki'
};
let currentTab = 'submit';
let filterCategory = 'all';
let filterStatus = 'all';
let searchQuery = '';
let attachedImageData = '';

// DOM Initialization
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  initCampusDatalist();
  setupEventListeners();
  renderApp();
  lucide.createIcons();
});

// Load Data from LocalStorage
function loadData() {
  const savedTips = localStorage.getItem(STORAGE_TIPS_KEY);
  tipsState = savedTips ? JSON.parse(savedTips) : [...INITIAL_TIPS];

  const savedWanted = localStorage.getItem(STORAGE_WANTED_KEY);
  wantedState = savedWanted ? JSON.parse(savedWanted) : [...INITIAL_WANTED];

  const savedSettings = localStorage.getItem(STORAGE_SETTINGS_KEY);
  if (savedSettings) {
    settingsState = { ...settingsState, ...JSON.parse(savedSettings) };
  }
}

// Save Data
function saveTips() {
  localStorage.setItem(STORAGE_TIPS_KEY, JSON.stringify(tipsState));
}
function saveWanted() {
  localStorage.setItem(STORAGE_WANTED_KEY, JSON.stringify(wantedState));
}
function saveSettings() {
  localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settingsState));
}

// Setup Campus Suggestions
function initCampusDatalist() {
  const datalist = document.getElementById('campus-datalist');
  if (datalist) {
    datalist.innerHTML = MAJOR_CAMPUSES.map(c => `<option value="${c}"></option>`).join('');
  }
}

// Event Listeners
function setupEventListeners() {
  // Navigation Tabs
  document.querySelectorAll('[data-tab-target]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(btn.getAttribute('data-tab-target'));
    });
  });

  // Tip Form Submission
  const tipForm = document.getElementById('tip-form');
  if (tipForm) {
    tipForm.addEventListener('submit', handleTipSubmit);
  }

  // Image Upload & Drag-and-Drop
  const imageInput = document.getElementById('tip-image-input');
  const dropZone = document.getElementById('image-dropzone');
  if (imageInput && dropZone) {
    imageInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        processImageFile(e.target.files[0]);
      }
    });

    ['dragenter', 'dragover'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.add('dropzone-active');
      });
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.remove('dropzone-active');
      });
    });

    dropZone.addEventListener('drop', (e) => {
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        processImageFile(e.dataTransfer.files[0]);
      }
    });
  }

  // Remove Image Button
  const removeImgBtn = document.getElementById('remove-image-btn');
  if (removeImgBtn) {
    removeImgBtn.addEventListener('click', clearAttachedImage);
  }

  // Search & Filters in Tips Dashboard
  const searchInput = document.getElementById('tips-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase();
      renderTipsList();
    });
  }

  const categoryFilter = document.getElementById('category-filter-select');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      filterCategory = e.target.value;
      renderTipsList();
    });
  }

  const statusFilter = document.getElementById('status-filter-select');
  if (statusFilter) {
    statusFilter.addEventListener('change', (e) => {
      filterStatus = e.target.value;
      renderTipsList();
    });
  }

  // Export / Import Buttons
  const exportJsonBtn = document.getElementById('export-json-btn');
  if (exportJsonBtn) exportJsonBtn.addEventListener('click', exportTipsJSON);

  const exportCsvBtn = document.getElementById('export-csv-btn');
  if (exportCsvBtn) exportCsvBtn.addEventListener('click', exportTipsCSV);

  const importJsonInput = document.getElementById('import-json-input');
  if (importJsonInput) {
    importJsonInput.addEventListener('change', handleImportJSON);
  }

  // Settings Save Form
  const settingsForm = document.getElementById('settings-form');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      settingsState.discordWebhookUrl = document.getElementById('setting-webhook-url').value.trim();
      settingsState.wikiUrl = document.getElementById('setting-wiki-url').value.trim();
      settingsState.wikiName = document.getElementById('setting-wiki-name').value.trim();
      saveSettings();
      showToast('設定を正常に保存しました');
    });
  }

  // Discord Test Button
  const testWebhookBtn = document.getElementById('test-webhook-btn');
  if (testWebhookBtn) {
    testWebhookBtn.addEventListener('click', testDiscordWebhook);
  }
}

// Switch Active Tab
function switchTab(tabId) {
  currentTab = tabId;
  document.querySelectorAll('[data-tab-target]').forEach(btn => {
    const isTarget = btn.getAttribute('data-tab-target') === tabId;
    if (isTarget) {
      btn.classList.add('text-[#010066]', 'border-b-2', 'border-[#010066]', 'font-bold');
      btn.classList.remove('text-slate-500', 'font-medium');
    } else {
      btn.classList.remove('text-[#010066]', 'border-b-2', 'border-[#010066]', 'font-bold');
      btn.classList.add('text-slate-500', 'font-medium');
    }
  });

  document.querySelectorAll('.tab-content-panel').forEach(panel => {
    panel.classList.toggle('hidden', panel.id !== `tab-panel-${tabId}`);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (tabId === 'tips') {
    renderTipsList();
  } else if (tabId === 'wanted') {
    renderWantedList();
  } else if (tabId === 'settings') {
    renderSettingsTab();
  }

  lucide.createIcons();
}

// Image compression and base64 helper
function processImageFile(file) {
  if (!file.type.startsWith('image/')) {
    alert('画像ファイル（PNG、JPEG、WEBP等）を選択してください。');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const MAX_WIDTH = 1200;
      const MAX_HEIGHT = 1200;
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }
      } else {
        if (height > MAX_HEIGHT) {
          width *= MAX_HEIGHT / height;
          height = MAX_HEIGHT;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      attachedImageData = canvas.toDataURL('image/jpeg', 0.85);
      showImagePreview(attachedImageData);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function showImagePreview(dataUrl) {
  const previewContainer = document.getElementById('image-preview-container');
  const previewImg = document.getElementById('image-preview');
  const dropZone = document.getElementById('image-dropzone');

  if (previewContainer && previewImg && dropZone) {
    previewImg.src = dataUrl;
    previewContainer.classList.remove('hidden');
    dropZone.classList.add('hidden');
  }
}

function clearAttachedImage() {
  attachedImageData = '';
  const previewContainer = document.getElementById('image-preview-container');
  const previewImg = document.getElementById('image-preview');
  const dropZone = document.getElementById('image-dropzone');
  const imageInput = document.getElementById('tip-image-input');

  if (previewContainer && previewImg && dropZone) {
    previewImg.src = '';
    previewContainer.classList.add('hidden');
    dropZone.classList.remove('hidden');
  }
  if (imageInput) {
    imageInput.value = '';
  }
}

// Handle Tip Submission
async function handleTipSubmit(e) {
  e.preventDefault();

  const school = document.getElementById('tip-school').value;
  const course = document.getElementById('tip-course').value;
  const campus = document.getElementById('tip-campus').value.trim() || '指定なし';
  const category = document.getElementById('tip-category').value;
  const title = document.getElementById('tip-title').value.trim();
  const content = document.getElementById('tip-content').value.trim();
  const details = document.getElementById('tip-details').value.trim();
  const rawTags = document.getElementById('tip-tags').value.trim();
  const nickname = document.getElementById('tip-nickname').value.trim() || '匿名希望の生徒';
  const creditConsent = document.getElementById('tip-credit-consent').checked;

  if (!title || !content) {
    alert('タイトルと目撃・タレコミ内容は必須項目です。');
    return;
  }

  // Parse Tags
  const tags = rawTags
    ? rawTags.split(/[,、\s]+/).filter(t => t.length > 0).map(t => t.replace(/^#/, ''))
    : [];

  const newTip = {
    id: `tip-${Date.now()}`,
    school,
    course,
    campus,
    category,
    title,
    content,
    details,
    tags,
    imageUrl: attachedImageData,
    nickname,
    creditConsent,
    status: 'new',
    createdAt: new Date().toISOString(),
    likes: 0
  };

  // Add to local state
  tipsState.unshift(newTip);
  saveTips();

  // If Discord Webhook configured, send in background
  if (settingsState.discordWebhookUrl) {
    sendToDiscordWebhook(newTip);
  }

  // Reset form
  e.target.reset();
  clearAttachedImage();

  // Show Success Modal
  showSuccessModal(newTip);
}

// Send to Discord Webhook
async function sendToDiscordWebhook(tip) {
  try {
    const categoryInfo = CATEGORIES[tip.category] || CATEGORIES.other;
    const embed = {
      title: `📬 【タレコミ受信】${tip.title}`,
      description: tip.content,
      color: 0x010066, // Deep Cadet Navy
      fields: [
        { name: '🏫 所属 / キャンパス', value: `${tip.school} (${tip.course}) / ${tip.campus}`, inline: true },
        { name: '🏷️ カテゴリ', value: categoryInfo.label, inline: true },
        { name: '👤 投稿者', value: `${tip.nickname} (${tip.creditConsent ? '記名掲載OK' : '完全匿名希望'})`, inline: true }
      ],
      footer: { text: `N高Wikiタレコミ情報局 • ${new Date(tip.createdAt).toLocaleString('ja-JP')}` }
    };

    if (tip.details) {
      embed.fields.push({ name: '📝 補足・時期情報', value: tip.details });
    }
    if (tip.tags.length > 0) {
      embed.fields.push({ name: '🔖 タグ', value: tip.tags.map(t => `#${t}`).join(' ') });
    }

    const payload = {
      username: 'N高Wikiタレコミ通知Bot',
      avatar_url: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
      content: '📢 **Wikiへの新しい情報提供・目撃情報が届きました**',
      embeds: [embed]
    };

    await fetch(settingsState.discordWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.warn('Discord Webhook notification failed:', err);
  }
}

// Test Discord Webhook
async function testDiscordWebhook() {
  const url = document.getElementById('setting-webhook-url').value.trim();
  if (!url) {
    alert('Discord Webhook URLを入力してください。');
    return;
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'N高Wikiタレコミ通知Bot',
        content: '🎉 **Discord連携テスト成功** タレコミが届くとここに自動通知されます。'
      })
    });
    if (res.ok) {
      showToast('Discordへのテスト通知を送信しました');
    } else {
      alert(`送信エラー (Status: ${res.status}): Webhook URLが正しいか確認してください。`);
    }
  } catch (err) {
    alert(`通信エラー: ${err.message}\nCORS等の関係でブラウザから直接送信できない場合は、サーバーサイド中継または静的運用をご利用ください。`);
  }
}

// Render WANTED List - Sharp & Editorial Card Layout
function renderWantedList() {
  const container = document.getElementById('wanted-cards-container');
  if (!container) return;

  if (wantedState.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12 bg-white rounded-md border border-slate-200">
        <i data-lucide="inbox" class="w-8 h-8 mx-auto text-slate-300 mb-2"></i>
        <p class="text-slate-500 text-xs font-medium">現在募集中の特定テーマはありません</p>
      </div>`;
    lucide.createIcons();
    return;
  }

  container.innerHTML = wantedState.map(w => {
    const urgencyBadge = w.urgency === 'high'
      ? '<span class="sharp-badge px-2 py-0.5 font-bold bg-rose-50 text-rose-800 border border-rose-200">急募</span>'
      : '<span class="sharp-badge px-2 py-0.5 font-bold bg-slate-100 text-slate-700 border border-slate-200">募集中</span>';

    return `
      <div class="sharp-card card-accent-gold rounded-md p-5 bg-white flex flex-col justify-between group">
        <div>
          <div class="flex items-center justify-between mb-2.5">
            <span class="sharp-badge px-2 py-0.5 bg-slate-100 text-slate-800 font-mono font-semibold border border-slate-200">${escapeHtml(w.school)} / ${escapeHtml(w.campus)}</span>
            ${urgencyBadge}
          </div>
          <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2 group-hover:text-[#010066] transition-colors leading-snug">${escapeHtml(w.title)}</h3>
          <p class="text-slate-600 text-xs leading-relaxed mb-4">${escapeHtml(w.description)}</p>
        </div>
        <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span class="text-[11px] text-slate-400 font-mono flex items-center gap-1">
            <i data-lucide="message-square" class="w-3.5 h-3.5"></i> 提供情報: ${w.count}件
          </span>
          <button onclick="respondToWanted('${w.id}')" class="btn-primary px-3 py-1.5 text-xs flex items-center gap-1">
            <i data-lucide="send" class="w-3.5 h-3.5"></i>
            <span>この情報を提供する</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

// Pre-fill form from WANTED card
window.respondToWanted = function(wantedId) {
  const item = wantedState.find(w => w.id === wantedId);
  if (!item) return;

  switchTab('submit');

  const titleInput = document.getElementById('tip-title');
  const detailsInput = document.getElementById('tip-details');
  const categorySelect = document.getElementById('tip-category');

  if (titleInput) titleInput.value = `【回答】${item.title.replace(/【.*?】/g, '').trim()}`;
  if (categorySelect && item.category) categorySelect.value = item.category;
  if (detailsInput) detailsInput.value = `WANTED「${item.title}」への情報提供`;

  showToast(`「${item.title}」の入力フォームをセットしました`);
};

// Render Tips Dashboard - Sharp Editorial Cards
function renderTipsList() {
  const container = document.getElementById('tips-list-container');
  const countDisplay = document.getElementById('tips-count-display');
  if (!container) return;

  // Filter Tips
  let filtered = tipsState.filter(tip => {
    const matchCategory = filterCategory === 'all' || tip.category === filterCategory;
    const matchStatus = filterStatus === 'all' || tip.status === filterStatus;
    const matchSearch = !searchQuery ||
      tip.title.toLowerCase().includes(searchQuery) ||
      tip.content.toLowerCase().includes(searchQuery) ||
      tip.campus.toLowerCase().includes(searchQuery) ||
      tip.nickname.toLowerCase().includes(searchQuery) ||
      tip.tags.some(t => t.toLowerCase().includes(searchQuery));

    return matchCategory && matchStatus && matchSearch;
  });

  if (countDisplay) {
    countDisplay.innerText = `${filtered.length} 件`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 bg-white rounded-md border border-slate-200">
        <i data-lucide="search-x" class="w-8 h-8 mx-auto text-slate-300 mb-2"></i>
        <p class="text-slate-700 font-bold text-xs">該当するタレコミが見つかりませんでした</p>
        <p class="text-slate-400 text-[11px] mt-1">検索条件を変更するか、新しい情報を送信してください。</p>
      </div>`;
    lucide.createIcons();
    return;
  }

  container.innerHTML = filtered.map(tip => {
    const cat = CATEGORIES[tip.category] || CATEGORIES.other;
    const statusMap = {
      new: { label: '未確認', badge: 'bg-emerald-50 text-emerald-900 border-emerald-300' },
      processed: { label: 'Wiki反映済', badge: 'bg-slate-100 text-[#010066] border-slate-300' },
      pending: { label: '保留・要検証', badge: 'bg-amber-50 text-amber-900 border-amber-300' }
    };
    const curStatus = statusMap[tip.status] || statusMap.new;
    const dateFormatted = new Date(tip.createdAt).toLocaleString('ja-JP', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    });

    const tagsHtml = tip.tags && tip.tags.length > 0
      ? tip.tags.map(t => `<span class="sharp-badge px-1.5 py-0.5 bg-slate-100 text-slate-600 border border-slate-200 font-mono text-[10px]">#${escapeHtml(t)}</span>`).join(' ')
      : '';

    const imageHtml = tip.imageUrl
      ? `<div class="mt-3">
          <img src="${tip.imageUrl}" onclick="openImageModal('${tip.imageUrl}')" class="max-h-48 rounded-sm object-cover border border-slate-300 cursor-pointer hover:opacity-90 transition-opacity" alt="添付写真">
         </div>`
      : '';

    return `
      <div class="sharp-card card-accent-top rounded-md p-5 bg-white relative">
        <!-- Header Row -->
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-100">
          <div class="flex flex-wrap items-center gap-2">
            <span class="sharp-badge px-2 py-0.5 font-bold ${cat.color} border flex items-center gap-1">
              <i data-lucide="${cat.icon}" class="w-3 h-3"></i> ${cat.label}
            </span>
            <span class="sharp-badge px-2 py-0.5 bg-slate-100 text-slate-700 font-medium border border-slate-200">
              ${escapeHtml(tip.school)} (${escapeHtml(tip.course)}) • ${escapeHtml(tip.campus)}
            </span>
          </div>

          <div class="flex items-center gap-2">
            <!-- Status Dropdown -->
            <select onchange="updateTipStatus('${tip.id}', this.value)" class="sharp-badge font-bold px-2 py-0.5 border cursor-pointer ${curStatus.badge} focus:outline-none">
              <option value="new" ${tip.status === 'new' ? 'selected' : ''}>未確認</option>
              <option value="processed" ${tip.status === 'processed' ? 'selected' : ''}>Wiki反映済</option>
              <option value="pending" ${tip.status === 'pending' ? 'selected' : ''}>保留・要検証</option>
            </select>
          </div>
        </div>

        <!-- Title & Content -->
        <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-2 leading-snug">${escapeHtml(tip.title)}</h3>
        <p class="text-slate-700 text-xs sm:text-sm whitespace-pre-wrap leading-relaxed mb-3">${escapeHtml(tip.content)}</p>

        ${tip.details ? `
          <div class="bg-slate-50 rounded-sm p-2.5 mb-3 text-xs text-slate-600 border border-slate-200">
            <span class="font-bold text-slate-700 block mb-0.5">📝 補足・時期情報:</span>
            ${escapeHtml(tip.details)}
          </div>
        ` : ''}

        ${imageHtml}

        <!-- Tags -->
        ${tagsHtml ? `<div class="flex flex-wrap gap-1 mt-2.5">${tagsHtml}</div>` : ''}

        <!-- Footer Meta & Actions -->
        <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div class="flex items-center gap-2">
            <span class="font-semibold text-slate-700">${escapeHtml(tip.nickname)}</span>
            <span>•</span>
            <span class="font-mono text-[11px]">${dateFormatted}</span>
            ${tip.creditConsent ? '<span class="text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-sm text-[10px] font-bold border border-emerald-200">記名掲載OK</span>' : '<span class="text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded-sm text-[10px] border border-slate-200">匿名希望</span>'}
          </div>

          <!-- Action Buttons for Wiki Editors -->
          <div class="flex items-center gap-1.5">
            <button onclick="copyAsMarkdown('${tip.id}')" title="Wikiにそのまま貼れるMarkdown形式でコピー" class="btn-secondary px-2.5 py-1 text-xs flex items-center gap-1">
              <i data-lucide="copy" class="w-3 h-3 text-[#010066]"></i> MDコピー
            </button>
            <button onclick="copyAsWikitext('${tip.id}')" title="Wikitext/整形テキスト形式でコピー" class="btn-secondary px-2.5 py-1 text-xs flex items-center gap-1">
              <i data-lucide="file-text" class="w-3 h-3 text-slate-600"></i> テキストコピー
            </button>
            <button onclick="deleteTip('${tip.id}')" title="削除" class="p-1 text-slate-400 hover:text-rose-600 hover:bg-slate-100 rounded-sm transition-colors">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

// Update Status
window.updateTipStatus = function(tipId, newStatus) {
  const tip = tipsState.find(t => t.id === tipId);
  if (tip) {
    tip.status = newStatus;
    saveTips();
    renderTipsList();
    showToast(`ステータスを更新しました`);
  }
};

// Delete Tip
window.deleteTip = function(tipId) {
  if (confirm('このタレコミを削除しますか？')) {
    tipsState = tipsState.filter(t => t.id !== tipId);
    saveTips();
    renderTipsList();
    showToast('タレコミを削除しました');
  }
};

// Copy as Markdown for Wiki
window.copyAsMarkdown = function(tipId) {
  const tip = tipsState.find(t => t.id === tipId);
  if (!tip) return;

  const date = new Date(tip.createdAt).toISOString().split('T')[0];
  const cat = CATEGORIES[tip.category] ? CATEGORIES[tip.category].label : tip.category;

  const md = `### ${tip.title}
- **カテゴリ**: ${cat}
- **対象**: ${tip.school} (${tip.course}) / ${tip.campus}
- **提供者**: ${tip.creditConsent ? tip.nickname : '匿名生徒'} (${date})
- **内容**:
  ${tip.content.split('\n').map(l => `  ${l}`).join('\n')}
${tip.details ? `- **補足**: ${tip.details}\n` : ''}${tip.tags.length ? `- **タグ**: ${tip.tags.map(t => `#${t}`).join(' ')}\n` : ''}`;

  navigator.clipboard.writeText(md).then(() => {
    showToast('Wiki用Markdownをクリップボードにコピーしました');
  }).catch(() => {
    prompt('以下のMarkdownをコピーしてください:', md);
  });
};

// Copy as Wikitext
window.copyAsWikitext = function(tipId) {
  const tip = tipsState.find(t => t.id === tipId);
  if (!tip) return;

  const date = new Date(tip.createdAt).toLocaleDateString('ja-JP');
  const cat = CATEGORIES[tip.category] ? CATEGORIES[tip.category].label : tip.category;

  const text = `== ${tip.title} ==
* カテゴリ: ${cat}
* 対象: ${tip.school} ${tip.campus} (${tip.course})
* 提供日: ${date} (${tip.creditConsent ? tip.nickname : '匿名'})

${tip.content}

${tip.details ? `【補足・時期】\n${tip.details}` : ''}`;

  navigator.clipboard.writeText(text).then(() => {
    showToast('整形テキストをクリップボードにコピーしました');
  }).catch(() => {
    prompt('以下のテキストをコピーしてください:', text);
  });
};

// Image Modal Preview
window.openImageModal = function(imageUrl) {
  const modal = document.getElementById('image-viewer-modal');
  const modalImg = document.getElementById('modal-expanded-image');
  if (modal && modalImg) {
    modalImg.src = imageUrl;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
};

window.closeImageModal = function() {
  const modal = document.getElementById('image-viewer-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
};

// Success Modal
function showSuccessModal(tip) {
  const modal = document.getElementById('success-modal');
  const titleSpan = document.getElementById('success-modal-title');
  if (modal && titleSpan) {
    titleSpan.innerText = tip.title;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

window.closeSuccessModal = function() {
  const modal = document.getElementById('success-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
};

// Toast Notification - Sharp & Monospace Accent
function showToast(message) {
  const existing = document.getElementById('app-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'app-toast';
  toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-2.5 rounded-md shadow-xl flex items-center gap-2 text-xs font-medium z-50 toast-anim border border-slate-700';
  toast.innerHTML = `<i data-lucide="check" class="w-3.5 h-3.5 text-blue-400"></i> ${escapeHtml(message)}`;
  document.body.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.2s ease';
    setTimeout(() => toast.remove(), 200);
  }, 2400);
}

// Export JSON
function exportTipsJSON() {
  const blob = new Blob([JSON.stringify(tipsState, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nhigh_wiki_tips_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('JSONファイルを保存しました');
}

// Export CSV
function exportTipsCSV() {
  const header = ['ID', '学校', 'コース', 'キャンパス', 'カテゴリ', 'タイトル', '本文', '補足', 'タグ', 'ニックネーム', '記名掲載', 'ステータス', '投稿日時'];
  const rows = tipsState.map(t => [
    t.id,
    t.school,
    t.course,
    t.campus,
    CATEGORIES[t.category] ? CATEGORIES[t.category].label : t.category,
    `"${(t.title || '').replace(/"/g, '""')}"`,
    `"${(t.content || '').replace(/"/g, '""')}"`,
    `"${(t.details || '').replace(/"/g, '""')}"`,
    `"${(t.tags || []).join(', ')}"`,
    `"${(t.nickname || '').replace(/"/g, '""')}"`,
    t.creditConsent ? 'OK' : '不可',
    t.status,
    t.createdAt
  ]);

  const csvContent = '\uFEFF' + [header.join(','), ...rows.map(r => r.join(','))].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nhigh_wiki_tips_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('CSVファイルを保存しました');
}

// Import JSON
function handleImportJSON(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const imported = JSON.parse(event.target.result);
      if (Array.isArray(imported)) {
        tipsState = [...imported, ...tipsState.filter(t => !imported.some(i => i.id === t.id))];
        saveTips();
        renderTipsList();
        showToast(`${imported.length} 件のデータをインポートしました`);
      } else {
        alert('無効なJSONフォーマットです。配列形式のデータを選択してください。');
      }
    } catch (err) {
      alert('JSONの解析に失敗しました: ' + err.message);
    }
  };
  reader.readAsText(file);
}

// Settings Tab Rendering
function renderSettingsTab() {
  const webhookInput = document.getElementById('setting-webhook-url');
  const wikiUrlInput = document.getElementById('setting-wiki-url');
  const wikiNameInput = document.getElementById('setting-wiki-name');

  if (webhookInput) webhookInput.value = settingsState.discordWebhookUrl || '';
  if (wikiUrlInput) wikiUrlInput.value = settingsState.wikiUrl || '';
  if (wikiNameInput) wikiNameInput.value = settingsState.wikiName || '';
}

// Utility: HTML Escape
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Render Entire App
function renderApp() {
  renderWantedList();
  renderTipsList();
}
