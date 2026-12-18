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
  return `<span class="game-status-badge ${m.cls}">${esc(m.text)}</span>`;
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
    assigned,
    required,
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

  if (type === 'record'){
    const roles = [
      ['REC_MAIN', '紀錄'],
      ['REC_TRAINEE', '見習'],
      ['REC_VIDEO', '影像']
    ];

    roles.forEach(([role, label]) => {
      const slot = g.records?.[role];
      const name = safeName(slot);

      if (name){
        const isMe = isMySlot(slot, session);
        html += `
          <span class="duty-badge ${isMe ? 'me' : ''}">
            ${label}：${name}${
              isMe && !isPast && ![1, 2, 4].includes(s)
                ? `<span class="duty-cancel" onclick="event.stopPropagation();handleSlotClick('${g.game_id}','${role}')">✕</span>`
                : ''
            }
          </span>
        `;
        return;
      }

      if (g.my_position){
        html += `<span class="duty-badge waiting">${label}：待位</span>`;
        return;
      }

      html += `
        <span class="duty-badge signup" onclick="handleSlotClick('${g.game_id}','${role}')">
          ${label}：<span class="duty-signup">＋</span>
        </span>
      `;
    });

    return html;
  }

  const roles = getJudgeRoles(g);

  roles.forEach(role => {
    const slot = g.judges?.[role];
    const name = safeName(slot);

    if (name){
      const isMe = isMySlot(slot, session);
      html += `
        <span class="duty-badge ${isMe ? 'me' : ''}">
          ${roleMap(role)}：${name}${
            isMe && !isPast && ![1, 2, 4].includes(s)
              ? `<span class="duty-cancel" onclick="event.stopPropagation();handleSlotClick('${g.game_id}','${role}')">✕</span>`
              : ''
          }
        </span>
      `;
      return;
    }

    if (g.my_position){
      html += `<span class="duty-badge waiting">${roleMap(role)}：待位</span>`;
      return;
    }

    html += `
      <span class="duty-badge signup" onclick="handleSlotClick('${g.game_id}','${role}')">
        ${roleMap(role)}
      </span>
    `;
  });

  return html;
}

/*********************************************************
 ✅ 班表主卡片（唯一UI）
*********************************************************/
function renderGameCard(g, opt = {}){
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

  const headerHtml = `
    <div class="game-header">
      <div class="game-header-top">
        <div class="game-tags">
          <span class="tag-category">${g.category || ''}</span>
          <span class="tag-location">📍 ${g.field \vert{}\vert{} ''} ｜${g.game_code}</span>
        </div>
      </div>
    </div>
  `;

  let statusBanner = '';
  if (s === 1) statusBanner = '<div class="row-warning">延賽</div>';
  if (s === 2) statusBanner = '<div class="row-warning">停賽</div>';
  if (s === 4) statusBanner = '<div class="status-badge completed">已完賽</div>';

  const remain = isRecordPage
    ? recordRoles.filter(([role]) => !safeName(g.records?.[role])).length
    : judgeRoles.filter(role => !safeName(g.judges?.[role])).length;

  const slotStatusText = conflict
    ? '⚠️ 您已安排其它場次'
    : teamConflict
      ? '⚠️ 不可報名自己母隊'
      : g.my_position
        ? '✅ 已報名'
        : remain === 0
          ? '✅ 已額滿'
          : `🟢 還缺 ${remain} 人`;

  return `
    <div class="game-card
      ${catClass}${isPast ? 'expired-card' : ''}
      ${statusMeta.cardClass}${s === 4 || teamConflict ? 'locked' : ''}
    "
    id="game-${g.game_id}"
    data-type="${type}">

      ${teamConflict ? `<div class="row-warning">⚠️ 不可報名自己母隊的比賽</div>` : ''}
      ${headerHtml}

      <div class="card-match">
        <div class="match-team away">${g.away_team}</div>
        <div class="match-center">
          <div class="match-time">${getTime(g)}</div>
        </div>
        <div class="match-team home">${g.home_team}</div>
      </div>

      ${(() => {
        const otherGame = getOtherGameSameDay(g);
        if (otherGame){
          return `
            <div class="row-warning">
              ⚠️ 本日已有其他勤務
              <div class="sub">
                ${otherGame.game.game_code}
                ${getTime(otherGame.game)}
                ｜${otherGame.game.field}
                ｜${roleTextMap(otherGame.role)}
              </div>
            </div>
          `;
        }

        if (conflict && !isPast){
          const ref = conflictInfo.ref;
          return `
            <div class="row-warning">
              ⚠️ 時間衝突（本日已有其他場次）
              <div class="sub">
                ${ref.game_code}
                ${getTime(ref)}
                ｜${ref.field}
                ${conflictInfo.isSameField ? '（同場地 +10mins）' : '（跨場地 +60mins）'}
              </div>
            </div>
          `;
        }

        return '';
      })()}

      ${statusBanner}

      <div class="card-duty-section">
        <div class="card-duty-list">${dutyList}</div>
      </div>

      <div class="slot-status mobile-status-row">
        <span>${slotStatusText}</span>${renderGameStatusBadge(g)}
      </div>
    </div>
  `;
}

/* =========================
 ✅ 不同場提醒
========================= */
function getSameDayOtherFieldGames(g){
  const s = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user') || '{}');
  if (!g || !g.date || !s?.user_id) return [];

  return __GAME_CACHE.filter(x => {
    if (x.game_id === g.game_id) return false;
    if (x.date !== g.date) return false;

    const judgeHit = Object.values(x.judges || {}).some(j => isMySlot(j, s));
    const recordHit = Object.values(x.records || {}).some(r => isMySlot(r, s));
    if (!judgeHit && !recordHit) return false;

    const t1 = new Date(x.date + ' ' + getTime(x)).getTime();
    const t2 = new Date(g.date + ' ' + getTime(g)).getTime();
    const overlap = Math.abs(t1 - t2) < ((g.duration || 120) * 60000);
    if (overlap) return false;

    return x.field !== g.field;
  });
}

