<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BBT 出勤管理 - 裁判／紀錄考核及評鑑（v2.4 權重扣分更新版）</title>
  <style>
    :root {
      --bg: #eef2f7;
      --card: #ffffff;
      --ink: #0f172a;
      --muted: #64748b;
      --line: #e2e8f0;
      --primary: #2563eb;
      --primary-soft: #eff6ff;
      --ok-bg: #dcfce7;
      --ok-ink: #15803d;
      --warn-bg: #fef9c3;
      --warn-ink: #a16207;
      --high-bg: #e0e7ff;
      --high-ink: #3730a3;
      --down-bg: #fee2e2;
      --down-ink: #b91c1c;

      /* 聯盟等級配色（金 > 銀 > 銅 > 育成） */
      --lg-gold-bg: #fef3c7;
      --lg-gold-ink: #92400e;
      --lg-gold-bd: #f59e0b;

      --lg-silver-bg: #e2e8f0;
      --lg-silver-ink: #1e293b;
      --lg-silver-bd: #94a3b8;

      --lg-bronze-bg: #ffedd5;
      --lg-bronze-ink: #9a3412;
      --lg-bronze-bd: #fb923c;

      --lg-dev-bg: #f1f5f9;
      --lg-dev-ink: #64748b;
      --lg-dev-bd: #cbd5e1;

      /* 棒協等級配色（A / B / C / 無） */
      --ctba-a-bg: #d1fae5;
      --ctba-a-ink: #065f46;
      --ctba-a-bd: #34d399;

      --ctba-b-bg: #e0f2fe;
      --ctba-b-ink: #075985;
      --ctba-b-bd: #38bdf8;

      --ctba-c-bg: #f3e8ff;
      --ctba-c-ink: #6b21a8;
      --ctba-c-bd: #c084fc;

      --ctba-none-bg: #f8fafc;
      --ctba-none-ink: #94a3b8;
      --ctba-none-bd: #cbd5e1;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif;
      background: var(--bg);
      color: var(--ink);
      font-size: 14px;
    }
    .layout {
      display: grid;
      grid-template-columns: 220px 1fr;
      min-height: 100vh;
    }
    .sidebar {
      background: #0f172a;
      color: #cbd5e1;
      padding: 18px 14px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .brand {
      font-weight: 900;
      font-size: 16px;
      color: #fff;
      padding: 6px 8px 12px;
      border-bottom: 1px solid #1e293b;
    }
    .brand small {
      display: block;
      font-size: 11px;
      color: #94a3b8;
      font-weight: 600;
      margin-top: 2px;
    }
    .nav-group-title {
      font-size: 11px;
      color: #64748b;
      font-weight: 800;
      padding: 4px 10px;
      text-transform: uppercase;
    }
    .nav-item {
      display: block;
      padding: 9px 12px;
      border-radius: 10px;
      color: #cbd5e1;
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .nav-item.active {
      background: var(--primary);
      color: #fff;
    }
    .main {
      padding: 16px 20px;
      max-width: 1440px;
      width: 100%;
      margin: 0 auto;
      min-width: 0;
    }
    .topbar {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 14px;
      padding: 12px 16px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    }
    .topbar h1 {
      margin: 0;
      font-size: 19px;
      font-weight: 900;
    }
    .topbar p {
      margin: 2px 0 0;
      font-size: 12px;
      color: var(--muted);
    }
    .toolbar-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .role-lock-tag {
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      color: #1e293b;
      padding: 5px 10px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 800;
    }
    .btn {
      border: 1px solid #cbd5e1;
      background: #fff;
      color: var(--ink);
      padding: 7px 12px;
      border-radius: 9px;
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }
    .btn:hover { background: #f8fafc; }
    .btn.primary {
      background: var(--primary);
      border-color: var(--primary);
      color: #fff;
    }
    .btn.primary:hover { background: #1d4ed8; }
    .btn.sm {
      padding: 4px 9px;
      font-size: 11.5px;
      border-radius: 7px;
      font-weight: 700;
    }

    /* 重新設計的桌機 KPI 區塊 */
    .kpi-wrap {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 14px;
      padding: 12px 14px;
      margin-bottom: 10px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    }
    .kpi-summary-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: #475569;
      font-weight: 700;
      padding-bottom: 8px;
      border-bottom: 1px solid #f1f5f9;
    }
    .kpi-summary-bar b {
      color: var(--ink);
      font-weight: 900;
      font-size: 15px;
    }
    .kpi-split-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      align-items: stretch;
    }
    .kpi-panel {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }
    .kpi-panel.ctba-panel {
      background: #f4f8ff;
      border-color: #dbeafe;
    }
    .kpi-section-label {
      font-size: 12px;
      font-weight: 900;
      color: #1e293b;
      letter-spacing: 0.3px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .kpi-section-hint {
      font-size: 11px;
      font-weight: 700;
      color: var(--muted);
    }
    .kpi-row-4 {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
    }
    .kpi-card {
      position: relative;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 9px 10px 8px;
      min-height: 62px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      gap: 4px;
      min-width: 0;
      overflow: hidden;
      cursor: pointer;
      transition: transform 0.14s ease, border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .kpi-card::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: #cbd5e1;
    }
    .kpi-card[data-kpi-val="金"]::before { background: #f59e0b; }
    .kpi-card[data-kpi-val="銀"]::before { background: #64748b; }
    .kpi-card[data-kpi-val="銅"]::before { background: #ea580c; }
    .kpi-card[data-kpi-val="育成"]::before { background: #94a3b8; }
    .kpi-card[data-kpi-val="A"]::before { background: #10b981; }
    .kpi-card[data-kpi-val="B"]::before { background: #0284c7; }
    .kpi-card[data-kpi-val="C"]::before { background: #9333ea; }
    .kpi-card[data-kpi-val=""]::before { background: #cbd5e1; }

    .kpi-card:hover {
      transform: translateY(-1px);
      border-color: #93c5fd;
      box-shadow: 0 4px 10px rgba(37, 99, 235, 0.08);
    }
    .kpi-card.active {
      border-color: var(--primary);
      border-width: 2px;
      background: var(--primary-soft);
      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.16);
    }
    .kpi-char {
      font-size: 12px;
      font-weight: 800;
      color: #475569;
      line-height: 1.2;
      text-align: center;
    }
    .kpi-num {
      font-size: 22px;
      font-weight: 900;
      color: var(--ink);
      line-height: 1.1;
      text-align: center;
    }

    .filter-card {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-bottom: 12px;
    }
    .filter-card input {
      flex: 1 1 220px;
      height: 34px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 0 10px;
      font-size: 13px;
      background: #fff;
      min-width: 0;
    }
    .filter-card select {
      flex: 0 1 180px;
      height: 34px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 0 10px;
      font-size: 13px;
      background: #fff;
      min-width: 0;
    }
    .clear-filter-btn {
      display: none;
      height: 34px;
      border: 1px solid #bfdbfe;
      background: #eff6ff;
      color: #1d4ed8;
      padding: 0 12px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }
    .clear-filter-btn.visible {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .clear-filter-btn:hover { background: #dbeafe; }

    .table-card {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    }
    .table-wrap { overflow-x: auto; }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }
    th, td {
      padding: 10px 11px;
      border-bottom: 1px solid #f1f5f9;
      text-align: left;
      vertical-align: middle;
    }
    th {
      background: #f8fafc;
      color: #334155;
      font-weight: 800;
      border-bottom: 2px solid var(--line);
      white-space: nowrap;
    }
    tr:hover td { background: #f8fbff; }
    .nowrap { white-space: nowrap; }
    th.sticky-action, td.sticky-action {
      position: sticky;
      right: 0;
      background: #fff;
      box-shadow: -4px 0 8px rgba(15, 23, 42, 0.04);
      text-align: center;
      white-space: nowrap;
    }
    th.sticky-action {
      background: #f8fafc;
      z-index: 2;
    }
    tr:hover td.sticky-action { background: #f8fbff; }

    .action-group {
      display: inline-flex;
      flex-direction: column;
      gap: 6px;
      width: 96px;
    }
    .action-group .btn,
    .action-group .btn.sm {
      width: 100%;
      height: 30px;
      padding: 0 8px;
      font-size: 12px;
      font-weight: 800;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .grade-stack {
      display: inline-flex;
      flex-direction: column;
      align-items: stretch;
      gap: 5px;
      min-width: 86px;
    }
    .grade-stack .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 24px;
      padding: 0 10px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 800;
      line-height: 1;
      border: 1px solid transparent;
    }

    /* 出勤／上課紀錄 */
    .ac-list {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .ac-line {
      display: grid;
      grid-template-columns: 36px minmax(0, 1fr);
      align-items: baseline;
      gap: 4px;
      font-size: 12.5px;
      line-height: 1.4;
      color: #1e293b;
    }
    .ac-label {
      font-weight: 900;
      color: var(--ink);
    }
    .ac-detail {
      color: #b45309;
      font-size: 11.5px;
      font-weight: 700;
    }

    /* 站場經歷（緊湊省空間、不撐寬） */
    .station-list {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 11.5px;
      line-height: 1.4;
      max-width: 265px;
    }
    .station-line {
      display: grid;
      grid-template-columns: 46px auto;
      align-items: baseline;
      gap: 5px;
      white-space: nowrap;
    }
    .station-name {
      font-weight: 900;
      color: var(--ink);
    }
    .station-val {
      color: #475569;
    }
    .station-val b {
      color: var(--ink);
      font-weight: 800;
    }
    .station-sep {
      color: #cbd5e1;
      margin: 0 3px;
    }
    .station-pos-row {
      margin-top: 2px;
      padding-top: 2px;
      border-top: 1px dashed #e2e8f0;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      font-size: 11px;
      color: #334155;
      font-weight: 700;
    }
    .pos-chip {
      background: #f1f5f9;
      border-radius: 4px;
      padding: 0 5px;
      color: #1e293b;
    }
    .pos-chip b {
      color: var(--primary);
      font-weight: 900;
    }

    /* 總分與晉級推薦徽章 */
    .score-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 900;
      padding: 2px 7px;
      border-radius: 6px;
      background: #f1f5f9;
      color: #0f172a;
      margin-top: 3px;
    }
    .score-pill.promote {
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #f59e0b;
    }
    .promote-tag {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 11px;
      font-weight: 900;
      color: #92400e;
      background: #fef3c7;
      border: 1px solid #f59e0b;
      border-radius: 999px;
      padding: 1px 7px;
      margin-left: 4px;
      white-space: nowrap;
    }

    /* 評分明細盒（抽屜 & 批次審核用） */
    .score-breakdown-box {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .score-breakdown-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #334155;
      font-weight: 700;
    }
    .score-breakdown-total {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 6px;
      border-top: 1px dashed #cbd5e1;
      font-size: 13.5px;
      font-weight: 900;
      color: var(--ink);
    }

    /* 純文字狀態色 */
    .status-text {
      display: inline-block;
      font-size: 13px;
      font-weight: 900;
      line-height: 1.35;
      white-space: nowrap;
    }
    .t-sys { color: var(--primary); }
    .t-train { color: var(--warn-ink); }
    .t-high { color: var(--high-ink); }
    .t-up { color: var(--ok-ink); }
    .t-down { color: var(--down-ink); }

    /* 聯盟等級徽章配色 */
    .lg-金 { background: var(--lg-gold-bg); color: var(--lg-gold-ink); border-color: var(--lg-gold-bd); }
    .lg-銀 { background: var(--lg-silver-bg); color: var(--lg-silver-ink); border-color: var(--lg-silver-bd); }
    .lg-銅 { background: var(--lg-bronze-bg); color: var(--lg-bronze-ink); border-color: var(--lg-bronze-bd); }
    .lg-育成 { background: var(--lg-dev-bg); color: var(--lg-dev-ink); border-color: var(--lg-dev-bd); }

    /* 棒協等級徽章配色 */
    .ctba-A { background: var(--ctba-a-bg); color: var(--ctba-a-ink); border-color: var(--ctba-a-bd); }
    .ctba-B { background: var(--ctba-b-bg); color: var(--ctba-b-ink); border-color: var(--ctba-b-bd); }
    .ctba-C { background: var(--ctba-c-bg); color: var(--ctba-c-ink); border-color: var(--ctba-c-bd); }
    .ctba-無 { background: var(--ctba-none-bg); color: var(--ctba-none-ink); border-color: var(--ctba-none-bd); border-style: dashed; }

    .sub-stat {
      font-size: 11.5px;
      color: var(--muted);
      display: block;
      margin-top: 3px;
      line-height: 1.4;
    }
    .eval-note {
      font-size: 12px;
      color: #475569;
      margin-top: 4px;
      line-height: 1.45;
      max-width: 320px;
    }

    /* 手機版卡片清單 */
    .mobile-card-list { display: none; }
    .m-card {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 12px;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .m-card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding-bottom: 7px;
      border-bottom: 1px solid #f1f5f9;
    }
    .m-card-title { font-size: 15px; font-weight: 900; color: var(--ink); }
    .m-card-sub { font-size: 12px; color: var(--muted); font-weight: 700; margin-left: 4px; }
    .m-card-actions { display: flex; gap: 6px; flex-shrink: 0; }
    .m-card-actions .btn, .m-card-actions .btn.sm {
      width: 78px;
      height: 28px;
      padding: 0 6px;
      font-size: 11.5px;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .m-grid-3 {
      display: grid;
      grid-template-columns: 108px minmax(0, 1fr);
      grid-template-rows: 34px 34px;
      gap: 6px;
      align-items: stretch;
    }
    .m-box-left {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 0 9px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12.5px;
      font-weight: 900;
      color: var(--ink);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .m-box-left.league { grid-column: 1; grid-row: 1; }
    .m-box-left.ctba { grid-column: 1; grid-row: 2; }
    .m-box-left.lg-金 { background: var(--lg-gold-bg); color: var(--lg-gold-ink); border-color: var(--lg-gold-bd); }
    .m-box-left.lg-銀 { background: var(--lg-silver-bg); color: var(--lg-silver-ink); border-color: var(--lg-silver-bd); }
    .m-box-left.lg-銅 { background: var(--lg-bronze-bg); color: var(--lg-bronze-ink); border-color: var(--lg-bronze-bd); }
    .m-box-left.lg-育成 { background: var(--lg-dev-bg); color: var(--lg-dev-ink); border-color: var(--lg-dev-bd); }
    .m-box-left.ctba-A { background: var(--ctba-a-bg); color: var(--ctba-a-ink); border-color: var(--ctba-a-bd); }
    .m-box-left.ctba-B { background: var(--ctba-b-bg); color: var(--ctba-b-ink); border-color: var(--ctba-b-bd); }
    .m-box-left.ctba-C { background: var(--ctba-c-bg); color: var(--ctba-c-ink); border-color: var(--ctba-c-bd); }
    .m-box-left.ctba-無 { background: var(--ctba-none-bg); color: var(--ctba-none-ink); border-color: var(--ctba-none-bd); border-style: dashed; }

    .m-box-right {
      grid-column: 2;
      grid-row: 1 / 3;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 6px 10px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      gap: 3px;
      min-width: 0;
    }
    .m-card-stats {
      background: #f8fafc;
      border-radius: 8px;
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .m-card-note {
      font-size: 12px;
      color: #475569;
      line-height: 1.45;
      background: #fafbfd;
      border-left: 3px solid #cbd5e1;
      padding: 6px 9px;
      border-radius: 0 6px 6px 0;
    }

    /* 抽屜樣式 */
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.45);
      display: none;
      justify-content: flex-end;
      z-index: 50;
    }
    .drawer-backdrop.open { display: flex; }
    .drawer {
      width: 100%;
      max-width: 520px;
      background: #fff;
      height: 100%;
      padding: 20px;
      overflow-y: auto;
      box-shadow: -8px 0 24px rgba(15, 23, 42, 0.18);
      display: flex;
      flex-direction: column;
      gap: 13px;
    }
    .drawer h2 { margin: 0; font-size: 18px; font-weight: 900; color: #0f172a; }
    .member-profile-card {
      background: #f8fafc;
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      font-size: 13px;
      font-weight: 600;
      color: #334155;
    }
    .member-profile-row { line-height: 1.45; }

    .history-filter-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .history-filter-row select {
      height: 34px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 0 9px;
      font-size: 12.5px;
      background: #fff;
      color: var(--ink);
    }
    .history-list { display: flex; flex-direction: column; gap: 9px; }
    .history-item {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 11px;
      padding: 11px 13px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .history-item-top {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
    }
    .history-meta { font-size: 12px; color: var(--muted); font-weight: 800; }
    .history-sub {
      font-size: 12px;
      color: #475569;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      font-weight: 700;
    }
    .history-note {
      font-size: 12.5px;
      color: #1e293b;
      line-height: 1.5;
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 7px 10px;
    }

    .batch-check-list {
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 8px 10px;
      max-height: 145px;
      overflow-y: auto;
      background: #f8fafc;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .batch-check-item {
      display: grid;
      grid-template-columns: 16px minmax(0, 1fr);
      align-items: center;
      column-gap: 8px;
      padding: 4px 6px;
      border-radius: 7px;
      font-size: 12.5px;
      font-weight: 700;
      color: #1e293b;
      cursor: pointer;
      line-height: 1.4;
    }
    .batch-check-item:hover { background: #eff6ff; }
    .batch-check-item input[type="checkbox"] {
      width: 15px;
      height: 15px;
      margin: 0;
      cursor: pointer;
      accent-color: var(--primary);
    }
    .batch-check-text { min-width: 0; word-break: break-word; }
    .batch-individual-list { display: flex; flex-direction: column; gap: 10px; }
    .batch-person-card {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 11px;
      padding: 11px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .batch-person-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      padding-bottom: 6px;
      border-bottom: 1px solid #e2e8f0;
    }
    .batch-person-title { font-size: 13.5px; font-weight: 900; color: var(--ink); }
    .batch-person-meta { font-size: 11.5px; color: var(--muted); font-weight: 700; }
    .batch-person-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .batch-person-grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 90px;
      gap: 8px;
    }
    .batch-empty-hint {
      text-align: center;
      padding: 18px 12px;
      background: #f8fafc;
      border: 1px dashed #cbd5e1;
      border-radius: 10px;
      color: var(--muted);
      font-size: 12.5px;
      font-weight: 700;
    }
    .form-group { display: flex; flex-direction: column; gap: 5px; }
    .form-group-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .form-group label {
      font-size: 12px;
      font-weight: 800;
      color: #334155;
      line-height: 1.4;
    }
    .form-group select,
    .form-group textarea,
    .form-group input[type="number"] {
      width: 100%;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 7px 9px;
      font-size: 12.5px;
      font-family: inherit;
      background: #fff;
      color: #0f172a;
    }
    .drawer-footer {
      margin-top: auto;
      display: flex;
      gap: 8px;
      justify-content: flex-end;
      padding-top: 12px;
      border-top: 1px solid var(--line);
    }

    @media (max-width: 900px) {
      .layout { grid-template-columns: 1fr; }
      .sidebar { display: none; }
      .main { padding: 10px 12px; }
      .topbar { padding: 10px 12px; margin-bottom: 8px; }
      .topbar h1 { font-size: 16.5px; }
      .kpi-wrap { padding: 8px; gap: 6px; margin-bottom: 8px; }
      .kpi-split-grid { grid-template-columns: 1fr; gap: 8px; }
      .kpi-panel { padding: 8px; }
      .kpi-row-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; }
      .kpi-card { padding: 6px 6px; min-height: 48px; border-radius: 8px; }
      .kpi-char { font-size: 11px; }
      .kpi-num { font-size: 17px; }
      .filter-card { padding: 8px 10px; gap: 6px; margin-bottom: 8px; }
      .filter-card input { flex: 1 1 100%; }
      .filter-card select { flex: 1 1 calc(50% - 3px); }
      .clear-filter-btn { flex: 1 1 100%; }
      .table-card { display: none; }
      .mobile-card-list { display: flex; flex-direction: column; gap: 8px; }
      .batch-person-grid, .batch-person-grid-3 { grid-template-columns: 1fr; }
      .station-line { white-space: normal; }
    }
  
    .z-dim { color: #cbd5e1; font-weight: 400; }
    .pos-chip.zero { opacity: 0.48; }
    .pos-chip.zero b { color: #94a3b8; font-weight: 400; }
    .toast-msg {
      position: fixed; right: 18px; bottom: 18px; z-index: 120;
      background: #0f172a; color: #fff; padding: 10px 14px; border-radius: 10px;
      font-size: 12.5px; font-weight: 700; box-shadow: 0 8px 24px rgba(15,23,42,0.22);
      opacity: 0; transform: translateY(8px); transition: 0.2s ease; pointer-events: none;
    }
    .toast-msg.show { opacity: 1; transform: translateY(0); }
    .form-group input[type="text"] {
      width: 100%; border: 1px solid #cbd5e1; border-radius: 8px;
      padding: 7px 9px; font-size: 12.5px; font-family: inherit; background: #fff; color: #0f172a;
    }

  </style>
</head>
<body>
  <div class="layout">
    <aside class="sidebar">
      <div class="brand">
        BBT 管理中心
        <small>棒球出勤與賽事後端範本</small>
      </div>
      <div>
        <div class="nav-group-title">出勤管理</div>
        <a class="nav-item" href="#confirm" onclick="alert('範本示意：此處為現場出勤簽到與確認畫面'); return false;">出勤確認</a>
        <a class="nav-item active" href="#eval">裁判／紀錄考核及評鑑</a>
      </div>
      <div style="font-size:11.5px; color:#94a3b8; line-height:1.6; padding:10px; background:#1e293b; border-radius:10px;">
        <b>評鑑分數佔比（總分 100）：</b><br/>
        • 上課完成度：<b>10%</b><br/>
        • 證照等級（聯盟＋棒協）：<b>10%</b><br/>
        • 出勤與站場經歷：<b>60%</b><br/>
        • 裁判長／紀錄長評分：<b>20%</b><br/>
        • 遲到／缺席皆列入扣分<br/>
        • <b>&ge; 80 分</b>可參考晉級｜<b>&ge; 85 分</b>可推薦晉級
      </div>
      <div style="font-size:11.5px; color:#94a3b8; line-height:1.6; padding:10px; background:#1e293b; border-radius:10px;">
        <b>級別與判定原則：</b><br/>
        • 級別順序：金 ＞ 銀 ＞ 銅 ＞ 育成<br/>
        • 金為最高級別，無「降級為金」<br/>
        • 無等級一律稱「育成」，可升級為銅<br/>
        • 升／降級儲存後立即生效並寫入後端
      </div>
    </aside>

    <main class="main">
      <div class="topbar">
        <div>
          <h1>⚾ 裁判／紀錄考核及評鑑（介面範本）</h1>
          <p id="roleScopeDesc">目前身分：管理員（顯示全部人員）</p>
        </div>
        <div class="toolbar-actions">
          <label style="font-size:12px; font-weight:800; color:#475569;">模擬身分：</label>
          <select id="demoRole" onchange="onDemoRoleChange()" style="height:32px; border:1px solid #cbd5e1; border-radius:8px; padding:0 8px; font-size:12px; font-weight:700;">
            <option value="ADMIN">管理員（全部）</option>
            <option value="CHIEF_UMPIRE">裁判長（裁判）</option>
            <option value="CHIEF_SCORER">紀錄長（紀錄）</option>
          </select>
          <span id="lockedScopeBadge" class="role-lock-tag">範圍：裁判＋紀錄</span>
          <button class="btn primary" onclick="openBatchModal()">☑️ 批次審核</button>
          <button class="btn" onclick="openAddMemberModal()">+ 新增人員</button>
          <button class="btn" onclick="exportCsv()">匯出 CSV</button>
          <button class="btn" onclick="exportJson()">備份 JSON</button>
          <label class="btn" style="cursor:pointer;">匯入 JSON<input type="file" accept=".json" style="display:none;" onchange="importJson(event)" /></label>
          <button class="btn" onclick="resetDemoStorage()">重設預設</button>
        </div>
      </div>

      <div class="kpi-wrap">
        <div class="kpi-summary-bar">
          <span><span id="kpiSummaryLabel">目前清單總計</span>：<b id="kpiTotal">0</b> 人｜&ge;80 參考晉級：<b id="kpiRefPromote" style="color:#1d4ed8;">0</b> 人｜&ge;85 推薦晉級：<b id="kpiPromote" style="color:#b45309;">0</b> 人</span>
          <span id="kpiRoleBreakdown">裁判：<b id="kpiUmpire">0</b> 人｜紀錄：<b id="kpiScorer">0</b> 人</span>
        </div>

        <div class="kpi-split-grid">
          <div class="kpi-panel">
            <div class="kpi-section-label">
              <span>本聯盟</span>
              <span class="kpi-section-hint">點選卡片可篩選</span>
            </div>
            <div class="kpi-row-4">
              <button type="button" class="kpi-card" data-kpi-group="league" data-kpi-val="金" onclick="toggleKpiFilter('league', '金')">
                <span class="kpi-char">金</span>
                <b id="kpiGold" class="kpi-num">0</b>
              </button>
              <button type="button" class="kpi-card" data-kpi-group="league" data-kpi-val="銀" onclick="toggleKpiFilter('league', '銀')">
                <span class="kpi-char">銀</span>
                <b id="kpiSilver" class="kpi-num">0</b>
              </button>
              <button type="button" class="kpi-card" data-kpi-group="league" data-kpi-val="銅" onclick="toggleKpiFilter('league', '銅')">
                <span class="kpi-char">銅</span>
                <b id="kpiBronze" class="kpi-num">0</b>
              </button>
              <button type="button" class="kpi-card" data-kpi-group="league" data-kpi-val="育成" onclick="toggleKpiFilter('league', '育成')">
                <span class="kpi-char">育</span>
                <b id="kpiDev" class="kpi-num">0</b>
              </button>
            </div>
          </div>

          <div class="kpi-panel ctba-panel">
            <div class="kpi-section-label">
              <span>中華民國棒球協會</span>
              <span class="kpi-section-hint">證照分級統計</span>
            </div>
            <div class="kpi-row-4">
              <button type="button" class="kpi-card ctba" data-kpi-group="ctba" data-kpi-val="A" onclick="toggleKpiFilter('ctba', 'A')">
                <span class="kpi-char">A</span>
                <b id="kpiCtbaA" class="kpi-num">0</b>
              </button>
              <button type="button" class="kpi-card ctba" data-kpi-group="ctba" data-kpi-val="B" onclick="toggleKpiFilter('ctba', 'B')">
                <span class="kpi-char">B</span>
                <b id="kpiCtbaB" class="kpi-num">0</b>
              </button>
              <button type="button" class="kpi-card ctba" data-kpi-group="ctba" data-kpi-val="C" onclick="toggleKpiFilter('ctba', 'C')">
                <span class="kpi-char">C</span>
                <b id="kpiCtbaC" class="kpi-num">0</b>
              </button>
              <button type="button" class="kpi-card ctba" data-kpi-group="ctba" data-kpi-val="" onclick="toggleKpiFilter('ctba', '')">
                <span class="kpi-char">無</span>
                <b id="kpiCtbaNone" class="kpi-num">0</b>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="filter-card">
        <input id="searchName" type="text" placeholder="搜尋姓名或背號..." oninput="applyFilters()" />
        <select id="filterSuitability" onchange="applyFilters()">
          <option value="">盃賽強度適性：全部</option>
          <option value="可排高強度賽事">可排高強度賽事</option>
          <option value="適合一般賽事">適合一般賽事</option>
          <option value="累積經驗中">累積經驗中</option>
        </select>
        <select id="filterAdj" onchange="applyFilters()">
          <option value="">升／降級判定：全部</option>
          <option value="REF_PROMOTE">◆ &ge;80 分可參考晉級</option>
          <option value="RECOMMEND_PROMOTE">★ &ge;85 分可推薦晉級</option>
          <option value="升級為 金">升級為 金</option>
          <option value="升級為 銀">升級為 銀</option>
          <option value="升級為 銅">升級為 銅</option>
          <option value="降級為 銀">降級為 銀</option>
          <option value="降級為 銅">降級為 銅</option>
          <option value="降級為 育成">降級為 育成</option>
          <option value="維持現有級別">維持現有級別</option>
        </select>
        <button id="clearFilterBtn" type="button" class="clear-filter-btn" onclick="clearAllFilters()">✕ 清除篩選</button>
      </div>

      <div class="table-card">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>人員</th>
                <th>聯盟／棒協等級</th>
                <th>出勤／上課紀錄</th>
                <th>站場經歷</th>
                <th>盃賽適性／總分</th>
                <th>升／降級判定與評語</th>
                <th class="sticky-action">操作</th>
              </tr>
            </thead>
            <tbody id="evalTbody"></tbody>
          </table>
        </div>
      </div>

      <div id="mobileCardList" class="mobile-card-list"></div>
    </main>
  </div>

  <!-- 個人歷年升降及評語抽屜 -->
  <div id="historyBackdrop" class="drawer-backdrop" onclick="if(event.target===this) closeHistoryModal()">
    <div class="drawer">
      <h2 id="historyTitle">歷年升降及評語：林志豪</h2>

      <div class="member-profile-card">
        <div id="historyMemberMeta" class="member-profile-row">身分：裁判員（背號 #18）・目前等級：聯盟：銀・棒協：B</div>
        <div id="historyCountSummary" class="member-profile-row">歷年紀錄：0 筆</div>
      </div>

      <div class="history-filter-row">
        <select id="hFilterYear" onchange="renderHistoryList()">
          <option value="">年度：全部</option>
          <option value="2026">2026 年</option>
          <option value="2025">2025 年</option>
          <option value="2024">2024 年</option>
        </select>
        <select id="hFilterType" onchange="renderHistoryList()">
          <option value="">升降類型：全部</option>
          <option value="升級">僅升級</option>
          <option value="降級">僅降級</option>
          <option value="維持">僅維持</option>
        </select>
      </div>

      <div id="historyList" class="history-list"></div>

      <div class="drawer-footer">
        <button class="btn primary" onclick="closeHistoryModal()">關閉</button>
      </div>
    </div>
  </div>

  <!-- 單人考核與升／降級抽屜 -->
  <div id="drawerBackdrop" class="drawer-backdrop" onclick="if(event.target===this) closeEvalModal()">
    <div class="drawer">
      <h2 id="drawerTitle">考核與判定：林志豪</h2>

      <div class="member-profile-card">
        <div id="profileRoleNumber" class="member-profile-row">身分：裁判員（背號 #18）</div>
        <div id="profileSysGrade" class="member-profile-row">目前等級：聯盟：銀・棒協：B</div>
        <div id="profileTargetGrade" class="member-profile-row">此次指定結果：維持現有銀級</div>
      </div>

      <div class="score-breakdown-box">
        <div class="score-breakdown-row">
          <span>上課完成度（10%）</span>
          <b id="sbCourse">0 / 10</b>
        </div>
        <div class="score-breakdown-row">
          <span>證照等級（10%，聯盟＋棒協）</span>
          <b id="sbCert">0 / 10</b>
        </div>
        <div class="score-breakdown-row">
          <span>出勤與站場經歷（60%，含遲到／缺席扣分）</span>
          <b id="sbAtt">0 / 60</b>
        </div>
        <div class="score-breakdown-row">
          <label for="fChiefScore" style="font-size:12px;font-weight:800;color:#1e293b;">裁判長／紀錄長評分（20%，0～20）</label>
          <input id="fChiefScore" type="number" min="0" max="20" step="0.5" style="width:92px;text-align:right;font-weight:900;border:1px solid #cbd5e1;border-radius:7px;padding:4px 8px;" oninput="onCriteriaChange()" />
        </div>
        <div class="score-breakdown-row">
          <span>遲到／缺席扣分合計</span>
          <b id="sbPenalty" style="color:#b91c1c;">-0 分</b>
        </div>
        <div class="score-breakdown-total">
          <span>年度評鑑總分（100%）</span>
          <span id="sbTotalWrap"><b id="sbTotal">0</b> 分</span>
        </div>
      </div>

      <div class="form-group">
        <label for="fAssessor">考核主責（裁判長／紀錄長）</label>
        <select id="fAssessor">
          <option value="裁判長">裁判長</option>
          <option value="紀錄長">紀錄長</option>
        </select>
      </div>

      <div class="form-group">
        <label for="fSuitability">盃賽強度適性</label>
        <select id="fSuitability" onchange="onCriteriaChange()">
          <option value="累積經驗中">累積經驗中（建議先排一般或中低強度場次練場）</option>
          <option value="適合一般賽事">適合一般賽事（可獨立承擔一般例行／盃賽場次）</option>
          <option value="可排高強度賽事">可排高強度賽事（可支援高強度盃賽／關鍵戰役）</option>
        </select>
      </div>

      <div class="form-group">
        <label for="fAdj">手動給予升／降級（金 ＞ 銀 ＞ 銅 ＞ 育成・立即生效）</label>
        <select id="fAdj" onchange="onCriteriaChange()"></select>
      </div>

      <div class="form-group">
        <div class="form-group-header">
          <label for="fNote">考核觀察重點／評語（改選單自動帶入，可自行修改）</label>
          <button type="button" class="btn sm" onclick="resetPresetNote()">重設為預設句</button>
        </div>
        <textarea id="fNote" rows="4" oninput="userEditedNote = true" placeholder="填寫判決／紀錄觀察重點或升／降級理由..."></textarea>
      </div>

      <div class="drawer-footer">
        <button class="btn" onclick="closeEvalModal()">取消</button>
        <button class="btn primary" onclick="saveEval()">儲存判定（立即生效）</button>
      </div>
    </div>
  </div>

  <!-- 批次審核抽屜 -->
  <div id="batchBackdrop" class="drawer-backdrop" onclick="if(event.target===this) closeBatchModal()">
    <div class="drawer">
      <h2>☑️ 批次審核</h2>

      <div class="member-profile-card">
        <div id="batchScopeInfo" class="member-profile-row">適用範圍：目前篩選清單人員</div>
        <div id="batchSelectedCount" class="member-profile-row">已勾選：0 人（下方逐人獨立設定，最後一次送出更新）</div>
      </div>

      <div class="form-group">
        <div class="form-group-header">
          <label>1. 勾選要處理的人員</label>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn sm" onclick="setAllBatchChecks(true)">全選</button>
            <button type="button" class="btn sm" onclick="setAllBatchChecks(false)">全不選</button>
          </div>
        </div>
        <div id="batchCheckList" class="batch-check-list"></div>
      </div>

      <div class="form-group">
        <label>2. 已勾選人員各自獨立設定（適性／升、降級／裁判長或紀錄長評分 0～20／評語）</label>
        <div id="batchIndividualList" class="batch-individual-list"></div>
      </div>

      <div class="drawer-footer">
        <button class="btn" onclick="closeBatchModal()">取消</button>
        <button class="btn primary" onclick="saveBatchEval()">送出更新（立即生效）</button>
      </div>
    </div>
  </div>

  <script>
    const GRADE_RANK = { '金': 3, '銀': 2, '銅': 1, '育成': 0 };
    const REF_PROMOTE_THRESHOLD = 80; // >= 80 分可參考晉級
    const PROMOTE_THRESHOLD = 85;     // >= 85 分可推薦晉級

    function formatGradeLabel(grade) { return grade === '育成' ? '育成' : `${grade}級`; }
    function formatLeagueShort(grade) { return `聯盟：${grade}`; }
    function formatCtbaShort(ctbaGrade) { return `棒協：${ctbaGrade || '無'}`; }
    function getLeagueClass(grade) { return `lg-${grade || '育成'}`; }
    function getCtbaClass(ctbaGrade) { return `ctba-${ctbaGrade || '無'}`; }
    function formatCombinedGrade(member) { return `${formatLeagueShort(member.sysGrade)}・${formatCtbaShort(member.ctbaGrade)}`; }

    function formatDesktopGradeStack(member) {
      return `
        <div class="grade-stack">
          <span class="badge ${getLeagueClass(member.sysGrade)}">${formatLeagueShort(member.sysGrade)}</span>
          <span class="badge ${getCtbaClass(member.ctbaGrade)}">${formatCtbaShort(member.ctbaGrade)}</span>
        </div>
      `;
    }

    // 第 1 點：出勤／上課只顯示完成數，有遲到／缺席才用括號呈現
    function formatAttCourseHtml(member) {
      const attDone = member.attendanceDone ?? member.attendanceTotal ?? 0;
      const attLate = member.attendanceLate ?? 0;
      const attAbsent = member.attendanceAbsent ?? member.absentCount ?? 0;

      const attFlags = [];
      if (attLate > 0) attFlags.push(`遲${attLate}`);
      if (attAbsent > 0) attFlags.push(`缺${attAbsent}`);
      const attSuffix = attFlags.length ? `<span class="ac-detail">（${attFlags.join(' / ')}）</span>` : '';

      const courseDone = member.courseDone ?? member.courseCount ?? 0;
      const courseLate = member.courseLate ?? 0;
      const courseAbsent = member.courseAbsent ?? member.courseMissed ?? 0;

      const courseFlags = [];
      if (courseLate > 0) courseFlags.push(`遲${courseLate}`);
      if (courseAbsent > 0) courseFlags.push(`缺${courseAbsent}`);
      const courseSuffix = courseFlags.length ? `<span class="ac-detail">（${courseFlags.join(' / ')}）</span>` : '';

      return `
        <div class="ac-list">
          <div class="ac-line">
            <span class="ac-label">出勤</span>
            <span><b>${attDone} 場</b>${attSuffix}</span>
          </div>
          <div class="ac-line">
            <span class="ac-label">上課</span>
            <span><b>${courseDone} 堂</b>${courseSuffix}</span>
          </div>
        </div>
      `;
    }

    // 第 2 點：站場經歷（緊湊排版、不擴寬，含各組與各站位數據）
    function formatStationExpHtml(member) {
      const m = member.cupExp?.major || { regular: 0, post: 0, season: 0, total: 0 };
      const n = member.cupExp?.minor || { regular: 0, post: 0, season: 0, total: 0 };
      const dev = member.cupExp?.dev ?? 0;
      const pos = member.posExp || {};

      const dim = v => (v ?? 0) === 0 ? `<span class="z-dim">0</span>` : `<b>${v}</b>`;
      const chip = (l, v) => `<span class="pos-chip ${(v ?? 0) === 0 ? 'zero' : ''}">${l} <b>${v ?? 0}</b></span>`;
      const posChips = member.role === 'SCORER'
        ? `${chip('主紀錄', pos.MAIN)}${chip('影像', pos.VIDEO)}${chip('見習', pos.TRAINEE)}`
        : `${chip('PU', pos.PU)}${chip('1B', pos.B1)}${chip('2B', pos.B2)}${chip('3B', pos.B3)}`;

      return `
        <div class="station-list">
          <div class="station-line">
            <span class="station-name">大聯盟</span>
            <span class="station-val">例<b>${m.regular}</b><span class="station-sep">·</span>季後<b>${m.post}</b><span class="station-sep">·</span>季軍<b>${m.season}</b><span class="station-sep">·</span>總冠<b>${m.total}</b></span>
          </div>
          <div class="station-line">
            <span class="station-name">小聯盟</span>
            <span class="station-val">例<b>${n.regular}</b><span class="station-sep">·</span>季後<b>${n.post}</b><span class="station-sep">·</span>季軍<b>${n.season}</b><span class="station-sep">·</span>總冠<b>${n.total}</b></span>
          </div>
          <div class="station-line">
            <span class="station-name">育成組</span>
            <span class="station-val">例<b>${dev}</b></span>
          </div>
          <div class="station-pos-row">${posChips}</div>
        </div>
      `;
    }

    // 證照等級分數（10%：聯盟 6 分 + 棒協 4 分）
    function calcCertScore(member) {
      const leagueMap = { '金': 6, '銀': 4.5, '銅': 3, '育成': 1.5 };
      const ctbaMap = { 'A': 4, 'B': 3, 'C': 2, '': 0 };
      const lScore = leagueMap[member.sysGrade] ?? 1.5;
      const cScore = ctbaMap[member.ctbaGrade || ''] ?? 0;
      return Number(Math.min(10, lScore + cScore).toFixed(1));
    }

    // 100 分制評分計算（上課 10% + 證照 10% + 出勤與站場 60% + 裁判長／紀錄長 20%，遲到／缺席扣分）
    function calcMemberScore(member, chiefScoreOverride = null) {
      const attDone = Number(member.attendanceDone ?? 0);
      const attLate = Number(member.attendanceLate ?? 0);
      const attAbsent = Number(member.attendanceAbsent ?? 0);
      const courseDone = Number(member.courseDone ?? member.courseCount ?? 0);
      const courseLate = Number(member.courseLate ?? 0);
      const courseAbsent = Number(member.courseAbsent ?? 0);

      const coursePenalty = courseLate * 0.5 + courseAbsent * 1.5;
      const attPenalty = attLate * 1.5 + attAbsent * 4.0;
      const totalPenalty = Number((coursePenalty + attPenalty).toFixed(1));

      // 上課完成度（10%）
      const courseRaw = Math.min(10, courseDone * 2.0 - coursePenalty);
      const courseScore = Math.max(0, Number(courseRaw.toFixed(1)));

      // 證照等級（10%）
      const certScore = calcCertScore(member);

      // 出勤與站場經歷（60%）
      const major = member.cupExp?.major || { regular: 0, post: 0, season: 0, total: 0 };
      const minor = member.cupExp?.minor || { regular: 0, post: 0, season: 0, total: 0 };
      const dev = Number(member.cupExp?.dev ?? 0);
      const pos = member.posExp || {};
      const posWeighted =
        Number(pos.PU ?? pos.MAIN ?? 0) * 1.2 +
        Number(pos.B1 ?? pos.VIDEO ?? 0) * 1.0 +
        Number(pos.B2 ?? pos.B3 ?? pos.TRAINEE ?? 0) * 0.9;

      const attRaw =
        attDone * 0.7 +
        major.post * 1.2 + major.total * 1.6 +
        minor.post * 0.7 + minor.total * 0.9 +
        dev * 0.25 +
        posWeighted * 0.3 -
        attPenalty;
      const attScore = Math.min(60, Math.max(0, Number(attRaw.toFixed(1))));

      // 裁判長／紀錄長評分（20%）
      const defaultChief = member.chiefScore !== undefined ? member.chiefScore : 16;
      const rawChief = chiefScoreOverride !== null && chiefScoreOverride !== undefined && chiefScoreOverride !== ''
        ? Number(chiefScoreOverride)
        : Number(defaultChief);
      const chiefScore = Math.min(20, Math.max(0, Number((isNaN(rawChief) ? 0 : rawChief).toFixed(1))));

      const total = Number((courseScore + certScore + attScore + chiefScore).toFixed(1));
      const canRecommendPromote = total >= PROMOTE_THRESHOLD;
      const canRefPromote = total >= REF_PROMOTE_THRESHOLD;

      return {
        courseScore,
        certScore,
        attScore,
        chiefScore,
        totalPenalty,
        total,
        canRefPromote,
        canRecommendPromote
      };
    }

    function formatKeepLabel(grade) { return grade === '育成' ? '維持育成' : `維持現有${grade}級`; }
    function parseTargetGrade(adj) {
      if (!adj || isKeepAction(adj)) return null;
      const target = adj.replace(/^(升級為|降級為)\s*/, '').trim();
      return GRADE_RANK[target] !== undefined ? target : null;
    }
    function resolveNewGrade(currentGrade, adj) {
      const target = parseTargetGrade(adj);
      return target !== null ? target : currentGrade;
    }

    const sampleMembers = [
      {
        id: 1,
        role: 'UMPIRE',
        roleLabel: '裁判員',
        name: '林志豪',
        number: '#18',
        ctbaGrade: 'B',
        sysGrade: '銀',
        attendanceTotal: 28,
        attendanceDone: 27,
        attendanceLate: 1,
        attendanceAbsent: 0,
        courseCount: 4,
        courseLate: 0,
        courseAbsent: 0,
        chiefScore: 11.5,
        cupExp: {
          major: { regular: 1, post: 0, season: 1, total: 2 },
          minor: { regular: 11, post: 1, season: 12, total: 24 },
          dev: 14
        },
        posExp: { PU: 7, B1: 8, B2: 6, B3: 6 },
        suitability: '累積經驗中',
        adj: '維持現有銀級',
        assessor: '裁判長',
        note: '場數夠但大聯盟與季後經驗少，建議先安排小聯盟與育成組場次練場。'
      },
      {
        id: 2,
        role: 'UMPIRE',
        roleLabel: '裁判員',
        name: '陳冠宇',
        number: '#07',
        ctbaGrade: 'A',
        sysGrade: '銀',
        attendanceTotal: 46,
        attendanceDone: 46,
        attendanceLate: 0,
        attendanceAbsent: 0,
        courseCount: 6,
        courseLate: 0,
        courseAbsent: 0,
        chiefScore: 14,
        cupExp: {
          major: { regular: 14, post: 5, season: 19, total: 38 },
          minor: { regular: 18, post: 3, season: 21, total: 42 },
          dev: 6
        },
        posExp: { PU: 18, B1: 10, B2: 9, B3: 9 },
        suitability: '可排高強度賽事',
        adj: '升級為 金',
        assessor: '裁判長',
        note: '大聯盟季後與例行賽事抗壓穩定，手動核定升級為金。'
      },
      {
        id: 3,
        role: 'SCORER',
        roleLabel: '紀錄員',
        name: '張雅婷',
        number: 'R03',
        ctbaGrade: 'B',
        sysGrade: '銀',
        attendanceTotal: 31,
        attendanceDone: 30,
        attendanceLate: 1,
        attendanceAbsent: 0,
        courseCount: 5,
        courseLate: 0,
        courseAbsent: 0,
        chiefScore: 13.5,
        cupExp: {
          major: { regular: 8, post: 2, season: 10, total: 20 },
          minor: { regular: 14, post: 2, season: 16, total: 32 },
          dev: 5
        },
        posExp: { MAIN: 19, VIDEO: 7, TRAINEE: 4 },
        suitability: '可排高強度賽事',
        adj: '升級為 金',
        assessor: '紀錄長',
        note: '守備失誤與投手自責分認定精準，可扛大聯盟盃賽，手動核定升級為金。'
      },
      {
        id: 4,
        role: 'SCORER',
        roleLabel: '紀錄員',
        name: '黃柏翰',
        number: 'R11',
        ctbaGrade: '',
        sysGrade: '銅',
        attendanceTotal: 12,
        attendanceDone: 10,
        attendanceLate: 2,
        attendanceAbsent: 1,
        courseCount: 2,
        courseLate: 0,
        courseAbsent: 1,
        chiefScore: 8,
        cupExp: {
          major: { regular: 0, post: 0, season: 0, total: 0 },
          minor: { regular: 4, post: 0, season: 4, total: 8 },
          dev: 8
        },
        posExp: { MAIN: 4, VIDEO: 3, TRAINEE: 3 },
        suitability: '適合一般賽事',
        adj: '降級為 育成',
        assessor: '紀錄長',
        note: '近期出勤異動較多且缺一堂紀錄課程，手動調整為育成。'
      },
      {
        id: 5,
        role: 'UMPIRE',
        roleLabel: '裁判員',
        name: '周宇軒',
        number: '#29',
        ctbaGrade: 'C',
        sysGrade: '育成',
        attendanceTotal: 6,
        attendanceDone: 6,
        attendanceLate: 0,
        attendanceAbsent: 0,
        courseCount: 2,
        courseLate: 0,
        courseAbsent: 0,
        chiefScore: 11,
        cupExp: {
          major: { regular: 0, post: 0, season: 0, total: 0 },
          minor: { regular: 0, post: 0, season: 0, total: 0 },
          dev: 6
        },
        posExp: { PU: 2, B1: 2, B2: 1, B3: 1 },
        suitability: '累積經驗中',
        adj: '升級為 銅',
        assessor: '裁判長',
        note: '育成組場次與講習皆達標，核定升級為銅級。'
      }
    ];

    const historyRecords = [
      { id: 'h1', year: '2026', date: '2026-10-18', memberId: 1, fromGrade: '銀', toGrade: '銀', adj: '維持現有銀級', suitability: '累積經驗中', assessor: '裁判長', score: 66.8, note: '場數夠但大聯盟與季後經驗少，建議先安排小聯盟與育成組場次練場。' },
      { id: 'h2', year: '2025', date: '2025-11-05', memberId: 1, fromGrade: '銅', toGrade: '銀', adj: '升級為 銀', suitability: '適合一般賽事', assessor: '裁判長', score: 86.2, note: '出勤穩定且完成裁判講習，核定升級為銀級。' },
      { id: 'h3', year: '2026', date: '2026-11-12', memberId: 2, fromGrade: '銀', toGrade: '金', adj: '升級為 金', suitability: '可排高強度賽事', assessor: '裁判長', score: 99.0, note: '大聯盟季後與例行賽事抗壓穩定，手動核定升級為金。' },
      { id: 'h4', year: '2024', date: '2024-09-22', memberId: 2, fromGrade: '銅', toGrade: '銀', adj: '升級為 銀', suitability: '適合一般賽事', assessor: '裁判長', score: 87.5, note: '小聯盟場次表現成熟，升為銀級。' },
      { id: 'h5', year: '2026', date: '2026-11-10', memberId: 3, fromGrade: '銀', toGrade: '金', adj: '升級為 金', suitability: '可排高強度賽事', assessor: '紀錄長', score: 96.0, note: '守備失誤與投手自責分認定精準，可扛大聯盟盃賽，手動核定升級為金。' },
      { id: 'h6', year: '2025', date: '2025-08-19', memberId: 3, fromGrade: '銅', toGrade: '銀', adj: '升級為 銀', suitability: '適合一般賽事', assessor: '紀錄長', score: 88.0, note: '紀錄實作測驗通過，升為銀級。' },
      { id: 'h7', year: '2026', date: '2026-11-01', memberId: 4, fromGrade: '銅', toGrade: '育成', adj: '降級為 育成', suitability: '適合一般賽事', assessor: '紀錄長', score: 31.8, note: '近期出勤異動較多且缺一堂紀錄課程，手動調整為育成。' },
      { id: 'h8', year: '2025', date: '2025-05-14', memberId: 4, fromGrade: '育成', toGrade: '銅', adj: '升級為 銅', suitability: '適合一般賽事', assessor: '紀錄長', score: 74.0, note: '完成基礎紀錄課程，升為銅級。' },
      { id: 'h9', year: '2026', date: '2026-10-29', memberId: 5, fromGrade: '育成', toGrade: '銅', adj: '升級為 銅', suitability: '累積經驗中', assessor: '裁判長', score: 24.7, note: '育成組場次與講習皆達標，核定升級為銅級。' }
    ];

    let editingId = null;
    let historyMemberId = null;
    let userEditedNote = false;
    let currentFilteredList = [];
    let batchDraftMap = {};
    let activeKpiFilter = { group: null, val: null };

    function toggleKpiFilter(group, val) {
      if (activeKpiFilter.group === group && activeKpiFilter.val === val) {
        activeKpiFilter = { group: null, val: null };
      } else {
        activeKpiFilter = { group, val };
      }
      syncKpiActiveStates();
      applyFilters();
    }

    function syncKpiActiveStates() {
      document.querySelectorAll('.kpi-card').forEach(card => {
        const g = card.getAttribute('data-kpi-group');
        const v = card.getAttribute('data-kpi-val');
        card.classList.toggle('active', activeKpiFilter.group === g && activeKpiFilter.val === v);
      });
    }

    function syncClearFilterBtn() {
      const q = document.getElementById('searchName').value.trim();
      const suit = document.getElementById('filterSuitability').value;
      const adj = document.getElementById('filterAdj').value;
      document.getElementById('clearFilterBtn').classList.toggle('visible', Boolean(q || suit || adj || activeKpiFilter.group !== null));
    }

    function clearAllFilters() {
      document.getElementById('searchName').value = '';
      document.getElementById('filterSuitability').value = '';
      document.getElementById('filterAdj').value = '';
      activeKpiFilter = { group: null, val: null };
      syncKpiActiveStates();
      applyFilters();
    }

    function appendHistoryRecord(member, prevGrade, nextGrade, nextAdj, nextSuit, nextAssessor, nextNote, totalScore) {
      const now = new Date();
      const yyyy = String(now.getFullYear());
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      historyRecords.unshift({
        id: `h_${Date.now()}_${member.id}`,
        year: yyyy,
        date: `${yyyy}-${mm}-${dd}`,
        memberId: member.id,
        fromGrade: prevGrade,
        toGrade: nextGrade,
        adj: nextAdj,
        suitability: nextSuit,
        assessor: nextAssessor,
        score: totalScore,
        note: nextNote
      });
    }

    function openHistoryModal(memberId) {
      const m = sampleMembers.find(x => Number(x.id) === Number(memberId));
      if (!m) return;
      historyMemberId = m.id;
      document.getElementById('historyTitle').textContent = `歷年升降及評語：${m.name}`;
      document.getElementById('historyMemberMeta').textContent = `身分：${m.roleLabel}（背號 ${m.number}）・目前等級：${formatCombinedGrade(m)}`;
      document.getElementById('hFilterYear').value = '';
      document.getElementById('hFilterType').value = '';
      renderHistoryList();
      document.getElementById('historyBackdrop').classList.add('open');
    }

    function closeHistoryModal() {
      document.getElementById('historyBackdrop').classList.remove('open');
    }

    function renderHistoryList() {
      if (historyMemberId === null) return;
      const yearVal = document.getElementById('hFilterYear').value;
      const typeVal = document.getElementById('hFilterType').value;

      const filtered = historyRecords.filter(rec => {
        if (Number(rec.memberId) !== Number(historyMemberId)) return false;
        if (yearVal && rec.year !== yearVal) return false;
        if (typeVal && !String(rec.adj || '').startsWith(typeVal)) return false;
        return true;
      });

      document.getElementById('historyCountSummary').textContent = `符合條件紀錄：${filtered.length} 筆`;
      const listEl = document.getElementById('historyList');
      if (!filtered.length) {
        listEl.innerHTML = `<div class="batch-empty-hint">該員在此篩選條件下尚無歷年紀錄。</div>`;
        return;
      }

      listEl.innerHTML = filtered.map(rec => `
        <div class="history-item">
          <div class="history-item-top">
            <span class="history-meta">${rec.date}・主責：${rec.assessor}</span>
            <div>${badgeAdj(rec.adj)}</div>
          </div>
          <div class="history-sub">
            <span>等級變動：<b>${formatGradeLabel(rec.fromGrade)} → ${formatGradeLabel(rec.toGrade)}</b></span>
            <span>適性：${badgeSuit(rec.suitability)}</span>
            ${rec.score !== undefined ? `<span>總分：<b>${rec.score}</b> 分${rec.score > PROMOTE_THRESHOLD ? '（★推薦晉級）' : ''}</span>` : ''}
          </div>
          <div class="history-note">${rec.note || '（無評語）'}</div>
        </div>
      `).join('');
    }

    function getCurrentMember() {
      return sampleMembers.find(x => Number(x.id) === Number(editingId)) || null;
    }

    function isKeepAction(adj) {
      return !adj || adj.startsWith('維持');
    }

    function getAdjOptionsHtmlForGrade(grade, selectedAdj) {
      const rank = GRADE_RANK[grade] ?? 2;
      const keepVal = formatKeepLabel(grade);

      const upOptions = [];
      if (rank < 3) upOptions.push('升級為 金');
      if (rank < 2) upOptions.push('升級為 銀');
      if (rank < 1) upOptions.push('升級為 銅');

      const downOptions = [];
      if (rank > 2) downOptions.push('降級為 銀');
      if (rank > 1) downOptions.push('降級為 銅');
      if (rank > 0) downOptions.push('降級為 育成');

      const allValid = [keepVal, ...upOptions, ...downOptions];
      const finalValue = (selectedAdj && allValid.includes(selectedAdj)) ? selectedAdj : keepVal;

      let html = `<optgroup label="維持"><option value="${keepVal}" ${finalValue === keepVal ? 'selected' : ''}>${keepVal}</option></optgroup>`;
      if (upOptions.length) {
        html += `<optgroup label="手動升級">${upOptions.map(o => `<option value="${o}" ${finalValue === o ? 'selected' : ''}>${o}</option>`).join('')}</optgroup>`;
      }
      if (downOptions.length) {
        html += `<optgroup label="手動降級">${downOptions.map(o => `<option value="${o}" ${finalValue === o ? 'selected' : ''}>${o}</option>`).join('')}</optgroup>`;
      }
      return { html, value: finalValue };
    }

    function buildAdjOptionsForMember(member, selectedAdj) {
      const selectEl = document.getElementById('fAdj');
      const built = getAdjOptionsHtmlForGrade(member ? member.sysGrade : '銀', selectedAdj);
      selectEl.innerHTML = built.html;
      selectEl.value = built.value;
    }

    function generatePresetNote(role, suitability, adj, grade) {
      const isScorer = role === 'SCORER';
      const domainFocus = isScorer ? '紀錄精準度與臨場應變' : '判決節奏與臨場抗壓';
      const practiceAction = isScorer ? '累積實戰紀錄經驗' : '累積實戰判決與站位輪轉經驗';

      let suitPhrase = '';
      if (suitability === '可排高強度賽事') {
        suitPhrase = `目前${domainFocus}已達高強度賽事需求，可排高強度賽事與關鍵戰役`;
      } else if (suitability === '累積經驗中') {
        suitPhrase = `目前仍在${practiceAction}階段，建議先安排一般或中低強度場次累積經驗`;
      } else {
        suitPhrase = `目前適合一般賽事，可依賽事強度與場次需求妥善排班`;
      }

      if (isKeepAction(adj)) {
        return `${suitPhrase}，${grade === '育成' ? '本次維持育成' : `本次維持現有${grade}級`}。`;
      }
      const target = parseTargetGrade(adj);
      const targetText = target === '育成' ? '育成' : `${target}級`;
      if (adj.startsWith('升級為')) return `${suitPhrase}，經考核核定升級為${targetText}。`;
      if (adj.startsWith('降級為')) return `${suitPhrase}，經考核調整降級為${targetText}，後續持續觀察。`;
      return `${suitPhrase}。`;
    }

    function updateMemberProfileCard(member, adj) {
      document.getElementById('profileRoleNumber').textContent = member ? `身分：${member.roleLabel}（背號 ${member.number}）` : '身分：-';
      document.getElementById('profileSysGrade').textContent = member ? `目前等級：${formatCombinedGrade(member)}` : '目前等級：-';
      let targetText = '維持現有級別';
      const target = parseTargetGrade(adj);
      if (target !== null) targetText = `${adj}（儲存後立即變更為${formatGradeLabel(target)}）`;
      else if (member) targetText = formatKeepLabel(member.sysGrade);
      document.getElementById('profileTargetGrade').textContent = `此次指定結果：${targetText}`;
    }

    function refreshDrawerScoreUI(member) {
      if (!member) return;
      const chiefInput = document.getElementById('fChiefScore');
      const s = calcMemberScore(member, chiefInput ? chiefInput.value : member.chiefScore);
      document.getElementById('sbCourse').textContent = `${s.courseScore} / 10`;
      document.getElementById('sbCert').textContent = `${s.certScore} / 10`;
      document.getElementById('sbAtt').textContent = `${s.attScore} / 60`;
      document.getElementById('sbPenalty').textContent = `-${s.totalPenalty} 分`;
      let badge = '';
      if (s.canRecommendPromote) badge = `<span class="promote-tag">★ 可推薦晉級</span>`;
      else if (s.canRefPromote) badge = `<span class="promote-tag" style="background:#dbeafe;color:#1d4ed8;border-color:#60a5fa;">◆ 可參考晉級</span>`;
      document.getElementById('sbTotalWrap').innerHTML = `<b style="color:${s.canRecommendPromote ? '#b45309' : (s.canRefPromote ? '#1d4ed8' : '#0f172a')};">${s.total}</b> 分${badge}`;
    }

    function onCriteriaChange() {
      const m = getCurrentMember();
      const role = m ? m.role : 'UMPIRE';
      const grade = m ? m.sysGrade : '銀';
      const suitability = document.getElementById('fSuitability').value;
      const adj = document.getElementById('fAdj').value;
      updateMemberProfileCard(m, adj);
      refreshDrawerScoreUI(m);
      if (!userEditedNote) {
        document.getElementById('fNote').value = generatePresetNote(role, suitability, adj, grade);
      }
    }

    function resetPresetNote() {
      userEditedNote = false;
      const m = getCurrentMember();
      document.getElementById('fNote').value = generatePresetNote(
        m ? m.role : 'UMPIRE',
        document.getElementById('fSuitability').value,
        document.getElementById('fAdj').value,
        m ? m.sysGrade : '銀'
      );
    }

    function getAllowedRoleFilter() {
      const demoRole = document.getElementById('demoRole').value;
      if (demoRole === 'CHIEF_UMPIRE') return 'UMPIRE';
      if (demoRole === 'CHIEF_SCORER') return 'SCORER';
      return 'ALL';
    }

    function onDemoRoleChange() {
      const demoRole = document.getElementById('demoRole').value;
      const descEl = document.getElementById('roleScopeDesc');
      const badgeEl = document.getElementById('lockedScopeBadge');
      if (demoRole === 'CHIEF_UMPIRE') {
        descEl.textContent = '目前身分：裁判長（僅顯示裁判員資料）';
        badgeEl.textContent = '範圍：僅裁判員';
      } else if (demoRole === 'CHIEF_SCORER') {
        descEl.textContent = '目前身分：紀錄長（僅顯示紀錄員資料）';
        badgeEl.textContent = '範圍：僅紀錄員';
      } else {
        descEl.textContent = '目前身分：管理員（顯示全部人員）';
        badgeEl.textContent = '範圍：裁判＋紀錄';
      }
      applyFilters();
    }

    function badgeSuit(val) {
      if (val === '可排高強度賽事') return `<span class="status-text t-high">${val}</span>`;
      if (val === '累積經驗中') return `<span class="status-text t-train">${val}</span>`;
      return `<span class="status-text t-sys">${val}</span>`;
    }

    function badgeAdj(val) {
      if (val.startsWith('升級')) return `<span class="status-text t-up">${val}</span>`;
      if (val.startsWith('降級')) return `<span class="status-text t-down">${val}</span>`;
      return `<span class="status-text t-sys">${val}</span>`;
    }

    function getScopedMembers() {
      const roleFilter = getAllowedRoleFilter();
      return sampleMembers.filter(m => roleFilter === 'ALL' || m.role === roleFilter);
    }

    function updateKpis(baseList) {
      const roleFilter = getAllowedRoleFilter();
      const summaryLabelEl = document.getElementById('kpiSummaryLabel');
      const breakdownEl = document.getElementById('kpiRoleBreakdown');

      if (roleFilter === 'UMPIRE') {
        summaryLabelEl.textContent = '目前裁判員人數';
        breakdownEl.style.display = 'none';
      } else if (roleFilter === 'SCORER') {
        summaryLabelEl.textContent = '目前紀錄員人數';
        breakdownEl.style.display = 'none';
      } else {
        summaryLabelEl.textContent = '目前清單總計';
        breakdownEl.style.display = '';
        document.getElementById('kpiUmpire').textContent = baseList.filter(x => x.role === 'UMPIRE').length;
        document.getElementById('kpiScorer').textContent = baseList.filter(x => x.role === 'SCORER').length;
      }

      document.getElementById('kpiTotal').textContent = baseList.length;
      document.getElementById('kpiRefPromote').textContent = baseList.filter(x => calcMemberScore(x).canRefPromote).length;
      document.getElementById('kpiPromote').textContent = baseList.filter(x => calcMemberScore(x).canRecommendPromote).length;

      [{ key: '金', countId: 'kpiGold' }, { key: '銀', countId: 'kpiSilver' }, { key: '銅', countId: 'kpiBronze' }, { key: '育成', countId: 'kpiDev' }]
        .forEach(g => { document.getElementById(g.countId).textContent = baseList.filter(x => x.sysGrade === g.key).length; });

      [{ key: 'A', countId: 'kpiCtbaA' }, { key: 'B', countId: 'kpiCtbaB' }, { key: 'C', countId: 'kpiCtbaC' }, { key: '', countId: 'kpiCtbaNone' }]
        .forEach(c => { document.getElementById(c.countId).textContent = baseList.filter(x => (x.ctbaGrade || '') === c.key).length; });
    }

    function applyFilters() {
      const q = document.getElementById('searchName').value.trim().toLowerCase();
      const suit = document.getElementById('filterSuitability').value;
      const adj = document.getElementById('filterAdj').value;

      const scoped = getScopedMembers();
      updateKpis(scoped);
      syncKpiActiveStates();
      syncClearFilterBtn();

      const list = scoped.filter(m => {
        const s = calcMemberScore(m);
        if (activeKpiFilter.group === 'league' && m.sysGrade !== activeKpiFilter.val) return false;
        if (activeKpiFilter.group === 'ctba' && (m.ctbaGrade || '') !== activeKpiFilter.val) return false;
        if (q && !(`${m.name}${m.number}`.toLowerCase().includes(q))) return false;
        if (suit && m.suitability !== suit) return false;
        if (adj) {
          if (adj === 'REF_PROMOTE') {
            if (!s.canRefPromote) return false;
          } else if (adj === 'RECOMMEND_PROMOTE') {
            if (!s.canRecommendPromote) return false;
          } else if (adj === '維持現有級別') {
            if (!isKeepAction(m.adj)) return false;
          } else if (m.adj !== adj) {
            return false;
          }
        }
        return true;
      });
      currentFilteredList = list;

      document.getElementById('evalTbody').innerHTML = list.map(m => {
        const s = calcMemberScore(m);
        return `
        <tr>
          <td class="nowrap">
            <b>${m.name}</b> <span style="color:#64748b; font-size:12px;">${m.number}</span>
            <span class="sub-stat">${m.roleLabel}</span>
          </td>
          <td class="nowrap">${formatDesktopGradeStack(m)}</td>
          <td class="nowrap">${formatAttCourseHtml(m)}</td>
          <td class="nowrap">${formatStationExpHtml(m)}</td>
          <td class="nowrap">
            <div>${badgeSuit(m.suitability)}</div>
            <div class="score-pill ${s.canRecommendPromote ? 'promote' : ''}">
              總分 ${s.total}${s.canRecommendPromote ? ' ★可推薦晉級' : (s.canRefPromote ? ' ◆可參考晉級' : '')}
            </div>
          </td>
          <td>
            <div>${badgeAdj(m.adj)}</div>
            <div class="eval-note">由${m.assessor}評：${m.note}</div>
          </td>
          <td class="sticky-action">
            <div class="action-group">
              <button class="btn" onclick="openEvalModal(${m.id})">考核／判定</button>
              <button class="btn sm" onclick="openHistoryModal(${m.id})">歷年紀錄</button>
            </div>
          </td>
        </tr>`;
      }).join('');

      document.getElementById('mobileCardList').innerHTML = list.map(m => {
        const s = calcMemberScore(m);
        return `
        <div class="m-card">
          <div class="m-card-head">
            <div>
              <span class="m-card-title">${m.name}</span>
              <span class="m-card-sub">${m.number}・${m.roleLabel}</span>
            </div>
            <div class="m-card-actions">
              <button class="btn sm" onclick="openHistoryModal(${m.id})">歷年紀錄</button>
              <button class="btn sm" onclick="openEvalModal(${m.id})">考核／判定</button>
            </div>
          </div>
          <div class="m-grid-3">
            <div class="m-box-left league ${getLeagueClass(m.sysGrade)}">${formatLeagueShort(m.sysGrade)}</div>
            <div class="m-box-left ctba ${getCtbaClass(m.ctbaGrade)}">${formatCtbaShort(m.ctbaGrade)}</div>
            <div class="m-box-right">
              ${badgeSuit(m.suitability)}
              ${badgeAdj(m.adj)}
              <span class="score-pill ${s.canRecommendPromote ? 'promote' : ''}">總分 ${s.total}${s.canRecommendPromote ? ' ★推薦晉級' : ''}</span>
            </div>
          </div>
          <div class="m-card-stats">
            ${formatAttCourseHtml(m)}
            ${formatStationExpHtml(m)}
          </div>
          <div class="m-card-note">
            <b>${m.assessor}：</b>${m.note}
          </div>
        </div>`;
      }).join('');
    }

    function openEvalModal(id) {
      const scoped = getScopedMembers();
      if (!scoped.length) return;
      const m = scoped.find(x => Number(x.id) === Number(id)) || scoped[0];
      editingId = m.id;
      userEditedNote = false;

      document.getElementById('drawerTitle').textContent = `考核與判定：${m.name}`;
      document.getElementById('fAssessor').value = m.assessor || (m.role === 'SCORER' ? '紀錄長' : '裁判長');
      document.getElementById('fSuitability').value = m.suitability;
      document.getElementById('fChiefScore').value = m.chiefScore ?? 12;
      buildAdjOptionsForMember(m, m.adj);
      const currentAdj = document.getElementById('fAdj').value;
      document.getElementById('fNote').value = m.note || generatePresetNote(m.role, m.suitability, currentAdj, m.sysGrade);
      updateMemberProfileCard(m, currentAdj);
      refreshDrawerScoreUI(m);
      document.getElementById('drawerBackdrop').classList.add('open');
    }

    function closeEvalModal() {
      document.getElementById('drawerBackdrop').classList.remove('open');
    }

    function saveEval() {
      const m = getCurrentMember();
      if (m) {
        const prevGrade = m.sysGrade;
        const nextAdj = document.getElementById('fAdj').value;
        const nextGrade = resolveNewGrade(m.sysGrade, nextAdj);
        const nextAssessor = document.getElementById('fAssessor').value;
        const nextSuit = document.getElementById('fSuitability').value;
        const nextChief = Math.min(20, Math.max(0, Number(document.getElementById('fChiefScore').value) || 0));
        const nextNote = document.getElementById('fNote').value.trim();

        m.assessor = nextAssessor;
        m.suitability = nextSuit;
        m.adj = nextAdj;
        m.chiefScore = nextChief;
        m.sysGrade = nextGrade;
        m.note = nextNote;

        const scoreObj = calcMemberScore(m, nextChief);
        appendHistoryRecord(m, prevGrade, nextGrade, nextAdj, nextSuit, nextAssessor, nextNote, scoreObj.total);
      }
      closeEvalModal();
      applyFilters();
    }

    function ensureBatchDraft(member) {
      if (!batchDraftMap[member.id]) {
        const built = getAdjOptionsHtmlForGrade(member.sysGrade, member.adj);
        batchDraftMap[member.id] = {
          suitability: member.suitability,
          adj: built.value,
          chiefScore: member.chiefScore ?? 12,
          note: member.note || generatePresetNote(member.role, member.suitability, built.value, member.sysGrade),
          customNote: false
        };
      }
      return batchDraftMap[member.id];
    }

    function openBatchModal() {
      const candidates = currentFilteredList.length ? currentFilteredList : getScopedMembers();
      const roleFilter = getAllowedRoleFilter();
      batchDraftMap = {};

      document.getElementById('batchScopeInfo').textContent =
        roleFilter === 'UMPIRE' ? '適用範圍：裁判員（目前篩選清單）' :
        roleFilter === 'SCORER' ? '適用範圍：紀錄員（目前篩選清單）' :
        '適用範圍：目前篩選清單人員';

      document.getElementById('batchCheckList').innerHTML = candidates.map(m => {
        const s = calcMemberScore(m);
        return `
        <label class="batch-check-item">
          <input type="checkbox" class="batch-member-cb" value="${m.id}" checked onchange="onBatchCheckToggle()" />
          <span class="batch-check-text">${m.name}（${m.number}・${m.roleLabel}・${formatCombinedGrade(m)}・總分 ${s.total}${s.canRecommendPromote ? ' ★' : ''}）</span>
        </label>`;
      }).join('');

      renderBatchIndividualCards();
      document.getElementById('batchBackdrop').classList.add('open');
    }

    function closeBatchModal() {
      document.getElementById('batchBackdrop').classList.remove('open');
    }

    function getCheckedBatchMembers() {
      return Array.from(document.querySelectorAll('.batch-member-cb:checked'))
        .map(cb => sampleMembers.find(m => Number(m.id) === Number(cb.value)))
        .filter(Boolean);
    }

    function onBatchCheckToggle() { renderBatchIndividualCards(); }
    function setAllBatchChecks(checked) {
      document.querySelectorAll('.batch-member-cb').forEach(cb => { cb.checked = checked; });
      renderBatchIndividualCards();
    }

    function renderBatchIndividualCards() {
      const checkedMembers = getCheckedBatchMembers();
      document.getElementById('batchSelectedCount').textContent =
        `已勾選：${checkedMembers.length} 人（下方逐人獨立設定，最後一次送出更新）`;

      const container = document.getElementById('batchIndividualList');
      if (!checkedMembers.length) {
        container.innerHTML = `<div class="batch-empty-hint">尚未勾選人員，請先在上方勾選要處理的成員。</div>`;
        return;
      }

      container.innerHTML = checkedMembers.map(m => {
        const draft = ensureBatchDraft(m);
        const adjBuilt = getAdjOptionsHtmlForGrade(m.sysGrade, draft.adj);
        draft.adj = adjBuilt.value;
        const s = calcMemberScore(m, draft.chiefScore);

        return `
          <div class="batch-person-card" data-member-id="${m.id}">
            <div class="batch-person-head">
              <div>
                <span class="batch-person-title">${m.name}</span>
                <span class="batch-person-meta">${m.number}・${m.roleLabel}・${formatCombinedGrade(m)}</span>
                <span id="bScoreTag_${m.id}" class="score-pill ${s.canRecommendPromote ? 'promote' : ''}">
                  總分 ${s.total}${s.canRecommendPromote ? ' ★可推薦晉級' : (s.canRefPromote ? ' ◆可參考晉級' : '')}
                </span>
              </div>
              <button type="button" class="btn sm" onclick="resetBatchPersonPreset(${m.id})">重設預設句</button>
            </div>
            <div class="batch-person-grid-3">
              <div class="form-group">
                <label for="bSuit_${m.id}">盃賽適性</label>
                <select id="bSuit_${m.id}" onchange="onBatchPersonChange(${m.id})">
                  <option value="累積經驗中" ${draft.suitability === '累積經驗中' ? 'selected' : ''}>累積經驗中</option>
                  <option value="適合一般賽事" ${draft.suitability === '適合一般賽事' ? 'selected' : ''}>適合一般賽事</option>
                  <option value="可排高強度賽事" ${draft.suitability === '可排高強度賽事' ? 'selected' : ''}>可排高強度賽事</option>
                </select>
              </div>
              <div class="form-group">
                <label for="bAdj_${m.id}">升／降級判定</label>
                <select id="bAdj_${m.id}" onchange="onBatchPersonChange(${m.id})">${adjBuilt.html}</select>
              </div>
              <div class="form-group">
                <label for="bChief_${m.id}">主管(0~15)</label>
                <input id="bChief_${m.id}" type="number" min="0" max="20" step="0.5" value="${draft.chiefScore}" oninput="onBatchPersonChange(${m.id})" />
              </div>
            </div>
            <div style="font-size:11.5px; color:#64748b; font-weight:700;">
              上課 <b>${s.courseScore}</b>/10 ＋ 證照 <b>${s.certScore}</b>/10 ＋ 出勤站場 <b>${s.attScore}</b>/60 ＋ 評分 <b id="bChiefLbl_${m.id}">${s.chiefScore}</b>/20（扣 <b>-${s.totalPenalty}</b>）
            </div>
            <div class="form-group">
              <label for="bNote_${m.id}">考核評語</label>
              <textarea id="bNote_${m.id}" rows="2" oninput="onBatchPersonNoteInput(${m.id})" placeholder="填寫該員觀察重點或評語...">${draft.note}</textarea>
            </div>
          </div>
        `;
      }).join('');
    }

    function onBatchPersonChange(id) {
      const m = sampleMembers.find(x => Number(x.id) === Number(id));
      if (!m) return;
      const draft = ensureBatchDraft(m);
      const suitEl = document.getElementById(`bSuit_${id}`);
      const adjEl = document.getElementById(`bAdj_${id}`);
      const chiefEl = document.getElementById(`bChief_${id}`);
      const noteEl = document.getElementById(`bNote_${id}`);

      draft.suitability = suitEl.value;
      draft.adj = adjEl.value;
      draft.chiefScore = chiefEl ? chiefEl.value : draft.chiefScore;

      const s = calcMemberScore(m, draft.chiefScore);
      const tag = document.getElementById(`bScoreTag_${id}`);
      if (tag) {
        tag.className = `score-pill ${s.canRecommendPromote ? 'promote' : ''}`;
        tag.textContent = `總分 ${s.total}${s.canRecommendPromote ? ' ★可推薦晉級' : (s.canRefPromote ? ' ◆可參考晉級' : '')}`;
      }
      const lbl = document.getElementById(`bChiefLbl_${id}`);
      if (lbl) lbl.textContent = s.chiefScore;

      if (!draft.customNote) {
        draft.note = generatePresetNote(m.role, draft.suitability, draft.adj, m.sysGrade);
        noteEl.value = draft.note;
      }
    }

    function onBatchPersonNoteInput(id) {
      const m = sampleMembers.find(x => Number(x.id) === Number(id));
      if (!m) return;
      const draft = ensureBatchDraft(m);
      draft.customNote = true;
      draft.note = document.getElementById(`bNote_${id}`).value;
    }

    function resetBatchPersonPreset(id) {
      const m = sampleMembers.find(x => Number(x.id) === Number(id));
      if (!m) return;
      const draft = ensureBatchDraft(m);
      draft.customNote = false;
      draft.note = generatePresetNote(m.role, draft.suitability, draft.adj, m.sysGrade);
      const noteEl = document.getElementById(`bNote_${id}`);
      if (noteEl) noteEl.value = draft.note;
    }

    function saveBatchEval() {
      const checkedMembers = getCheckedBatchMembers();
      if (!checkedMembers.length) {
        alert('請至少勾選一位人員');
        return;
      }

      checkedMembers.forEach(m => {
        const draft = ensureBatchDraft(m);
        const suitEl = document.getElementById(`bSuit_${m.id}`);
        const adjEl = document.getElementById(`bAdj_${m.id}`);
        const chiefEl = document.getElementById(`bChief_${m.id}`);
        const noteEl = document.getElementById(`bNote_${m.id}`);

        const prevGrade = m.sysGrade;
        const nextSuit = suitEl ? suitEl.value : draft.suitability;
        const nextAdj = adjEl ? adjEl.value : draft.adj;
        const nextChief = Math.min(20, Math.max(0, Number(chiefEl ? chiefEl.value : draft.chiefScore) || 0));
        const nextNote = (noteEl ? noteEl.value.trim() : draft.note.trim()) || generatePresetNote(m.role, nextSuit, nextAdj, m.sysGrade);
        const nextGrade = resolveNewGrade(m.sysGrade, nextAdj);
        const nextAssessor = m.role === 'SCORER' ? '紀錄長' : '裁判長';

        m.suitability = nextSuit;
        m.adj = nextAdj;
        m.chiefScore = nextChief;
        m.sysGrade = nextGrade;
        m.assessor = nextAssessor;
        m.note = nextNote;

        const scoreObj = calcMemberScore(m, nextChief);
        appendHistoryRecord(m, prevGrade, nextGrade, nextAdj, nextSuit, nextAssessor, nextNote, scoreObj.total);
      });

      closeBatchModal();
      applyFilters();
    }

    applyFilters();
  
    const STORAGE_KEY_V23 = 'BBT_ATT_EVAL_V2_4_FULL_STATE';
    const DEFAULT_MEMBERS_V23 = structuredClone(sampleMembers);
    const DEFAULT_HISTORY_V23 = structuredClone(historyRecords);

    function showToast(msg) {
      const el = document.getElementById('toastMsg');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
    }

    function persistV23() {
      try {
        localStorage.setItem(STORAGE_KEY_V23, JSON.stringify({
          members: sampleMembers,
          history: historyRecords
        }));
      } catch (e) {}
    }

    function restoreV23() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_V23);
        if (!raw) return;
        const data = JSON.parse(raw);
        if (Array.isArray(data.members) && data.members.length) {
          sampleMembers.splice(0, sampleMembers.length, ...data.members);
        }
        if (Array.isArray(data.history)) {
          historyRecords.splice(0, historyRecords.length, ...data.history);
        }
      } catch (e) {}
    }

    if (typeof saveEval === 'function') {
      const __origSaveEval = saveEval;
      saveEval = function() { __origSaveEval(); persistV23(); showToast('已儲存考核判定並寫入歷年紀錄'); };
    }
    if (typeof saveBatchEval === 'function') {
      const __origSaveBatchEval = saveBatchEval;
      saveBatchEval = function() { __origSaveBatchEval(); persistV23(); showToast('批次審核已更新並儲存'); };
    }

    function openAddMemberModal() {
      document.getElementById('nmName').value = '';
      document.getElementById('nmNumber').value = '';
      document.getElementById('nmChief').value = '12';
      document.getElementById('addMemberBackdrop').classList.add('open');
    }
    function closeAddMemberModal() {
      document.getElementById('addMemberBackdrop').classList.remove('open');
    }
    function saveNewMember() {
      const name = document.getElementById('nmName').value.trim();
      if (!name) { alert('請輸入姓名'); return; }
      const role = document.getElementById('nmRole').value;
      const sysGrade = document.getElementById('nmSysGrade').value;
      const ctbaGrade = document.getElementById('nmCtba').value;
      const chiefScore = Math.min(15, Math.max(0, Number(document.getElementById('nmChief').value) || 0));
      const number = document.getElementById('nmNumber').value.trim() || `#${Math.floor(Math.random() * 89 + 10)}`;
      const nextId = sampleMembers.reduce((max, x) => Math.max(max, Number(x.id) || 0), 0) + 1;
      sampleMembers.push({
        id: nextId,
        role,
        roleLabel: role === 'SCORER' ? '紀錄員' : '裁判員',
        name,
        number,
        ctbaGrade,
        sysGrade,
        attendanceTotal: 0,
        attendanceDone: 0,
        attendanceLate: 0,
        attendanceAbsent: 0,
        courseCount: 0,
        courseLate: 0,
        courseAbsent: 0,
        chiefScore,
        cupExp: {
          major: { regular: 0, post: 0, season: 0, total: 0 },
          minor: { regular: 0, post: 0, season: 0, total: 0 },
          dev: 0
        },
        posExp: role === 'SCORER' ? { MAIN: 0, VIDEO: 0, TRAINEE: 0 } : { PU: 0, B1: 0, B2: 0, B3: 0 },
        suitability: '累積經驗中',
        adj: formatKeepLabel(sysGrade),
        assessor: role === 'SCORER' ? '紀錄長' : '裁判長',
        note: '新加入人員，建議先安排一般或育成組場次累積經驗。'
      });
      persistV23();
      closeAddMemberModal();
      applyFilters();
      showToast(`已新增 ${name}`);
    }

    function exportCsv() {
      const headers = ['姓名','背號','角色','聯盟級別','棒協證照','出勤','上課','主管自評','總分','盃賽適性','升/降級判定'];
      const lines = [headers.join(',')];
      (currentFilteredList.length ? currentFilteredList : getScopedMembers()).forEach(m => {
        const s = calcMemberScore(m);
        lines.push([m.name, m.number, m.roleLabel, m.sysGrade, m.ctbaGrade || '無', m.attendanceDone ?? 0, m.courseCount ?? 0, m.chiefScore ?? 0, s.total, m.suitability, m.adj].join(','));
      });
      const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'bbt_eval_v2_3_full.csv';
      a.click();
      showToast('已匯出 CSV');
    }

    function exportJson() {
      const blob = new Blob([JSON.stringify({ members: sampleMembers, history: historyRecords }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'bbt_eval_v2_3_full_backup.json';
      a.click();
      showToast('已下載 JSON 備份');
    }

    function importJson(ev) {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const data = JSON.parse(r.result);
          if (Array.isArray(data.members)) sampleMembers.splice(0, sampleMembers.length, ...data.members);
          if (Array.isArray(data.history)) historyRecords.splice(0, historyRecords.length, ...data.history);
          persistV23();
          applyFilters();
          showToast('已匯入 JSON 備份');
        } catch { alert('JSON 格式錯誤'); }
      };
      r.readAsText(f);
    }

    function resetDemoStorage() {
      if (!confirm('確定要重設為原始 v2 預設資料嗎？')) return;
      localStorage.removeItem(STORAGE_KEY_V23);
      sampleMembers.splice(0, sampleMembers.length, ...structuredClone(DEFAULT_MEMBERS_V23));
      historyRecords.splice(0, historyRecords.length, ...structuredClone(DEFAULT_HISTORY_V23));
      applyFilters();
      showToast('已重設為預設資料');
    }

    restoreV23();
    applyFilters();

  </script>

  <!-- 新增人員抽屜（v2.3） -->
  <div id="addMemberBackdrop" class="drawer-backdrop" onclick="if(event.target===this) closeAddMemberModal()">
    <div class="drawer">
      <h2>+ 新增考核人員</h2>
      <div class="form-group"><label for="nmName">姓名</label><input id="nmName" type="text" placeholder="例如：王大明" /></div>
      <div class="form-group"><label for="nmNumber">背號／編號</label><input id="nmNumber" type="text" placeholder="例如：#42 或 R15" /></div>
      <div class="form-group">
        <label for="nmRole">角色</label>
        <select id="nmRole">
          <option value="UMPIRE">裁判員</option>
          <option value="SCORER">紀錄員</option>
        </select>
      </div>
      <div class="form-group">
        <label for="nmSysGrade">聯盟級別</label>
        <select id="nmSysGrade">
          <option value="育成">育成</option>
          <option value="銅">銅</option>
          <option value="銀">銀</option>
          <option value="金">金</option>
        </select>
      </div>
      <div class="form-group">
        <label for="nmCtba">中華民國棒球協會證照</label>
        <select id="nmCtba">
          <option value="">無</option>
          <option value="C">C</option>
          <option value="B">B</option>
          <option value="A">A</option>
        </select>
      </div>
      <div class="form-group"><label for="nmChief">初始主管自評分數（0～15）</label><input id="nmChief" type="number" min="0" max="20" step="0.5" value="12" /></div>
      <div class="drawer-footer">
        <button class="btn" onclick="closeAddMemberModal()">取消</button>
        <button class="btn primary" onclick="saveNewMember()">新增並儲存</button>
      </div>
    </div>
  </div>
  <div id="toastMsg" class="toast-msg"></div>

</body>
</html>
