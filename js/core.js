/************************************************
 ✅ 本週聯盟班表顯示設定
************************************************/

const WEEKLY_SCHEDULE_CONFIG = {

  mode:'LIMIT',

  tournaments:[
    '2026-BBT聯盟',
    '2026-BBT聯盟-育成組'
  ]

};

/*********************************************************
 ✅ 賽事選項顯示設定
*********************************************************/
/*
  MODE:
  ALL => 全部賽事開放
  LIMIT => 僅指定賽事開放
*/

// ===== 裁判 =====
const JUDGE_TOURNAMENT_CONFIG = {
  mode:'LIMIT',
  tournaments:[
    '2026-BBT聯盟',
    '2026-BBT聯盟-育成組'
  ]
};

// ===== 紀錄 =====
const RECORD_TOURNAMENT_CONFIG = {
  mode:'LIMIT',
  tournaments:[
    '2026-BBT聯盟'
  ]
};

/*********************************************************
 ✅ 報名開放設定
*********************************************************/

// ===== 裁判 =====
const JUDGE_SIGNUP_CONFIG = {
  mode: 'LIMIT',

  tournaments: [
    //'新北市議長盃',
    '2026-BBT聯盟',
    '2026-BBT聯盟-育成組'
  ]
};

// ===== 紀錄 =====
const RECORD_SIGNUP_CONFIG = {
  mode: 'LIMIT',

  tournaments: [
    //'新北市議長盃',
    '2026-BBT聯盟'
  ]
};


function getTournamentConfig(){

  const isRecordPage =
    document.body.classList.contains('page-record');

  return isRecordPage
    ? RECORD_TOURNAMENT_CONFIG
    : JUDGE_TOURNAMENT_CONFIG;
}