/* =========================
 ✅ 同時間另一場（提示用）
========================= */
function toMinutes(t){
  if (!t) return 0;
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function getOtherGameSameDay(g){
  const s = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user') || '{}');
  if (!g || !g.date || !s?.user_id) return null;

  const t = toMinutes(getTime(g));

  for (let x of __GAME_CACHE){
    if (x.game_id === g.game_id) continue;
    if (x.date !== g.date) continue;

    let role = null;
    for (let [r, j] of Object.entries(x.judges || {})){
      if (isMySlot(j, s)){
        role = r;
        break;
      }
    }

    if (!role){
      for (let [r, v] of Object.entries(x.records || {})){
        if (isMySlot(v, s)){
          role = r;
          break;
        }
      }
    }

    if (!role) continue;
    const t2 = toMinutes(getTime(x));
    if (Math.abs(t2 - t) > 5) continue;

    return { game: x, role };
  }

  return null;
}

/* =========================
 ✅ 班表：裁判 slot（統一版）
========================= */
function renderJudgeSlots(g, isPast, session){
  const roles = ['PU', 'U1', 'U2', 'U3'];
  const statusMeta = getGameStatusMeta(g);

  return `
    <div class="mobile-pos-labels">
      <div>主審</div>
      <div>一壘</div>
      <div>二壘</div>
      <div>三壘</div>
    </div>

    <div class="mobile-pos-grid">
      ${roles.map(role => {
        const slot = g.judges?.[role];
        const name = safeName(slot);

        if (name){
          const isMe = isMySlot(slot, session);
          if (statusMeta.locked){
            return `<div class="mobile-pos"><span>${statusMeta.text}</span></div>`;
          }

          return `
            <div class="mobile-pos">
              <span class="${isMe ? 'mobile-judge-me' : ''}">${name}</span>
              ${
                isMe && !isPast && !isViewMode
                  ? `<div class="mobile-cancel" onclick="event.stopPropagation(); handleSlotClick('${g.game_id}','${role}')">取消</div>`
                  : ''
              }
            </div>
          `;
        }

        if (isPast) return `<div class="mobile-pos">—</div>`;

        if (g.my_position && g.my_position !== role){
          return `
            <div class="slot waiting">
              <div class="label">${roleMap(role)}</div>
              <div class="name">待位</div>
            </div>
          `;
        }

        if (statusMeta.locked){
          return `<div class="mobile-pos"><span>${statusMeta.text}</span></div>`;
        }

        return `
          <div class="mobile-pos">
            <div class="mobile-pos-btn" onclick="handleSlotClick('${g.game_id}','${role}')">報名</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

/* =========================
 ✅ 班表：紀錄 slot（統一版）
========================= */
function renderRecordSlots(g, isPast, session){
  const teamConflict = isMyTeamConflict(g, session);
  const statusMeta = getGameStatusMeta(g);
  const s = Number(g.status || 0);
  if (s === 3) return '';

  const roles = [
    ['REC_MAIN', '紀錄'],
    ['REC_TRAINEE', '見習'],
    ['REC_VIDEO', '影像']
  ];

  const conflictInfo = checkConflictFront(g, __GAME_CACHE, session);
  const conflict = conflictInfo.conflict;

  return `
    <div class="record-roles">
      ${roles.map(([role, label]) => {
        const slot = g.records?.[role];

        if (slot){
          const isMe = isMySlot(slot, session);
          return `
            <div class="record-role ${isMe ? 'me' : 'other'}">
              ${label}<br>${slot.name}
              ${
                isMe && !isPast && !isViewMode && !statusMeta.locked
                  ? `<div class="cancel-btn" onclick="event.stopPropagation(); handleSlotClick('${g.game_id}','${role}')">取消</div>`
                  : ''
              }
            </div>
          `;
        }

        if (teamConflict || (g.my_position && g.my_position !== role) || conflict){
          let msg = '待位';
          if (teamConflict) msg = '不可報名';
          else if (g.my_position && g.my_position !== role) msg = roleTextMap(g.my_position);
          else if (conflict) msg = conflictInfo.isSameField ? '⏱️' : '🚗';

          return `<div class="record-role other waiting">${label}<br>${msg}</div>`;
        }

        if (!canSignup(g)) return `<div class="record-role other">${label}<br>—</div>`;
        if (statusMeta.locked) return `<div class="record-role other">${label}<br>${statusMeta.text}</div>`;

        return `
          <div class="record-role action" onclick="handleSlotClick('${g.game_id}','${role}')">
            ＋${label}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderMobileJudge(list, session){
  const root = document.getElementById('mobileView');
  root.innerHTML = '';
  list.forEach(g => {
    root.innerHTML += renderGameCard(g, { type: 'judge', session });
  });
}

function renderMobileRecord(list, session){
  const root = document.getElementById('mobileView');
  root.innerHTML = '';
  list.forEach(g => {
    root.innerHTML += renderGameCard(g, { type: 'record', session });
  });
}

function highlight(name, session){
  if (!name) return '';
  if (session && name === session.name){
    return `<span style="background:#dbeafe;color:#1d4ed8;padding:3px 6px;border-radius:6px;">${name}</span>`;
  }
  return `<span style="white-space:nowrap;">${name}</span>`; }  function handleSlotClick(gid, role){ const gidNum = Number(gid); const g = __GAME_CACHE.find(x => Number(x.game_id) === gidNum); if (!g) return;  const s = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user') \vert{}\vert{} '{}'); if (!s \vert{}\vert{} !s.user_id) return;  const isRecord = role.startsWith('REC'); const slot = isRecord ? g.records?.[role] : g.judges?.[role]; const isMe = isMySlot(slot, s);  if (isMe){ if (isRecord) cancelRecord(g, role); else cancelJudge(g, role); return; }  const err = validateSignup(g, role); if (err){ showToast(err, 'error'); return; }  if (isRecord) signupRecord(g, role); else signupJudge(g, role); }  function signupJudge(g, role){ const s = JSON.parse(localStorage.getItem('session_user') \vert{}\vert{} '{}'); const el = document.getElementById(`game-${g.game_id}`);
  if (el) el.classList.add('loading');
  showToast('📨 報名送出中...');

  callApi({
    action: 'judgeSignupByGames',
    user_id: s.user_id,
    games_with_position: `${g.game_id}:${role}`
  }, res => {
    if (el) el.classList.remove('loading');
    if (!res || res.result === 'timeout'){
      showToast('⏳ 系統忙碌中，正在確認報名結果...', 'error');
      setTimeout(() => loadGames(), 3000);
      return;
    }
    if (res.result === 'busy'){
      showToast('⏳ 目前有其他人正在報名此位置', 'error');
      setTimeout(() => loadGames(), 1000);
      return;
    }
    if (res.result === 'occupied'){
      showToast(res.message, 'error');
      setTimeout(() => loadGames(), 3000);
      return;
    }
    if (res.result !== 'ok'){
      showToast(res.message || '報名失敗', 'error');
      return;
    }
    g.judges ||= {};
    g.judges[role] = { user_id: s.user_id, name: s.name };
    g.my_position = role;
    updateAffectedCards(g);
    showToast(`✅ 已成功報名 ${roleMap(role)}`, 'success'); setTimeout(() => loadGames(), 2500); }); }  function signupRecord(g, role){ const s = JSON.parse(localStorage.getItem('session_user') \vert{}\vert{} '{}'); const el = document.getElementById(`game-${g.game_id}`);
  if (el) el.classList.add('loading');
  showToast('📨 報名送出中...');

  callApi({
    action: 'recordSignup',
    game_id: g.game_id,
    user_id: s.user_id,
    record_role: role
  }, res => {
    if (el) el.classList.remove('loading');
    if (!res || res.result === 'timeout'){
      showToast('⏳ 系統忙碌中，正在確認報名結果...', 'error');
      setTimeout(() => loadGames(), 3000);
      return;
    }
    if (res.result === 'busy'){
      showToast('⏳ 目前有其他人正在報名此位置', 'error');
      setTimeout(() => loadGames(), 1000);
      return;
    }
    if (res.result === 'occupied'){
      showToast(res.message, 'error');
      setTimeout(() => loadGames(), 3000);
      return;
    }
    if (res.result !== 'ok'){
      showToast(res.message || '報名失敗', 'error');
      return;
    }
    g.records ||= {};
    g.records[role] = { user_id: s.user_id, name: s.name };
    g.my_position = role;
    updateAffectedCards(g);
    showToast(`✅ 已成功報名 ${roleTextMap(role)}`, 'success'); setTimeout(() => loadGames(), 2500); }); }  function cancelJudge(g, role){ const s = JSON.parse(localStorage.getItem('session_user') \vert{}\vert{} '{}'); const el = document.getElementById(`game-${g.game_id}`);
  if (el) el.classList.add('loading');
  showToast('取消中...');

  callApi({
    action: 'cancelJudgeSignup',
    user_id: s.user_id,
    game_id: g.game_id,
    role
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
  const el = document.getElementById(`game-${g.game_id}`); if (el) el.classList.add('loading'); showToast('取消中...');  callApi({ action: 'cancelRecordSignup', game_id: g.game_id, user_id: s.user_id, record_role: role }, res => { if (el) el.classList.remove('loading'); if (res.result === 'ok'){ if (g.records) g.records[role] = null; g.my_position = ''; updateAffectedCards(g); showToast('✅ 已取消', 'success'); } else { showToast('取消失敗', 'error'); } }); }  function reloadGames(){ if (typeof openMySchedule === 'function') openMySchedule(); if (typeof openWeeklySchedule === 'function') openWeeklySchedule(); if (typeof loadDashboard === 'function') loadDashboard(); }  function renderFromCache(){ const session = getSession(); const list = document.getElementById('my-schedule-list'); if (list) list.innerHTML = __GAME_CACHE.filter(g => g.my_position).map(g => renderGameCard(g, { session })).join(''); const weekly = document.getElementById('weeklyContent'); if (weekly) weekly.innerHTML = __GAME_CACHE.map(g => renderGameCard(g, { session })).join(''); }  let __GAME_CACHE = []; function setGameCache(list){ __GAME_CACHE = list; }  function isTimeConflict(targetGame){ const tStart = new Date(targetGame.date + ' ' + getTime(targetGame)).getTime(); const tEnd = tStart + (targetGame.duration \vert{}\vert{} 120) * 60000; return __GAME_CACHE.some(g => { if (!g.my_position \vert{}\vert{} g.game_id === targetGame.game_id) return false; const gStart = new Date(g.date + ' ' + getTime(g)).getTime(); const gEnd = gStart + (g.duration \vert{}\vert{} 120) * 60000; return (tStart < gEnd && tEnd > gStart); }); }  function isMyTeamConflict(game, session){ if (!game \vert{}\vert{} !session) return false; const userTeam = (game.user_team \vert{}\vert{} session.team \vert{}\vert{} '').trim(); if (!userTeam) return false; const home = (game.home_team \vert{}\vert{} '').trim(); const away = (game.away_team \vert{}\vert{} '').trim(); return (userTeam === home \vert{}\vert{} userTeam === away); }  function validateSignup(targetGame, role){ if (isMyTeamConflict(targetGame, getSession())) return '❌ 不可報名自己母隊的比賽'; const isRecord = role.startsWith('REC');  if (targetGame.my_position){ if (targetGame.my_position === role) return ''; if (!targetGame.my_position.startsWith('REC')) return '❌ 同一場裁判只能一個角色，且不能兼紀錄'; if (!isRecord) return '❌ 已報名紀錄，不可再擔任裁判'; }  const occupied = (targetGame.judges && targetGame.judges[role]) \vert{}\vert{} (targetGame.records && targetGame.records[role]); if (occupied && targetGame.my_position !== role) return '❌ 該位置已有人';  for (let g of __GAME_CACHE){ if (!g.my_position \vert{}\vert{} g.game_id === targetGame.game_id \vert{}\vert{} g.date !== targetGame.date) continue; if (Math.abs(toMinutes(getTime(targetGame)) - toMinutes(getTime(g))) < 5) return '❌ 同時間已有其他場次'; } return ''; }  let __toastTimer = null; function showToast(msg, type = 'normal'){ let el = document.getElementById('_toast'); if (!el){ el = document.createElement('div'); el.id = '_toast'; document.body.appendChild(el); } if (__toastTimer) clearTimeout(__toastTimer); let bg = '#374151'; if (type === 'error') bg = '#dc2626'; if (type === 'success') bg = '#16a34a'; el.innerHTML = msg; el.style.cssText = `position:fixed;top:20px;left:50\%;transform:translateX(-50\%);background:${bg};color:#fff;padding:14px 22px;border-radius:10px;font-size:15px;font-weight:700;z-index:99999;opacity:1;transition:.25s;max-width:90%;box-shadow:0 4px 20px rgba(0,0,0,.25);`;
  __toastTimer = setTimeout(() => { el.style.opacity = 0; }, type === 'error' ? 8000 : 3000);
}

function getTime(g){
  if (!g) return '';
  if (typeof g.time === 'string' && g.time.includes(':')) return g.time;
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
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const w = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
  return `${m}/${day}(${w})`; }  function canSignup(g){ return Boolean(g) && !isPastGame(g.date); }  function getJudgeRoles(g){ const count = Number(g.umpire_count) \vert{}\vert{} Number(g.need_count) \vert{}\vert{} 0; if (count === 0) return []; if (count === 1) return ['PU']; if (count === 2) return ['PU', 'U1']; if (count === 3) return ['PU', 'U1', 'U3']; return ['PU', 'U1', 'U2', 'U3']; }  function roleMap(r){ return { PU: '主審', U1: '一壘', U2: '二壘', U3: '三壘' }[r] \vert{}\vert{} r; }  function reloadCurrentView(){ const now = new Date(); if (window.currentMonth !== null){ if (typeof loadJudgeGamesByMonth === 'function') loadJudgeGamesByMonth(window.currentYear \vert{}\vert{} now.getFullYear(), window.currentMonth); if (typeof loadRecordGamesByMonth === 'function') loadRecordGamesByMonth(window.currentYear \vert{}\vert{} now.getFullYear(), window.currentMonth); } else if (typeof loadGames === 'function'){ loadGames(); } }  function updateAffectedCards(targetGame){ if (!targetGame) return; const t1 = toMinutes(getTime(targetGame)); __GAME_CACHE.forEach(g => { if (g.date !== targetGame.date) return; if (Math.abs(t1 - toMinutes(getTime(g))) > 5) return; updateGameCard(g); }); }  function safeName(slot){ if (!slot) return ''; return typeof slot === 'string' ? slot : (slot.name \vert{}\vert{} ''); }  function updateGameCard(g){ const el = document.getElementById(`game-${g.game_id}`);
  if (!el) return;
  const type = el.dataset.type || 'record';
  const session = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user') || '{}');
  el.insertAdjacentHTML('afterend', renderGameCard(g, { type, session }));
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
  return {
    PU: '主審', U1: '一壘審', U2: '二壘審', U3: '三壘審',
    REC_MAIN: '紀錄員', REC_TRAINEE: '見習紀錄員', REC_VIDEO: '影像紀錄員'
  }[role] || role;
}

function isSameTimeOtherFieldLocked(g){
  const s = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user') || '{}');
  if (!g || !s?.user_id) return false;
  return __GAME_CACHE.some(x => {
    if (x.game_id === g.game_id || x.date !== g.date) return false;
    if (Math.abs(toMinutes(getTime(g)) - toMinutes(getTime(x))) > 5) return false;
    if ((x.field || '') === (g.field || '')) return false;
    return Object.values(x.judges || {}).some(j => isMySlot(j, s))
      || Object.values(x.records || {}).some(r => isMySlot(r, s));
  });
}

function isBeforeThisWeek(dateStr){
  const now = new Date();
  const day = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
  monday.setHours(0, 0, 0, 0);
  const d = new Date(dateStr.replace(/\//g, '-'));
  d.setHours(0, 0, 0, 0);
  return d < monday;
}

function checkConflictFront(game, allGames, session){
  if (!game || !allGames || !session) return { conflict: false };
  const t1 = toMinutes(getTime(game));
  for (const g of allGames){
    if (g.game_id === game.game_id || g.date !== game.date) continue;
    let hasMyDuty = false;
    Object.values(g.judges || {}).forEach(j => { if (isMySlot(j, session)) hasMyDuty = true; });
    Object.values(g.records || {}).forEach(r => { if (isMySlot(r, session)) hasMyDuty = true; });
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
  let tournaments = [...new Set(allGames.map(g => String(g.tournament || '').trim()).filter(Boolean))].sort();
  if (cfg.mode === 'LIMIT' && cfg.tournaments?.length){
    tournaments = tournaments.filter(t => cfg.tournaments.includes(t));
  }
  const savedTournament = localStorage.getItem('currentTournament') || '';

  if (tournaments.length === 0){
    currentTournament = '';
    area.innerHTML = `<div class="toolbar-card"><div class="toolbar-title">${pageTitle}</div><div class="toolbar-empty">目前無開放賽事</div></div>`;
    return;
  }
  if (tournaments.length === 1){
    currentTournament = tournaments[0];
    localStorage.setItem('currentTournament', currentTournament);
    area.innerHTML = `<div class="toolbar-card"><div class="toolbar-title">${pageTitle}</div><div class="toolbar-single-tournament">🏆 ${currentTournament}</div></div>`;
    return;
  }
  currentTournament = (savedTournament && tournaments.includes(savedTournament)) ? savedTournament : '';
  area.innerHTML = `
    <div class="toolbar-card">
      <div class="toolbar-title">${pageTitle}</div>
      <select id="tournamentFilter" class="toolbar-select" onchange="currentTournament=this.value;localStorage.setItem('currentTournament',currentTournament);render();">
        <option value="">請選擇賽事</option>
        ${tournaments.map(t => `<option value="${t}" ${t === currentTournament ? 'selected' : ''}>${t}</option>`).join('')}
      </select>
    </div>
  `;
}

window.currentMonth = null;
window.isFullYear = true;

function initMonthTabsCommon(options = {}){
  const { containerId = 'month-tabs', games = [] } = options;
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  const allBtn = document.createElement('div');
  allBtn.className = 'month-tab active';
  allBtn.textContent = '📊 全年';
  allBtn.onclick = () => {
    window.currentMonth = null;
    window.isFullYear = true;
    setActiveTab(allBtn);
    render();
  };
  container.appendChild(allBtn);

  const months = [...new Set(
    games.filter(g => g.date).map(g => new Date(String(g.date).replace(/\//g, '-')).getMonth() + 1)
  )].sort((a, b) => a - b);

  months.forEach(month => {
    const btn = document.createElement('div');
    btn.className = 'month-tab';
    btn.textContent = `${month}月`; btn.onclick = () => { window.currentMonth = month; window.isFullYear = false; setActiveTab(btn); render(); }; container.appendChild(btn); }); }  function loadGamesCommon(options = {}){ const { action } = options; const s = JSON.parse(localStorage.getItem('session_user') \vert{}\vert{} '{}'); showToast('載入賽事資料中...');  callApi({ action, user_id: s.user_id \vert{}\vert{} '' }, res => { if (!res \vert{}\vert{} res.result !== 'ok'){ showToast(res?.message \vert{}\vert{} '無法取得賽事資料'); return; }  allGames = (res.games \vert{}\vert{} []).map(safeMerge); games = allGames; buildTournamentSelector();  allGames.forEach(g => { g.my_position = ''; if (g.judges){ for (const [role, slot] of Object.entries(g.judges)){ if (isMySlot(slot, s)){ g.my_position = role; return; } } } if (g.records){ for (const [role, slot] of Object.entries(g.records)){ const slotUserId = String(slot?.user_id \vert{}\vert{} '').trim(); if ((slotUserId && slotUserId === String(s.user_id \vert{}\vert{} '').trim()) \vert{}\vert{} isMySlot(slot, s)){ g.my_position = role; return; } } } });  if (typeof setGameCache === 'function') setGameCache(allGames); if (typeof initMonthTabsCommon === 'function') initMonthTabsCommon({ games: allGames }); render(); }); } ```  ### 2. `judge_dashboard_new.html`（以 `judge_dashboard_new (1).html` 為底，改用共用 `renderGameStatusBadge(g)`）  ```html <!DOCTYPE html> <html lang="zh-TW"> <head> <meta charset="UTF-8"> <meta name="viewport" content="width=device-width, initial-scale=1.0"> <title>裁判報名</title>  <link rel="stylesheet" href="css/signup_dashboard.css"> <style> @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;600;700;800;900&display=swap');  .desktop-signup-view { display: none; }  @media (min-width: 769px) { .desktop-signup-view { display: block !important; max-width: 1220px; margin: 0 auto; font-family: 'Noto Sans TC', sans-serif !important; font-size: 14px !important; } #content.judge-mobile-cards { display: none !important; }  .league-banner { background: linear-gradient(90deg, #0f172a 0\%, #1e3a8a 100\%); color: #ffffff; border-radius: 14px; padding: 14px 18px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; font-weight: 900; font-size: 17px !important; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.2); } .league-banner-left { display: inline-flex; align-items: center; gap: 8px; font-weight: 900; font-size: 17px !important; } .league-banner-count { font-size: 14px !important; font-weight: 700; opacity: 0.9; }  .league-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 18px; margin-bottom: 18px; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08); }  .day-block { border: 2px solid #bfdbfe; border-radius: 14px; padding: 10px 14px 10px; margin-bottom: 14px; background: #ffffff; box-shadow: 0 2px 8px rgba(37, 99, 235, 0.06); } .day-block:last-child { margin-bottom: 0; }  .day-bar { display: flex; justify-content: space-between; align-items: center; padding: 6px 8px 10px; border-bottom: 1.5px solid #bfdbfe; margin-bottom: 6px; } .day-bar-title { font-size: 14px !important; font-weight: 900; color: #1e3a8a; display: inline-flex; align-items: center; gap: 6px; } .day-bar-pill { font-size: 12px !important; font-weight: 800; color: #1d4ed8; background: #dbeafe; padding: 2px 10px; border-radius: 999px; line-height: 1.4; }  .signup-table { width: 100\%; table-layout: fixed; border-collapse: separate; border-spacing: 0; font-size: 14px !important; font-family: 'Noto Sans TC', sans-serif !important; color: #0f172a; } .signup-table col.col-code { width: 12\%; } .signup-table col.col-time { width: 11\%; } .signup-table col.col-info { width: 22\%; } .signup-table col.col-match { width: 19\%; } .signup-table col.col-slot { width: auto; }  .signup-table thead th { background: #f8fafc; color: #334155; font-weight: 700; font-size: 14px !important; padding: 9px 6px; border-bottom: 2px solid #e2e8f0; text-align: center; white-space: nowrap; } .signup-table tbody td { padding: 11px 6px; border-top: 1px solid transparent; border-bottom: 1px solid transparent; text-align: center; vertical-align: middle !important; line-height: 1.55; font-size: 14px !important; background-color: var(--cat-bg, #ffffff); word-break: break-word; }  .signup-table tbody tr.cat-group-row td:first-child { border-left: 4px solid var(--cat-accent, #3b82f6); } .signup-table tbody tr.cat-group-start td { border-top: 1.5px solid var(--cat-border, #93c5fd); } .signup-table tbody tr.cat-group-start td:first-child { border-top-left-radius: 8px; } .signup-table tbody tr.cat-group-start td:last-child { border-top-right-radius: 8px; } .signup-table tbody tr.cat-group-end td { border-bottom: 1.5px solid var(--cat-border, #93c5fd); } .signup-table tbody tr.cat-group-end td:first-child { border-bottom-left-radius: 8px; } .signup-table tbody tr.cat-group-end td:last-child { border-bottom-right-radius: 8px; } .signup-table tbody tr.cat-group-row + tr.cat-group-start td { border-top-width: 1.5px; } .signup-table tbody tr.expired { opacity: 0.72; }  .code-cell { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; } .cat-plain { color: var(--cat-badge-text, #1e40af); font-size: 12.5px !important; font-weight: 800; line-height: 1.25; } .code-text { color: #2563eb; font-weight: 900; font-size: 14px !important; display: inline-block; line-height: 1.3; } .game-status-badge { display: inline-flex; align-items: center; justify-content: center; padding: 1px 8px; border-radius: 999px; font-size: 11.5px !important; font-weight: 800; line-height: 1.45; white-space: nowrap; border: 1px solid transparent; } .game-status-badge.st-done { background: #fff7ed; color: #c2410c; border-color: #fed7aa; } .game-status-badge.st-postpone { background: #fefce8; color: #a16207; border-color: #fde047; } .game-status-badge.st-stop { background: #fff1f2; color: #be123c; border-color: #fecdd3; } .game-status-badge.st-live { background: #fef2f2; color: #dc2626; border-color: #fecaca; } .game-status-badge.st-upcoming { background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe; } .game-status-badge.st-closed { background: #f1f5f9; color: #475569; border-color: #cbd5e1; } .game-status-badge.st-cancel { background: #fef2f2; color: #991b1b; border-color: #fca5a5; } .time-chip { display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: 3px 9px; border-radius: 8px; background: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 14px !important; font-weight: 900; letter-spacing: 0.03em; white-space: nowrap; } .info-box { text-align: left; font-size: 14px !important; line-height: 1.6; color: #0f172a; font-weight: 400; } .info-box .field-key { font-weight: 700; color: #0f172a; } .match-box { text-align: left; font-size: 14px !important; line-height: 1.6; color: #0f172a; font-weight: 600; } .slot-cell-box { min-height: 52px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; } .slot-name { font-size: 14px !important; color: #0f172a; font-weight: 700; line-height: 1.35; } .slot-name.is-me { color: #1d4ed8; font-weight: 900; } .slot-placeholder { color: #64748b; font-size: 13.5px !important; font-weight: 700; line-height: 1.35; } .slot-dash { color: #94a3b8; font-size: 14px !important; font-weight: 700; line-height: 1.35; } .merged-conflict-box { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; width: 100\%; min-height: 52px; padding: 7px 14px; border-radius: 8px; background: #fff7ed; border: 1px solid #fdba74; box-sizing: border-box; } .merged-conflict-title { color: #ea580c; font-size: 13px !important; font-weight: 800; line-height: 1.4; white-space: nowrap; } .merged-conflict-sub { color: #334155; font-size: 13px !important; font-weight: 600; line-height: 1.4; } .slot-btn { min-width: 52px; height: 28px; padding: 0 10px; border-radius: 6px; border: 1px solid #93c5fd; background: #ffffff; color: #1d4ed8; font-size: 13px !important; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; white-space: nowrap; } .slot-btn:hover { background: #eff6ff; } .slot-btn.selected { background: #2563eb; border-color: #2563eb; color: #ffffff; } .slot-cancel-btn { padding: 1px 7px; height: 20px; border-radius: 5px; border: 1px solid #fecaca; background: #fef2f2; color: #dc2626; font-size: 11.5px !important; font-weight: 700; line-height: 1; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; } }  .mobile-status-row { display: flex !important; flex-direction: row !important; align-items: center !important; gap: 8px !important; flex-wrap: nowrap !important; } .mobile-status-row > * { margin: 0 !important; flex-shrink: 0; } </style> </head>  <body data-page-title="裁判報名" class="page-judge">  <script src="js/auth.js"></script> <script src="js/config.js"></script> <script src="js/core.js?v=2"></script>  <div id="header-container"></div>  <script> const session = (typeof getSession === 'function') ? getSession() : JSON.parse(localStorage.getItem('session_user')\vert{}\vert{}'{}');  function loadHeader() { fetch('header.html') .then(res => res.text()) .then(html => { document.getElementById('header-container').innerHTML = html; const currentSession = (typeof getSession === 'function' ? getSession() : null) \vert{}\vert{} JSON.parse(localStorage.getItem('session_user') \vert{}\vert{} '{}'); if (currentSession && currentSession.name) { const nameEl = document.getElementById('header-username'); if (nameEl) nameEl.textContent = currentSession.name; } document.body.classList.remove('role-admin', 'role-judge', 'role-record'); if (currentSession && currentSession.role) { const roles = currentSession.role.split(',').map(r => r.trim()); if (roles.includes('admin')) document.body.classList.add('role-admin'); if (roles.includes('judge') \vert{}\vert{} roles.includes('chief_judge')) document.body.classList.add('role-judge'); if (roles.includes('record') \vert{}\vert{} roles.includes('record_chief')) document.body.classList.add('role-record'); } }) .catch(err => console.error('Header 載入失敗', err)); }  document.addEventListener('DOMContentLoaded', () => { loadHeader(); loadGames(); }); </script>  <div class="main"> <div id="month-tabs" class="month-tabs"></div> <div id="tournamentFilterArea" style="margin:8px 0 14px;"></div>  <div id="desktopContent" class="desktop-signup-view"></div> <div id="content" class="judge-mobile-cards"></div> <div id="mobileView"></div> </div>  <script> const s = JSON.parse(localStorage.getItem('session_user')\vert{}\vert{}'{}');  const CATEGORY_PALETTES = [ { bg: '#eff6ff', border: '#93c5fd', accent: '#2563eb', badgeBg: '#dbeafe', badgeText: '#1e40af' }, { bg: '#f0fdf4', border: '#86efac', accent: '#16a34a', badgeBg: '#dcfce7', badgeText: '#166534' }, { bg: '#fffbeb', border: '#fcd34d', accent: '#d97706', badgeBg: '#fef3c7', badgeText: '#92400e' }, { bg: '#faf5ff', border: '#d8b4fe', accent: '#9333ea', badgeBg: '#f3e8ff', badgeText: '#6b21a8' }, { bg: '#fff1f2', border: '#fda4af', accent: '#e11d48', badgeBg: '#ffe4e6', badgeText: '#9f1239' } ];  function getCategoryStyle(categoryName, paletteIndexMap) { const key = String(categoryName \vert{}\vert{} '未分類').trim(); if (key.includes('大聯盟')) return CATEGORY_PALETTES[0]; if (key.includes('小聯盟')) return CATEGORY_PALETTES[1]; if (!paletteIndexMap.has(key)) paletteIndexMap.set(key, paletteIndexMap.size \% CATEGORY_PALETTES.length); return CATEGORY_PALETTES[paletteIndexMap.get(key)]; }  function getName(v){ if (!v) return '—'; return typeof v === 'object' ? (v.name \vert{}\vert{} '—') : v; }  function escapeHtml(str) { return String(str ?? '') .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') .replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }  function formatDateWithWeekday(dateStr) { if (!dateStr) return '未定日期'; const normalized = String(dateStr).replace(/\//g, '-'); const parts = normalized.split('-'); if (parts.length !== 3) return dateStr; const dObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])); if (isNaN(dObj)) return dateStr; const weekdays = ['日', '一', '二', '三', '四', '五', '六']; return `${parts[0]}-${String(parts[1]).padStart(2, '0')}-${String(parts[2]).padStart(2, '0')}（週${weekdays[dObj.getDay()]}）`; }  function hideLoading() { const overlay = document.getElementById('loadingOverlay'); if (overlay) overlay.remove(); }  let allGames = []; let selectedPositions = {}; let games = []; let currentTournament = '';  function loadGames(){ loadGamesCommon({ action: 'getSignableGames', isRecordPage: false }); }  function cancelSelected(gameId) { delete selectedPositions[gameId]; render(); }  function cancelSelectedByDate() { if (!Object.keys(selectedPositions).length) { alert('目前沒有已選擇的站位'); return; } const date = prompt('請輸入要取消的日期（yyyy/MM/dd）'); if (!date) return; let removed = 0; allGames.forEach(g => { if (g.date === date && selectedPositions[g.game_id]) { delete selectedPositions[g.game_id]; removed++; } }); if (!removed) alert('該日期沒有已選擇的站位'); else { alert(`已取消 ${date} 的 ${removed} 筆選擇`); render(); } }  function rememberSelection(gameId, role, btn) { selectedPositions[gameId] = role; document.querySelectorAll(`.signup-btn[data-game="${gameId}"]`).forEach(b => b.classList.remove('selected'));
  if (btn) btn.classList.add('selected');
  render();
}

function timeToMinutes(t){
  if (!t) return 9999;
  const match = String(t).match(/(\d{1,2}):(\d{2})/);
  if (!match) return 9999;
  const h = Number(match[1]), m = Number(match[2]);
  return (isNaN(h) || isNaN(m)) ? 9999 : h * 60 + m;
}

function timeToMinutesSafe(t){ return timeToMinutes(t); }

function sortGamesByCategoryThenTime(list) {
  return [...list].sort((a, b) => {
    const catA = String(a.category || '').trim(), catB = String(b.category || '').trim();
    if (catA !== catB) return catA.localeCompare(catB, 'zh-Hant');
    const timeA = typeof getTime === 'function' ? getTime(a) : (a.time || a.time_range || '');
    const timeB = typeof getTime === 'function' ? getTime(b) : (b.time || b.time_range || '');
    const tDiff = timeToMinutes(timeA) - timeToMinutes(timeB);
    if (tDiff !== 0) return tDiff;
    return String(a.game_code || '').localeCompare(String(b.game_code || ''), 'zh-Hant', { numeric: true });
  });
}

function isSelfSlotValue(val) {
  const cur = (typeof session !== 'undefined' && session && session.user_id) ? session : s;
  if (!val || !cur) return false;
  if (typeof isMySlot === 'function') { try { return Boolean(isMySlot(val, cur)); } catch (e) {} }
  if (typeof val === 'object') return (cur.user_id && val.user_id === cur.user_id) || (cur.name && val.name === cur.name);
  return Boolean(cur.name && String(val).trim() === String(cur.name).trim());
}

function getJudgeSlotsByCount(count) {
  switch (Number(count)) {
    case 0: return [];
    case 1: return [['PU', '主審']];
    case 2: return [['PU', '主審'], ['U1', '壘審']];
    case 3: return [['PU', '主審'], ['U1', '一壘'], ['U3', '三壘']];
    case 4:
    default: return [['PU', '主審'], ['U1', '一壘'], ['U2', '二壘'], ['U3', '三壘']];
  }
}

function getJudgeRoleTitle(role) { return ({ PU: '主審', U1: '一壘審', U2: '二壘審', U3: '三壘審' })[role] || role; }

function getUserAssignedRoleInGame(g) {
  if (g.my_position) return g.my_position;
  if (g.judges) { for (const [role, val] of Object.entries(g.judges)) { if (isSelfSlotValue(val)) return role; } }
  return '';
}

function getMatchingTimeConflictsForGame(g, dayList) {
  const myCat = String(g.category || '').trim();
  const myTimeStr = typeof getTime === 'function' ? getTime(g) : (g.time || g.time_range || '');
  const myMins = timeToMinutes(myTimeStr);
  const conflicts = [];
  dayList.forEach(other => {
    if (other === g) return;
    const otherRole = getUserAssignedRoleInGame(other);
    if (!otherRole) return;
    const otherCat = String(other.category || '').trim();
    if (myCat && otherCat && myCat === otherCat) return;
    const otherTimeStr = typeof getTime === 'function' ? getTime(other) : (other.time || other.time_range || '');
    if (myMins !== timeToMinutes(otherTimeStr)) return;
    const gTitle = other.game_name || other.game_code || '場次';
    conflicts.push([gTitle, otherTimeStr].filter(Boolean).join(' ') + (other.field ? ` | ${other.field}` : '') + ` \vert{} ${getJudgeRoleTitle(otherRole)}`);
  });
  return conflicts;
}

function renderSingleJudgeButton(g, role, label, isPast) {
  const slot = g.judges?.[role];
  const myRoleInGame = getUserAssignedRoleInGame(g);
  const isMe = (myRoleInGame === role) || isSelfSlotValue(slot);
  const isTempSelected = selectedPositions[g.game_id] === role;

  if (slot) {
    return `
      <div class="slot-cell-box">
        <span class="slot-name ${isMe ? 'is-me' : ''}">${escapeHtml(getName(slot))}</span>${isMe && !isPast ? `<button type="button" class="slot-cancel-btn" onclick="handleSlotClick('${g.game_id}','${role}')">取消</button>` : ''}
      </div>
    `;
  }
  if (isPast) return `<div class="slot-cell-box"><span class="slot-dash">—</span></div>`;
  if (myRoleInGame) return `<div class="slot-cell-box"><span class="slot-placeholder">待位</span></div>`;
  return `
    <div class="slot-cell-box">
      <button type="button" class="slot-btn signup-btn ${isTempSelected ? 'selected' : ''}" data-game="${g.game_id}"
        onclick="rememberSelection('${g.game_id}','${role}',this); if(typeof handleSlotClick==='function') handleSlotClick('${g.game_id}','${role}');">
        ${label}
      </button>
    </div>
  `;
}

function renderGameSignupColumns(g, headerSlots, isPast, dayList) {
  const colSpan = Math.max(1, headerSlots.length);
  const myRoleInGame = getUserAssignedRoleInGame(g);
  const timeConflicts = !myRoleInGame && !isPast ? getMatchingTimeConflictsForGame(g, dayList) : [];
  if (timeConflicts.length > 0) {
    return `<td colspan="${colSpan}"><div class="merged-conflict-box"><span class="merged-conflict-title">本日已有其他勤務</span><span class="merged-conflict-sub">${escapeHtml(timeConflicts[0])}</span></div></td>`;
  }
  const rawNeed = Number(g.need_count);
  const gameSlots = getJudgeSlotsByCount(isNaN(rawNeed) ? 4 : rawNeed);
  return headerSlots.map(([hRole]) => {
    const matchSlot = gameSlots.find(([r]) => r === hRole);
    if (!matchSlot) return `<td><div class="slot-cell-box"><span class="slot-dash">—</span></div></td>`;
    const [role, label] = matchSlot;
    return `<td>${renderSingleJudgeButton(g, role, label, isPast)}</td>`;
  }).join('');
}

function renderDesktopLeagueBlock(tournamentName, leagueGames) {
  const byDate = {};
  leagueGames.forEach(g => { const d = g.date || '未定日期'; (byDate[d] ||= []).push(g); });
  const sortedDates = Object.keys(byDate).sort((a, b) => new Date(a) - new Date(b));
  const paletteIndexMap = new Map();

  const daySectionsHtml = sortedDates.map(date => {
    const dayList = sortGamesByCategoryThenTime(byDate[date]);
    const maxCount = Math.max(0, ...dayList.map(g => { const raw = Number(g.need_count); return isNaN(raw) ? 4 : raw; }));
    const headerSlots = getJudgeSlotsByCount(maxCount);

    return `
      <div class="day-block">
        <div class="day-bar">
          <span class="day-bar-title">📅 ${escapeHtml(formatDateWithWeekday(date))}</span>
          <span class="day-bar-pill">共 ${dayList.length} 場</span>
        </div>
        <table class="signup-table">
          <colgroup>
            <col class="col-code"><col class="col-time"><col class="col-info"><col class="col-match">
            ${headerSlots.map(() => `<col class="col-slot">`).join('')}
          </colgroup>
          <thead><tr>
