/************************************************
 ✅ 本週聯盟班表顯示設定
************************************************/

const WEEKLY_SCHEDULE_CONFIG = {
  mode: 'LIMIT',
  tournaments: [
    '2026-BBT聯盟',
    '2026-BBT聯盟-育成組'
  ]
};

/*********************************************************
 ✅ 賽事選項顯示設定
*********************************************************/

const JUDGE_TOURNAMENT_CONFIG = {
  mode: 'LIMIT',
  tournaments: [
    '2026-BBT聯盟',
    '2026-BBT聯盟-育成組'
  ]
};

const RECORD_TOURNAMENT_CONFIG = {
  mode: 'LIMIT',
  tournaments: [
    '2026-BBT聯盟'
  ]
};

/*********************************************************
 ✅ 報名開放設定
*********************************************************/

const JUDGE_SIGNUP_CONFIG = {
  mode: 'LIMIT',
  tournaments: [
    '2026-BBT聯盟',
    '2026-BBT聯盟-育成組'
  ]
};

const RECORD_SIGNUP_CONFIG = {
  mode: 'LIMIT',
  tournaments: [
    '2026-BBT聯盟'
  ]
};

function getTournamentConfig(){
  const isRecordPage = document.body.classList.contains('page-record');
  return isRecordPage ? RECORD_TOURNAMENT_CONFIG : JUDGE_TOURNAMENT_CONFIG;
}

/*********************************************************
 ✅ category 顏色系統（5色制）
*********************************************************/

const CATEGORY_COLOR_MAP = {
  '大聯盟': 'card-mlb',
  '小聯盟': 'card-minor',
  '週六育成': 'card-training'
};

const CATEGORY_FALLBACK = [
  'card-extra-1',
  'card-extra-2'
];

function getCategoryClass(category){
  if (!category) return '';

  for (let key in CATEGORY_COLOR_MAP){
    if (category.indexOf(key) === 0){
      return CATEGORY_COLOR_MAP[key];
    }
  }

  if (!window.__catPool){
    window.__catPool = {};
  }

  if (!window.__catPool[category]){
    const keys = Object.keys(window.__catPool);
    const idx = keys.length;
    window.__catPool[category] = CATEGORY_FALLBACK[idx % CATEGORY_FALLBACK.length];
  }

  return window.__catPool[category];
}

/*********************************************************
 ✅ 共用賽事狀態（桌機／手機唯一來源）
*********************************************************/
function getGameStatusMeta(g){
  const rawNum = Number(g?.status ?? 0);
  const candidates = [
    g?.game_status,
    g?.match_status,
    g?.status_text,
    g?.hold_status,
    g?.status
  ];

  for (const raw of candidates){
    if (raw === null || raw === undefined) continue;
    const s = String(raw).trim();
    if (!s) continue;
    const low = s.toLowerCase();

    if (/^(normal|open|scheduled|default)$/.test(low) || s === '正常') continue;
    if (rawNum === 1 || /^(hold|postpone|postponed|delay|delayed|rain)$/.test(low) || /延賽|保留|順延/.test(s)){
      return { code: 1, text: '延賽', cls: 'st-postpone', cardClass: 'postponed', type: 'warning', icon: '📆', locked: true };
    }
    if (rawNum === 2 || /^(suspend|suspended|stop|stopped|pause|paused)$/.test(low) || /停賽|中斷/.test(s)){
      return { code: 2, text: '停賽', cls: 'st-stop', cardClass: 'stopped', type: 'danger', icon: '🛑', locked: true };
    }
    if (rawNum === 4 || /^(finish|finished|done|completed|end|ended)$/.test(low) || /完賽|結束/.test(s)){
      return { code: 4, text: '已完賽', cls: 'st-done', cardClass: 'locked', type: 'lock', icon: '🔒', locked: true };
    }
    if (/^(cancel|canceled|cancelled|void)$/.test(low) || /取消/.test(s)){
      return { code: 5, text: '已取消', cls: 'st-cancel', cardClass: 'locked', type: 'danger', icon: '⛔', locked: true };
    }
    if (/^(live|playing|ingame)$/.test(low) || /進行|開打/.test(s)){
      return { code: 6, text: '進行中', cls: 'st-live', cardClass: '', type: 'warning', icon: '🔴', locked: false };
    }
    if (/^(closed|expired|locked)$/.test(low) || /截止/.test(s)){
      return { code: 7, text: '已截止', cls: 'st-closed', cardClass: 'locked', type: 'lock', icon: '🔒', locked: true };
    }
    if (/^(upcoming|pending|not_started)$/.test(low) || /未開賽/.test(s)){
      return { code: 8, text: '未開賽', cls: 'st-upcoming', cardClass: '', type: 'info', icon: '🕒', locked: false };
    }
  }

  return { code: 0, text: '', cls: '', cardClass: '', type: 'success', icon: '✅', locked: false };
}