/*********************************************************
 ✅ tournament_type 共用正規化、徽章與桌機警告列
*********************************************************/
function escapeHtmlCore(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveRawTournamentType(g) {
  if (!g || typeof g !== 'object') return '';

  const candidates = [
    g.tournament_type,
    g.tournamentType,
    g.league_type,
    g.leagueType,
    g.game_type,
    g.gameType,
    g.match_type,
    g.matchType,
    g.tournament_subtype,
    g.type
  ];

  for (const v of candidates) {
    const s = String(v ?? '').trim();
    if (s) return s;
  }

  const textPool = [
    g.tournament,
    g.game_code,
    g.game_name
  ].map(x => String(x || '').trim()).join(' ');

  const m = textPool.match(/(總冠軍戰|冠軍戰|季軍戰|四強賽|準決賽|八強賽|淘汰賽|季後賽|熱身賽|友誼賽|例行賽|表演賽|盃賽)/);
  return m ? m[1] : '';
}

function formatTournamentTypeZh(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return '';

  const map = {
    warmup: '熱身賽',
    friendly: '友誼賽',
    regular: '例行賽',
    playoff: '季後賽',
    knockout: '淘汰賽',
    quarterfinal: '八強賽',
    semifinal: '四強賽',
    final: '冠軍戰',
    grand_final: '總冠軍戰',
    third_place: '季軍戰',
    exhibition: '表演賽',
    cup: '盃賽'
  };

  const low = s.toLowerCase();
  if (map[low]) return map[low];
  if (/總冠軍/.test(s)) return '總冠軍戰';
  if (/冠軍/.test(s)) return '冠軍戰';
  if (/季軍/.test(s)) return '季軍戰';
  if (/四強|準決賽/.test(s)) return '四強賽';
  if (/八強/.test(s)) return '八強賽';
  if (/淘汰/.test(s)) return '淘汰賽';
  if (/季後/.test(s)) return '季後賽';
  if (/熱身/.test(s)) return '熱身賽';
  if (/友誼/.test(s)) return '友誼賽';
  if (/例行/.test(s)) return '例行賽';
  if (/表演/.test(s)) return '表演賽';
  if (/盃/.test(s)) return '盃賽';
  return s;
}

function normalizeTournamentTypeField(g) {
  if (!g || typeof g !== 'object') return g;
  const resolved = resolveRawTournamentType(g);
  g.tournament_type = resolved ? formatTournamentTypeZh(resolved) : '';
  return g;
}

function renderTournamentTypeBadge(rawOrGame) {
  const raw = (rawOrGame && typeof rawOrGame === 'object')
    ? resolveRawTournamentType(rawOrGame)
    : rawOrGame;
  const label = formatTournamentTypeZh(raw);
  if (!label) return '';
  const isSpecial = /(總冠軍|冠軍|季軍|四強|準決賽|八強|淘汰|季後|表演|熱身|友誼|盃)/.test(label);
  return `<span class="tourney-type-pill ${isSpecial ? 'is-special' : ''}">${escapeHtmlCore(label)}</span>`;
}

function getDesktopGameWarnings(g, allGames, session) {
  const warnings = [];
  if (!g) return warnings;

  const curSession = session || (typeof getSession === 'function'
    ? getSession()
    : JSON.parse(localStorage.getItem('session_user') || '{}'));

  if (typeof isMyTeamConflict === 'function' && isMyTeamConflict(g, curSession)) {
    warnings.push('不可報名自己母隊的比賽');
  }

  const s = Number(g.status || 0);
  if (s === 1) warnings.push('延賽');
  if (s === 2) warnings.push('停賽');
  if (s === 4) warnings.push('已完賽');

  if (typeof getOtherGameSameDay === 'function') {
    const otherSameTime = getOtherGameSameDay(g);
    if (otherSameTime && otherSameTime.game) {
      warnings.push(
        `本日已有其他勤務：${otherSameTime.game.game_code || ''} ${getTime(otherSameTime.game)}｜${otherSameTime.game.field || ''}｜${roleTextMap(otherSameTime.role)}`
      );
    }
  }

  if (typeof checkConflictFront === 'function' && Array.isArray(allGames)) {
    const c = checkConflictFront(g, allGames, curSession);
    if (c && c.conflict && c.ref) {
      const bufLabel = c.isSameField ? '同場地 +10mins' : '跨場地 +60mins';
      warnings.push(`時間衝突：${c.ref.game_code || ''} ${getTime(c.ref)}｜${c.ref.field || ''}（${bufLabel}）`);
    }
  }

  return [...new Set(warnings)];
}

function buildDesktopTournamentSubRow(g, totalCols, rowStyle, options = {}) {
  normalizeTournamentTypeField(g);
  const label = formatTournamentTypeZh(resolveRawTournamentType(g));
  const warnings = getDesktopGameWarnings(
    g,
    options.allGames || (typeof __GAME_CACHE !== 'undefined' ? __GAME_CACHE : []),
    options.session
  );

  const leftHtml = label
    ? `<span class="subrow-type-label">賽制：${renderTournamentTypeBadge(label)}</span>`
    : `<span class="subrow-type-muted">賽制：未設定</span>`;

  const rightHtml = warnings.length
    ? `<div class="subrow-warnings">${warnings.map(w => `<span class="subrow-warn-chip">⚠️ ${escapeHtmlCore(w)}</span>`).join('')}</div>`
    : '';

  return `
    <tr class="game-subrow ${warnings.length ? 'has-warning' : ''}" style="${rowStyle}">
      <td colspan="${Math.max(1, totalCols)}">
        <div class="game-subrow-inner">
          ${leftHtml}
          ${rightHtml}
        </div>
      </td>
    </tr>
  `;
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

  const session =
    getSession
      ? getSession()
      : JSON.parse(localStorage.getItem('session_user')||'{}');

  const conflictInfo = checkConflictFront(g, __GAME_CACHE, session);
  const otherGame = getOtherGameSameDay(g);

  if (otherGame) return { type:'warning', icon:'⚠️', text:'本日已有其他勤務' };
  if (conflictInfo?.conflict) return { type:'danger', icon:'⛔', text:'時間衝突' };
  if (g.status === 1) return { type:'warning', icon:'📆', text:'延賽' };
  if (g.status === 2) return { type:'danger', icon:'🛑', text:'停賽' };
  if (g.status === 4) return { type:'lock', icon:'🔒', text:'已完賽' };

  return { type:'success', icon:'✅', text:'可報名' };
}

/*********************************************************
 ✅ 人員清單
*********************************************************/
function buildDutyList(g, type){

  let html = '';

  const session =
    (typeof getSession === 'function')
      ? getSession()
      : JSON.parse(localStorage.getItem('session_user') || '{}');

  const isPast = isPastGame(g.date);
  const s = Number(g.status || 0);

  if (type === 'record'){

    const roles = [
      ['REC_MAIN','紀錄'],
      ['REC_TRAINEE','見習'],
      ['REC_VIDEO','影像']
    ];

    roles.forEach(([role,label]) => {

      const slot = g.records?.[role];
      const name = safeName(slot);

      if (name){
        const isMe = isMySlot(slot, session);
        html += `
          <span class="duty-badge ${isMe ? 'me' : ''}">
            ${label}：${name}
            ${
              isMe && !isPast && ![1,2,4].includes(s)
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
          ${roleMap(role)}：${name}
          ${
            isMe && !isPast && ![1,2,4].includes(s)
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
function renderGameCard(g, opt={}){

  normalizeTournamentTypeField(g);

  const s = Number(g.status || 0);
  if (s === 3) return '';

  const session =
    opt.session
    || (typeof getSession === 'function'
        ? getSession()
        : JSON.parse(localStorage.getItem('session_user')||'{}'));

  const isViewMode = opt.mode === 'view';

  let type = opt.type;
  if (!type){
    type = document.body.classList.contains('page-record') ? 'record' : 'judge';
  }

  const isRecordPage = (type === 'record');
  const isPast = isPastGame(g.date);
  const judgeRoles = getJudgeRoles(g);

  const recordRoles = [
    ['REC_MAIN','紀錄'],
    ['REC_TRAINEE','見習'],
    ['REC_VIDEO','影像']
  ];

  const conflictInfo = checkConflictFront(g, __GAME_CACHE, session);
  const conflict = conflictInfo.conflict;
  const teamConflict = isMyTeamConflict(g, session);

  const catClass = getCategoryClass(g.category);
  const dutyList = buildDutyList(g, type);
  const tourneyTypeBadge = renderTournamentTypeBadge(g);

  const headerHtml = `
    <div class="game-header">
      <div class="game-header-top">
        <div class="game-tags">
          <span class="tag-category">${escapeHtmlCore(g.category || '')}</span>
          ${tourneyTypeBadge}
          <span class="tag-location">📍 ${escapeHtmlCore(g.field || '')} ｜ ${escapeHtmlCore(g.game_code || '')}</span>
        </div>
      </div>
    </div>
  `;

  let statusBanner = '';
  if (s === 1) statusBanner = '<div class="row-warning">延賽</div>';
  if (s === 2) statusBanner = '<div class="row-warning">停賽</div>';
  if (s === 4) statusBanner = '<div class="status-badge completed">已完賽</div>';

  return `
    <div class="game-card
      ${catClass}
      ${isPast?'expired-card':''}
      ${s === 1 ? 'postponed' : ''}
      ${s === 2 ? 'stopped' : ''}
      ${s === 4 || teamConflict ? 'locked' : ''}
    "
     id="game-${g.game_id}"
     data-type="${type}">

      ${teamConflict ? `<div class="row-warning">⚠️ 不可報名自己母隊的比賽</div>` : ''}
      ${headerHtml}

      <div class="card-match">
        <div class="match-team away">${escapeHtmlCore(g.away_team || '')}</div>
        <div class="match-center"><div class="match-time">${escapeHtmlCore(getTime(g))}</div></div>
        <div class="match-team home">${escapeHtmlCore(g.home_team || '')}</div>
      </div>

      ${(() => {
        const otherGame = getOtherGameSameDay(g);

        if (otherGame){
          return `
            <div class="row-warning">
              ⚠️ 本日已有其他勤務
              <div class="sub">
                ${escapeHtmlCore(otherGame.game.game_code || '')}
                ${escapeHtmlCore(getTime(otherGame.game))}
                ｜${escapeHtmlCore(otherGame.game.field || '')}
                ｜${escapeHtmlCore(roleTextMap(otherGame.role))}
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
                ${escapeHtmlCore(ref.game_code || '')}
                ${escapeHtmlCore(getTime(ref))}
                ｜${escapeHtmlCore(ref.field || '')}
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

      ${(() => {
        const remain =
          isRecordPage
            ? recordRoles.filter(([role]) => !safeName(g.records?.[role])).length
            : judgeRoles.filter(role => !safeName(g.judges?.[role])).length;

        return `
          <div class="slot-status">
            ${
              conflict
              ? '⚠️ 您已安排其它場次'
              : teamConflict
                ? '⚠️ 不可報名自己母隊'
                : g.my_position
                  ? '✅ 已報名'
                  : remain === 0
                    ? '✅ 已額滿'
                    : `🟢 還缺 ${remain} 人`
            }
          </div>
        `;
      })()}
    </div>
  `;
}

/* =========================
 ✅ 同時間另一場（提示用）
========================= */
function toMinutes(t){
  if (!t) return 0;
  const [h,m] = t.split(':').map(Number);
  return h * 60 + m;
}

function getOtherGameSameDay(g){

  const s = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user')||'{}');
  if (!g || !g.date || !s?.user_id) return null;

  const t = toMinutes(getTime(g));

  for (let x of __GAME_CACHE){
    if (x.game_id === g.game_id) continue;
    if (x.date !== g.date) continue;

    let role = null;
    for (let [r,j] of Object.entries(x.judges || {})){
      if (isMySlot(j, s)){ role = r; break; }
    }
    if (!role){
      for (let [r,v] of Object.entries(x.records || {})){
        if (isMySlot(v, s)){ role = r; break; }
      }
    }
    if (!role) continue;

    const t2 = toMinutes(getTime(x));
    if (Math.abs(t2 - t) > 5) continue;

    return { game: x, role };
  }

  return null;
}

/*********************************************************
 ✅ 報名系統 - slot 點擊、報名、取消
*********************************************************/
function handleSlotClick(gid, role){

  const gidNum = Number(gid);
  const g = __GAME_CACHE.find(x => Number(x.game_id) === gidNum);
  if (!g) return;

  const s = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user')||'{}');
  if (!s || !s.user_id) return;

  const isRecord = role.startsWith('REC');
  const slot = isRecord ? g.records?.[role] : g.judges?.[role];
  const isMe = isMySlot(slot, s);

  if (isMe){
    if (isRecord) cancelRecord(g, role);
    else cancelJudge(g, role);
    return;
  }

  const err = validateSignup(g, role);
  if (err){
    showToast(err,'error');
    return;
  }

  if (isRecord) signupRecord(g, role);
  else signupJudge(g, role);
}

function signupJudge(g, role){
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');
  const el = document.getElementById(`game-${g.game_id}`);
  if (el) el.classList.add('loading');

  showToast('📨 報名送出中...');

  callApi({
    action:'judgeSignupByGames',
    user_id:s.user_id,
    games_with_position:`${g.game_id}:${role}`
  }, res => {
    if (el) el.classList.remove('loading');

    if (!res || res.result === 'timeout'){
      showToast('⏳ 系統忙碌中，正在確認報名結果...', 'error');
      setTimeout(() => { loadGames(); }, 3000);
      return;
    }
    if (res.result === 'busy'){
      showToast('⏳ 目前有其他人正在報名此位置', 'error');
      setTimeout(() => { loadGames(); }, 1000);
      return;
    }
    if (res.result === 'occupied'){
      showToast(res.message, 'error');
      setTimeout(() => { loadGames(); }, 3000);
      return;
    }
    if (res.result !== 'ok'){
      showToast(res.message || '報名失敗', 'error');
      return;
    }

    g.judges ||= {};
    g.judges[role] = { user_id:s.user_id, name:s.name };
    g.my_position = role;

    updateAffectedCards(g);
    showToast(`✅ 已成功報名 ${roleMap(role)}`, 'success');
    setTimeout(() => { loadGames(); }, 2500);
  });
}

function signupRecord(g, role){
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');
  const el = document.getElementById(`game-${g.game_id}`);
  if (el) el.classList.add('loading');

  showToast('📨 報名送出中...');

  callApi({
    action:'recordSignup',
    game_id:g.game_id,
    user_id:s.user_id,
    record_role:role
  }, res => {
    if (el) el.classList.remove('loading');

    if (!res || res.result === 'timeout'){
      showToast('⏳ 系統忙碌中，正在確認報名結果...', 'error');
      setTimeout(() => { loadGames(); }, 3000);
      return;
    }
    if (res.result === 'busy'){
      showToast('⏳ 目前有其他人正在報名此位置', 'error');
      setTimeout(() => { loadGames(); }, 1000);
      return;
    }
    if (res.result === 'occupied'){
      showToast(res.message, 'error');
      setTimeout(() => { loadGames(); }, 3000);
      return;
    }
    if (res.result !== 'ok'){
      showToast(res.message || '報名失敗', 'error');
      return;
    }

    g.records ||= {};
    g.records[role] = { user_id:s.user_id, name:s.name };
    g.my_position = role;

    updateAffectedCards(g);
    showToast(`✅ 已成功報名 ${roleTextMap(role)}`, 'success');
    setTimeout(() => { loadGames(); }, 2500);
  });
}

function cancelJudge(g, role){
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');
  const el = document.getElementById(`game-${g.game_id}`);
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
      showToast('✅ 已取消','success');
    } else {
      showToast(res?.message || '取消失敗','error');
    }
  });
}

function cancelRecord(g, role){
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');
  const el = document.getElementById(`game-${g.game_id}`);
  if (el) el.classList.add('loading');

  showToast('取消中...');

  callApi({
    action:'cancelRecordSignup',
    game_id: g.game_id,
    user_id: s.user_id,
    record_role: role
  }, res => {
    if (el) el.classList.remove('loading');
    if (res.result === 'ok'){
      if (g.records) g.records[role] = null;
      g.my_position = '';
      updateAffectedCards(g);
      showToast('✅ 已取消','success');
    } else {
      showToast('取消失敗','error');
    }
  });
}

/*********************************************************
 ✅ 快取、衝突檢查與共用 UI 工具
*********************************************************/
let __GAME_CACHE = [];

function setGameCache(list){
  __GAME_CACHE = (list || []).map(normalizeTournamentTypeField);
}

function isMyTeamConflict(game, session){
  if (!game || !session) return false;
  const userTeam = (game.user_team || session.team || '').trim();
  if (!userTeam) return false;
  const home = (game.home_team || '').trim();
  const away = (game.away_team || '').trim();
  return (userTeam === home || userTeam === away);
}

function validateSignup(targetGame, role){
  if (isMyTeamConflict(targetGame, getSession())){
    return '❌ 不可報名自己母隊的比賽';
  }

  const isRecord = role.startsWith('REC');
  if (targetGame.my_position){
    if (targetGame.my_position === role) return '';
    if (!targetGame.my_position.startsWith('REC')) return '❌ 同一場裁判只能一個角色，且不能兼紀錄';
    if (!isRecord) return '❌ 已報名紀錄，不可再擔任裁判';
  }

  const occupied =
    (targetGame.judges && targetGame.judges[role]) ||
    (targetGame.records && targetGame.records[role]);

  if (occupied && targetGame.my_position !== role){
    return '❌ 該位置已有人';
  }

  for (let g of __GAME_CACHE){
    if (!g.my_position) continue;
    if (g.game_id === targetGame.game_id) continue;
    if (g.date !== targetGame.date) continue;

    const t1 = toMinutes(getTime(targetGame));
    const t2 = toMinutes(getTime(g));
    if (Math.abs(t1 - t2) < 5) return '❌ 同時間已有其他場次';
  }

  return '';
}

let __toastTimer = null;
function showToast(msg,type='normal'){
  let el = document.getElementById('_toast');
  if(!el){
    el = document.createElement('div');
    el.id = '_toast';
    document.body.appendChild(el);
  }
  if(__toastTimer) clearTimeout(__toastTimer);

  let bg = '#374151';
  if(type==='error') bg='#dc2626';
  if(type==='success') bg='#16a34a';

  el.innerHTML = msg;
  el.style.cssText = `
    position:fixed; top:20px; left:50%; transform:translateX(-50%);
    background:${bg}; color:#fff; padding:14px 22px; border-radius:10px;
    font-size:15px; font-weight:700; z-index:99999; opacity:1; transition:.25s;
    max-width:90%; box-shadow:0 4px 20px rgba(0,0,0,.25);
  `;

  __toastTimer = setTimeout(()=>{ el.style.opacity = 0; }, type==='error' ? 8000 : 3000);
}

function getTime(g){
  if (!g) return '';
  if (typeof g.time === 'string' && g.time.includes(':')) return g.time;
  if (g.time_range) return String(g.time_range).substring(0,5);
  return '';
}

function isPastGame(dateStr){
  const today = new Date();
  today.setHours(0,0,0,0);
  const d = new Date((dateStr||'').replace(/\//g,'-'));
  d.setHours(0,0,0,0);
  return d < today;
}

function formatDateTW(dateStr){
  if (!dateStr) return '';
  const d = new Date(dateStr.replace(/\//g,'-'));
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const w = ['日','一','二','三','四','五','六'][d.getDay()];
  return `${m}/${day}(${w})`;
}

function canSignup(g){
  if (!g) return false;
  if (isPastGame(g.date)) return false;
  return true;
}

function getJudgeRoles(g){
  const count = Number(g.umpire_count) || Number(g.need_count) || 0;
  if (count === 0) return [];
  if (count === 1) return ['PU'];
  if (count === 2) return ['PU','U1'];
  if (count === 3) return ['PU','U1','U3'];
  return ['PU','U1','U2','U3'];
}

function roleMap(r){
  return { PU:'主審', U1:'一壘', U2:'二壘', U3:'三壘' }[r] || r;
}

function updateAffectedCards(targetGame){
  if (!targetGame) return;
  const t1 = toMinutes(getTime(targetGame));
  __GAME_CACHE.forEach(g => {
    if (g.date !== targetGame.date) return;
    const t2 = toMinutes(getTime(g));
    if (Math.abs(t1 - t2) > 5) return;
    updateGameCard(g);
  });
}

function safeName(slot){
  if (!slot) return '';
  if (typeof slot === 'string') return slot;
  return slot.name || '';
}

function updateGameCard(g){
  normalizeTournamentTypeField(g);
  const el = document.getElementById(`game-${g.game_id}`);
  if (!el) return;
  const type = el.dataset.type || 'record';
  const session = getSession ? getSession() : JSON.parse(localStorage.getItem('session_user')||'{}');
  el.insertAdjacentHTML('afterend', renderGameCard(g,{ type, session }));
  el.remove();
}

function isMySlot(slot, session){
  if (!slot || !session) return false;
  if (typeof slot === 'object'){
    if (slot.user_id) return String(slot.user_id) === String(session.user_id);
    if (slot.name) return slot.name === session.name;
  }
  if (typeof slot === 'string') return slot === session.name;
  return false;
}

function roleTextMap(role){
  const map = {
    PU:'主審', U1:'一壘審', U2:'二壘審', U3:'三壘審',
    REC_MAIN:'紀錄員', REC_TRAINEE:'見習紀錄員', REC_VIDEO:'影像紀錄員'
  };
  return map[role] || role;
}

function checkConflictFront(game, allGames, session){
  if (!game || !allGames || !session) return { conflict:false };
  const t1 = toMinutes(getTime(game));

  for (const g of allGames){
    if (g.game_id === game.game_id) continue;
    if (g.date !== game.date) continue;

    let hasMyDuty = false;
    Object.values(g.judges || {}).forEach(j => { if (isMySlot(j, session)) hasMyDuty = true; });
    Object.values(g.records || {}).forEach(r => { if (isMySlot(r, session)) hasMyDuty = true; });
    if (!hasMyDuty) continue;

    const t2 = toMinutes(getTime(g));
    const diff = Math.abs(t1 - t2);
    const sameField = String(g.field || '') === String(game.field || '');
    const buffer = sameField ? 10 : 60;

    if (diff <= buffer){
      return { conflict:true, ref:g, isSameField:sameField };
    }
  }

  return { conflict:false };
}

function buildTournamentSelector(){
  const area = document.getElementById('tournamentFilterArea');
  if (!area) return;

  const pageTitle = document.body.classList.contains('page-record') ? '📝 紀錄員班表' : '⚾ 裁判班表';
  const cfg = getTournamentConfig();

  let tournaments = [
    ...new Set(allGames.map(g => String(g.tournament || '').trim()).filter(Boolean))
  ].sort();

  if (cfg.mode === 'LIMIT' && cfg.tournaments && cfg.tournaments.length){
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
      <select id="tournamentFilter" class="toolbar-select"
        onchange="currentTournament=this.value; localStorage.setItem('currentTournament', currentTournament); render();">
        <option value="">請選擇賽事</option>
        ${tournaments.map(t => `<option value="${t}" ${t === currentTournament ? 'selected' : ''}>${t}</option>`).join('')}
      </select>
    </div>
  `;
}

window.currentMonth = null;
window.isFullYear = true;

function initMonthTabsCommon(options = {}) {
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

  const months = [
    ...new Set(
      games.filter(g => g.date).map(g => new Date(String(g.date).replace(/\//g,'-')).getMonth() + 1)
    )
  ].sort((a,b) => a - b);

  months.forEach(month => {
    const btn = document.createElement('div');
    btn.className = 'month-tab';
    btn.textContent = `${month}月`;
    btn.onclick = () => {
      window.currentMonth = month;
      window.isFullYear = false;
      setActiveTab(btn);
      render();
    };
    container.appendChild(btn);
  });
}

function loadGamesCommon(options = {}) {
  const { action } = options;
  const s = JSON.parse(localStorage.getItem('session_user') || '{}');

  showToast('載入賽事資料中...');

  callApi({ action, user_id: s.user_id || '' }, res => {
    if (!res || res.result !== 'ok') {
      showToast(res?.message || '無法取得賽事資料');
      return;
    }

    allGames = (res.games || [])
      .map(g => typeof safeMerge === 'function' ? safeMerge(g) : g)
      .map(normalizeTournamentTypeField);

    games = allGames;
    buildTournamentSelector();

    allGames.forEach(g => {
      g.my_position = '';

      if (g.judges){
        for (const [role, slot] of Object.entries(g.judges)){
          if (isMySlot(slot, s)){ g.my_position = role; return; }
        }
      }

      if (g.records){
        for (const [role, slot] of Object.entries(g.records)){
          const slotUserId = String(slot?.user_id || '').trim();
          if ((slotUserId && slotUserId === String(s.user_id || '').trim()) || isMySlot(slot, s)){
            g.my_position = role;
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