function renderGameStatusBadge(g){
  const m = getGameStatusMeta(g);
  if (!m.text) return '';
  const esc = typeof escapeHtml === 'function'
    ? escapeHtml
    : (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return '<span class="game-status-badge ' + m.cls + '">' + esc(m.text) + '</span>';
}

/*********************************************************
 ✅ 共用資訊
*********************************************************/
function buildCardMeta(g){
  const judgeRoles = getJudgeRoles(g);
  const assigned = judgeRoles.filter(r => g.judges?.[r]).length;
  const required = judgeRoles.length;
  const missing = judgeRoles.filter(r => !g.judges?.[r]);

  return {
    assigned: assigned,
    required: required,
    missingCount: missing.length,
    missingRoles: missing
  };
}

/*********************************************************
 ✅ 狀態引擎
*********************************************************/
function buildCardStatus(g){
  const session = getSession
    ? getSession()
    : JSON.parse(localStorage.getItem('session_user') || '{}');

  const conflictInfo = checkConflictFront(g, __GAME_CACHE, session);
  const otherGame = getOtherGameSameDay(g);

  if (otherGame){
    return { type: 'warning', icon: '⚠️', text: '本日已有其他勤務' };
  }

  if (conflictInfo?.conflict){
    return { type: 'danger', icon: '⛔', text: '時間衝突' };
  }

  const meta = getGameStatusMeta(g);
  if (meta.code !== 0){
    return { type: meta.type, icon: meta.icon, text: meta.text };
  }

  return { type: 'success', icon: '✅', text: '可報名' };
}

/*********************************************************
 ✅ 人員清單
*********************************************************/
function buildDutyList(g, type){
  let html = '';

  const session = (typeof getSession === 'function')
    ? getSession()
    : JSON.parse(localStorage.getItem('session_user') || '{}');

  const isPast = isPastGame(g.date);
  const s = Number(g.status || 0);
  const canCancelByStatus = !isPast && ![1, 2, 4].includes(s);

  if (type === 'record'){
    const roles = [
      ['REC_MAIN', '紀錄'],
      ['REC_TRAINEE', '見習'],
      ['REC_VIDEO', '影像']
    ];

    roles.forEach(function(item){
      const role = item[0];
      const label = item[1];
      const slot = g.records?.[role];
      const name = safeName(slot);

      if (name){
        const isMe = isMySlot(slot, session);
        const cancelBtn = (isMe && canCancelByStatus)
          ? '<span class="duty-cancel" onclick="event.stopPropagation();handleSlotClick(\'' + g.game_id + '\',\'' + role + '\')">✕</span>'
          : '';

        html += '<span class="duty-badge ' + (isMe ? 'me' : '') + '">' + label + '：' + name + cancelBtn + '</span>';
        return;
      }

      if (g.my_position){
        html += '<span class="duty-badge waiting">' + label + '：待位</span>';
        return;
      }

      html += '<span class="duty-badge signup" onclick="handleSlotClick(\'' + g.game_id + '\',\'' + role + '\')">' + label + '：<span class="duty-signup">＋</span></span>';
    });

    return html;
  }

  const roles = getJudgeRoles(g);

  roles.forEach(function(role){
    const slot = g.judges?.[role];
    const name = safeName(slot);

    if (name){
      const isMe = isMySlot(slot, session);
      const cancelBtn = (isMe && canCancelByStatus)
        ? '<span class="duty-cancel" onclick="event.stopPropagation();handleSlotClick(\'' + g.game_id + '\',\'' + role + '\')">✕</span>'
        : '';

      html += '<span class="duty-badge ' + (isMe ? 'me' : '') + '">' + roleMap(role) + '：' + name + cancelBtn + '</span>';
      return;
    }

    if (g.my_position){
      html += '<span class="duty-badge waiting">' + roleMap(role) + '：待位</span>';
      return;
    }

    html += '<span class="duty-badge signup" onclick="handleSlotClick(\'' + g.game_id + '\',\'' + role + '\')">' + roleMap(role) + '</span>';
  });

  return html;
}

/*********************************************************
 ✅ 班表主卡片（唯一UI）
*********************************************************/
function renderGameCard(g, opt){
  opt = opt || {};
  const s = Number(g.status || 0);
  if (s === 3) return '';

  const session = opt.session
    || (typeof getSession === 'function'
      ? getSession()
      : JSON.parse(localStorage.getItem('session_user') || '{}'));

  let type = opt.type;
  if (!type){
    type = document.body.classList.contains('page-record') ? 'record' : 'judge';
  }

  const isRecordPage = (type === 'record');
  const isPast = isPastGame(g.date);
  const judgeRoles = getJudgeRoles(g);
  const recordRoles = [
    ['REC_MAIN', '紀錄'],
    ['REC_TRAINEE', '見習'],
    ['REC_VIDEO', '影像']
  ];

  const conflictInfo = checkConflictFront(g, __GAME_CACHE, session);
  const conflict = conflictInfo.conflict;
  const teamConflict = isMyTeamConflict(g, session);
  const statusMeta = getGameStatusMeta(g);
  const catClass = getCategoryClass(g.category);
  const dutyList = buildDutyList(g, type);

  const headerHtml =
    '<div class="game-header">' +
      '<div class="game-header-top">' +
        '<div class="game-tags">' +
          '<span class="tag-category">' + (g.category || '') + '</span>' +
          '<span class="tag-location">📍 ' + (g.field || '') + ' ｜ ' + g.game_code + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';

  let statusBanner = '';
  if (s === 1) statusBanner = '<div class="row-warning">延賽</div>';
  if (s === 2) statusBanner = '<div class="row-warning">停賽</div>';
  if (s === 4) statusBanner = '<div class="status-badge completed">已完賽</div>';

  const remain = isRecordPage
    ? recordRoles.filter(function(item){ return !safeName(g.records?.[item[0]]); }).length
    : judgeRoles.filter(function(role){ return !safeName(g.judges?.[role]); }).length;

  const slotStatusText = conflict
    ? '⚠️ 您已安排其它場次'
    : teamConflict
      ? '⚠️ 不可報名自己母隊'
      : g.my_position
        ? '✅ 已報名'
        : remain === 0
          ? '✅ 已額滿'
          : '🟢 還缺 ' + remain + ' 人';

  let warningHtml = '';
  const otherGame = getOtherGameSameDay(g);
  if (otherGame){
    warningHtml =
      '<div class="row-warning">⚠️ 本日已有其他勤務' +
        '<div class="sub">' + otherGame.game.game_code + ' ' + getTime(otherGame.game) + ' ｜' + otherGame.game.field + ' ｜' + roleTextMap(otherGame.role) + '</div>' +
      '</div>';
  } else if (conflict && !isPast){
    const ref = conflictInfo.ref;
    warningHtml =
      '<div class="row-warning">⚠️ 時間衝突（本日已有其他場次）' +
        '<div class="sub">' + ref.game_code + ' ' + getTime(ref) + ' ｜' + ref.field + (conflictInfo.isSameField ? '（同場地 +10mins）' : '（跨場地 +60mins）') + '</div>' +
      '</div>';
  }

  return (
    '<div class="game-card ' + catClass + ' ' + (isPast ? 'expired-card' : '') + ' ' + statusMeta.cardClass + ' ' + ((s === 4 || teamConflict) ? 'locked' : '') + '" id="game-' + g.game_id + '" data-type="' + type + '">' +
      (teamConflict ? '<div class="row-warning">⚠️ 不可報名自己母隊的比賽</div>' : '') +
      headerHtml +
      '<div class="card-match">' +
        '<div class="match-team away">' + g.away_team + '</div>' +
        '<div class="match-center"><div class="match-time">' + getTime(g) + '</div></div>' +
        '<div class="match-team home">' + g.home_team + '</div>' +
      '</div>' +
      warningHtml +
      statusBanner +
      '<div class="card-duty-section"><div class="card-duty-list">' + dutyList + '</div></div>' +
      '<div class="slot-status mobile-status-row"><span>' + slotStatusText + '</span>' + renderGameStatusBadge(g) + '</div>' +
    '</div>'
  );
}

/* =========================
 ✅ 不同場提醒
========================= */
function getSameDayOtherFieldGames(g){
  const s = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user') || '{}');
  if (!g || !g.date || !s?.user_id) return [];

  return __GAME_CACHE.filter(function(x){
    if (x.game_id === g.game_id || x.date !== g.date) return false;
    const judgeHit = Object.values(x.judges || {}).some(function(j){ return isMySlot(j, s); });
    const recordHit = Object.values(x.records || {}).some(function(r){ return isMySlot(r, s); });
    if (!judgeHit && !recordHit) return false;
    const t1 = new Date(x.date + ' ' + getTime(x)).getTime();
    const t2 = new Date(g.date + ' ' + getTime(g)).getTime();
    if (Math.abs(t1 - t2) < ((g.duration || 120) * 60000)) return false;
    return x.field !== g.field;
  });
}

/* =========================
 ✅ 同時間另一場（提示用）
========================= */
function toMinutes(t){
  if (!t) return 0;
  const parts = String(t).split(':').map(Number);
  return (parts[0] || 0) * 60 + (parts[1] || 0);
}

function getOtherGameSameDay(g){
  const s = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user') || '{}');
  if (!g || !g.date || !s?.user_id) return null;

  const t = toMinutes(getTime(g));
  for (let i = 0; i < __GAME_CACHE.length; i++){
    const x = __GAME_CACHE[i];
    if (x.game_id === g.game_id || x.date !== g.date) continue;

    let role = null;
    for (const entry of Object.entries(x.judges || {})){
      if (isMySlot(entry[1], s)){ role = entry[0]; break; }
    }
    if (!role){
      for (const entry of Object.entries(x.records || {})){
        if (isMySlot(entry[1], s)){ role = entry[0]; break; }
      }
    }
    if (!role) continue;
    if (Math.abs(toMinutes(getTime(x)) - t) > 5) continue;
    return { game: x, role: role };
  }
  return null;
}

function renderMobileJudge(list, session){
  const root = document.getElementById('mobileView');
  if (!root) return;
  root.innerHTML = list.map(function(g){ return renderGameCard(g, { type: 'judge', session: session }); }).join('');
}

function renderMobileRecord(list, session){
  const root = document.getElementById('mobileView');
  if (!root) return;
  root.innerHTML = list.map(function(g){ return renderGameCard(g, { type: 'record', session: session }); }).join('');
}

function highlight(name, session){
  if (!name) return '';
  if (session && name === session.name){
    return '<span style="background:#dbeafe;color:#1d4ed8;padding:3px 6px;border-radius:6px;">' + name + '</span>';
  }
  return '<span style="white-space:nowrap;">' + name + '</span>';
}

function handleSlotClick(gid, role){
  const gidNum = Number(gid);
  const g = __GAME_CACHE.find(function(x){ return Number(x.game_id) === gidNum; });
  if (!g) return;

  const s = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user') || '{}');
  if (!s || !s.user_id) return;

  const isRecord = role.indexOf('REC') === 0;
  const slot = isRecord ? g.records?.[role] : g.judges?.[role];
  const isMe = isMySlot(slot, s);

  if (isMe){
    if (isRecord) cancelRecord(g, role);
    else cancelJudge(g, role);
    return;
  }

  const err = validateSignup(g, role);
  if (err){
    showToast(err, 'error');
    return;
  }

  if (isRecord) signupRecord(g, role);
  else signupJudge(g, role);
}

function signupJudge(g, role){
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');
  const el = document.getElementById('game-' + g.game_id);
  if (el) el.classList.add('loading');
  showToast('📨 報名送出中...');

  callApi({
    action: 'judgeSignupByGames',
    user_id: s.user_id,
    games_with_position: g.game_id + ':' + role
  }, function(res){
    if (el) el.classList.remove('loading');
    if (!res || res.result === 'timeout'){
      showToast('⏳ 系統忙碌中，正在確認報名結果...', 'error');
      setTimeout(loadGames, 3000);
      return;
    }
    if (res.result === 'busy'){
      showToast('⏳ 目前有其他人正在報名此位置', 'error');
      setTimeout(loadGames, 1000);
      return;
    }
    if (res.result === 'occupied'){
      showToast(res.message, 'error');
      setTimeout(loadGames, 3000);
      return;
    }
    if (res.result !== 'ok'){
      showToast(res.message || '報名失敗', 'error');
      return;
    }
    g.judges = g.judges || {};
    g.judges[role] = { user_id: s.user_id, name: s.name };
    g.my_position = role;
    updateAffectedCards(g);
    showToast('✅ 已成功報名 ' + roleMap(role), 'success');
    setTimeout(loadGames, 2500);
  });
}

function signupRecord(g, role){
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');
  const el = document.getElementById('game-' + g.game_id);
  if (el) el.classList.add('loading');
  showToast('📨 報名送出中...');

  callApi({
    action: 'recordSignup',
    game_id: g.game_id,
    user_id: s.user_id,
    record_role: role
  }, function(res){
    if (el) el.classList.remove('loading');
    if (!res || res.result === 'timeout'){
      showToast('⏳ 系統忙碌中，正在確認報名結果...', 'error');
      setTimeout(loadGames, 3000);
      return;
    }
    if (res.result === 'busy'){
      showToast('⏳ 目前有其他人正在報名此位置', 'error');
      setTimeout(loadGames, 1000);
      return;
    }
    if (res.result === 'occupied'){
      showToast(res.message, 'error');
      setTimeout(loadGames, 3000);
      return;
    }
    if (res.result !== 'ok'){
      showToast(res.message || '報名失敗', 'error');
      return;
    }
    g.records = g.records || {};
    g.records[role] = { user_id: s.user_id, name: s.name };
    g.my_position = role;
    updateAffectedCards(g);
    showToast('✅ 已成功報名 ' + roleTextMap(role), 'success');
    setTimeout(loadGames, 2500);
  });
}

function cancelJudge(g, role){
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');
  const el = document.getElementById('game-' + g.game_id);
  if (el) el.classList.add('loading');
  showToast('取消中...');

  callApi({
    action: 'cancelJudgeSignup',
    user_id: s.user_id,
    game_id: g.game_id,
    role: role
  }, function(res){
    if (el) el.classList.remove('loading');
    if (res && res.result === 'ok'){
      if (g.judges) g.judges[role] = null;
      g.my_position = '';
      g.my_signup_id = '';
      updateAffectedCards(g);
      showToast('✅ 已取消', 'success');
    } else {
      showToast(res?.message || '取消失敗', 'error');
    }
  });
}

function cancelRecord(g, role){
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');
  const el = document.getElementById('game-' + g.game_id);
  if (el) el.classList.add('loading');
  showToast('取消中...');

  callApi({
    action: 'cancelRecordSignup',
    game_id: g.game_id,
    user_id: s.user_id,
    record_role: role
  }, function(res){
    if (el) el.classList.remove('loading');
    if (res && res.result === 'ok'){
      if (g.records) g.records[role] = null;
      g.my_position = '';
      updateAffectedCards(g);
      showToast('✅ 已取消', 'success');
    } else {
      showToast('取消失敗', 'error');
    }
  });
}

let __GAME_CACHE = [];
function setGameCache(list){ __GAME_CACHE = list; }

function isMyTeamConflict(game, session){
  if (!game || !session) return false;
  const userTeam = (game.user_team || session.team || '').trim();
  if (!userTeam) return false;
  const home = (game.home_team || '').trim();
  const away = (game.away_team || '').trim();
  return userTeam === home || userTeam === away;
}

function validateSignup(targetGame, role){
  if (isMyTeamConflict(targetGame, getSession())) return '❌ 不可報名自己母隊的比賽';
  const isRecord = role.indexOf('REC') === 0;

  if (targetGame.my_position){
    if (targetGame.my_position === role) return '';
    if (targetGame.my_position.indexOf('REC') !== 0) return '❌ 同一場裁判只能一個角色，且不能兼紀錄';
    if (!isRecord) return '❌ 已報名紀錄，不可再擔任裁判';
  }

  const occupied = (targetGame.judges && targetGame.judges[role]) || (targetGame.records && targetGame.records[role]);
  if (occupied && targetGame.my_position !== role) return '❌ 該位置已有人';

  for (let i = 0; i < __GAME_CACHE.length; i++){
    const g = __GAME_CACHE[i];
    if (!g.my_position || g.game_id === targetGame.game_id || g.date !== targetGame.date) continue;
    if (Math.abs(toMinutes(getTime(targetGame)) - toMinutes(getTime(g))) < 5) return '❌ 同時間已有其他場次';
  }
  return '';
}

let __toastTimer = null;
function showToast(msg, type){
  type = type || 'normal';
  let el = document.getElementById('_toast');
  if (!el){
    el = document.createElement('div');
    el.id = '_toast';
    document.body.appendChild(el);
  }
  if (__toastTimer) clearTimeout(__toastTimer);
  let bg = '#374151';
  if (type === 'error') bg = '#dc2626';
  if (type === 'success') bg = '#16a34a';
  el.innerHTML = msg;
  el.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);background:' + bg + ';color:#fff;padding:14px 22px;border-radius:10px;font-size:15px;font-weight:700;z-index:99999;opacity:1;transition:.25s;max-width:90%;box-shadow:0 4px 20px rgba(0,0,0,.25);';
  __toastTimer = setTimeout(function(){ el.style.opacity = 0; }, type === 'error' ? 8000 : 3000);
}

function getTime(g){
  if (!g) return '';
  if (typeof g.time === 'string' && g.time.indexOf(':') !== -1) return g.time;
  if (g.time_range) return String(g.time_range).substring(0, 5);
  return '';
}

function isPastGame(dateStr){
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date((dateStr || '').replace(/\//g, '-'));
  d.setHours(0, 0, 0, 0);
  return d < today;
}

function formatDateTW(dateStr){
  if (!dateStr) return '';
  const d = new Date(dateStr.replace(/\//g, '-'));
  const w = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
  return (d.getMonth() + 1) + '/' + d.getDate() + '(' + w + ')';
}

function canSignup(g){ return Boolean(g) && !isPastGame(g.date); }

function getJudgeRoles(g){
  const count = Number(g.umpire_count) || Number(g.need_count) || 0;
  if (count === 0) return [];
  if (count === 1) return ['PU'];
  if (count === 2) return ['PU', 'U1'];
  if (count === 3) return ['PU', 'U1', 'U3'];
  return ['PU', 'U1', 'U2', 'U3'];
}

function roleMap(r){ return ({ PU: '主審', U1: '一壘', U2: '二壘', U3: '三壘' })[r] || r; }

function updateAffectedCards(targetGame){
  if (!targetGame) return;
  const t1 = toMinutes(getTime(targetGame));
  __GAME_CACHE.forEach(function(g){
    if (g.date !== targetGame.date) return;
    if (Math.abs(t1 - toMinutes(getTime(g))) > 5) return;
    updateGameCard(g);
  });
}

function safeName(slot){
  if (!slot) return '';
  return typeof slot === 'string' ? slot : (slot.name || '');
}

function updateGameCard(g){
  const el = document.getElementById('game-' + g.game_id);
  if (!el) return;
  const type = el.dataset.type || 'record';
  const session = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user') || '{}');
  el.insertAdjacentHTML('afterend', renderGameCard(g, { type: type, session: session }));
  el.remove();
}

function isMySlot(slot, session){
  if (!slot || !session) return false;
  if (typeof slot === 'object'){
    if (slot.user_id) return String(slot.user_id) === String(session.user_id);
    if (slot.name) return slot.name === session.name;
  }
  return typeof slot === 'string' && slot === session.name;
}

function roleTextMap(role){
  return ({
    PU: '主審', U1: '一壘審', U2: '二壘審', U3: '三壘審',
    REC_MAIN: '紀錄員', REC_TRAINEE: '見習紀錄員', REC_VIDEO: '影像紀錄員'
  })[role] || role;
}

function checkConflictFront(game, allGames, session){
  if (!game || !allGames || !session) return { conflict: false };
  const t1 = toMinutes(getTime(game));
  for (let i = 0; i < allGames.length; i++){
    const g = allGames[i];
    if (g.game_id === game.game_id || g.date !== game.date) continue;
    let hasMyDuty = false;
    Object.values(g.judges || {}).forEach(function(j){ if (isMySlot(j, session)) hasMyDuty = true; });
    Object.values(g.records || {}).forEach(function(r){ if (isMySlot(r, session)) hasMyDuty = true; });
    if (!hasMyDuty) continue;
    const diff = Math.abs(t1 - toMinutes(getTime(g)));
    const sameField = String(g.field || '') === String(game.field || '');
    if (diff <= (sameField ? 10 : 60)) return { conflict: true, ref: g, isSameField: sameField };
  }
  return { conflict: false };
}

function buildTournamentSelector(){
  const area = document.getElementById('tournamentFilterArea');
  if (!area) return;
  const pageTitle = document.body.classList.contains('page-record') ? '📝 紀錄員班表' : '⚾ 裁判班表';
  const cfg = getTournamentConfig();
  let tournaments = Array.from(new Set(allGames.map(function(g){ return String(g.tournament || '').trim(); }).filter(Boolean))).sort();
  if (cfg.mode === 'LIMIT' && cfg.tournaments && cfg.tournaments.length){
    tournaments = tournaments.filter(function(t){ return cfg.tournaments.indexOf(t) !== -1; });
  }
  const savedTournament = localStorage.getItem('currentTournament') || '';

  if (tournaments.length === 0){
    currentTournament = '';
    area.innerHTML = '<div class="toolbar-card"><div class="toolbar-title">' + pageTitle + '</div><div class="toolbar-empty">目前無開放賽事</div></div>';
    return;
  }
  if (tournaments.length === 1){
    currentTournament = tournaments[0];
    localStorage.setItem('currentTournament', currentTournament);
    area.innerHTML = '<div class="toolbar-card"><div class="toolbar-title">' + pageTitle + '</div><div class="toolbar-single-tournament">🏆 ' + currentTournament + '</div></div>';
    return;
  }
  currentTournament = (savedTournament && tournaments.indexOf(savedTournament) !== -1) ? savedTournament : '';
  const optionsHtml = tournaments.map(function(t){
    return '<option value="' + t + '"' + (t === currentTournament ? ' selected' : '') + '>' + t + '</option>';
  }).join('');
  area.innerHTML =
    '<div class="toolbar-card">' +
      '<div class="toolbar-title">' + pageTitle + '</div>' +
      '<select id="tournamentFilter" class="toolbar-select" onchange="currentTournament=this.value;localStorage.setItem(\'currentTournament\',currentTournament);render();">' +
        '<option value="">請選擇賽事</option>' + optionsHtml +
      '</select>' +
    '</div>';
}

window.currentMonth = null;
window.isFullYear = true;

function initMonthTabsCommon(options){
  options = options || {};
  const containerId = options.containerId || 'month-tabs';
  const gamesList = options.games || [];
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  const allBtn = document.createElement('div');
  allBtn.className = 'month-tab active';
  allBtn.textContent = '📊 全年';
  allBtn.onclick = function(){
    window.currentMonth = null;
    window.isFullYear = true;
    setActiveTab(allBtn);
    render();
  };
  container.appendChild(allBtn);

  const months = Array.from(new Set(
    gamesList.filter(function(g){ return g.date; }).map(function(g){
      return new Date(String(g.date).replace(/\//g, '-')).getMonth() + 1;
    })
  )).sort(function(a, b){ return a - b; });

  months.forEach(function(month){
    const btn = document.createElement('div');
    btn.className = 'month-tab';
    btn.textContent = month + '月';
    btn.onclick = function(){
      window.currentMonth = month;
      window.isFullYear = false;
      setActiveTab(btn);
      render();
    };
    container.appendChild(btn);
  });
}

function loadGamesCommon(options){
  options = options || {};
  const action = options.action;
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');
  showToast('載入賽事資料中...');

  callApi({ action: action, user_id: s.user_id || '' }, function(res){
    if (!res || res.result !== 'ok'){
      showToast(res?.message || '無法取得賽事資料');
      return;
    }

    allGames = (res.games || []).map(safeMerge);
    games = allGames;
    buildTournamentSelector();

    allGames.forEach(function(g){
      g.my_position = '';
      if (g.judges){
        for (const entry of Object.entries(g.judges)){
          if (isMySlot(entry[1], s)){ g.my_position = entry[0]; return; }
        }
      }
      if (g.records){
        for (const entry of Object.entries(g.records)){
          const slot = entry[1];
          const slotUserId = String(slot?.user_id || '').trim();
          if ((slotUserId && slotUserId === String(s.user_id || '').trim()) || isMySlot(slot, s)){
            g.my_position = entry[0];
            return;
          }
        }
      }
    });

    if (typeof setGameCache === 'function') setGameCache(allGames);
    if (typeof initMonthTabsCommon === 'function') initMonthTabsCommon({ games: allGames });
    render();
  });
}
