// hm: 時間数(小数)を "Xh Ym" 形式に変換
function hm(h) {
  if (h === null || h === undefined || h === '' || isNaN(h)) return '—';
  const total = Math.round(Number(h) * 60);
  if (total === 0) return '0h';
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return mm ? `${hh}h${mm}m` : `${hh}h`;
}

// ============================================================
// weekly.js  ―  週次集計・週マタギ残業詳細
// ============================================================

// 週40h超残業の日別帰属は data.js の attributeWeeklyOT() を使用（定義の重複を排除）

function renderWeekly(year, month) {
  const rows = activeEmployeesExpanded().map(emp => {
    const extended = getExtendedDailyList(emp.id, year, month);
    const result   = calcWeeklyOT(extended, year, month);
    return { emp, result };
  });

  return `
  <div class="section-header">
    <div class="section-title">📅 週次集計（週マタギ残業） ― ${year}年${month}月</div>
    <button class="btn-outline" onclick="exportWeeklyCSV(${year},${month})">CSV出力</button>
  </div>

  <div class="alert alert-info">
    <span>⚠️</span>
    <div><strong>週マタギ計算について</strong><br>
    労基法は「週」単位（月曜〜日曜）で40時間を管理します。月をまたぐ週は、累計40時間を超えた「日」が属する給与月に週次残業を計上します。<br>
    🔴 <strong>法定休日：木曜日</strong>（35%割増）　🟠 <strong>法定外休日：水曜日</strong>（週40h超分のみ25%）</div>
  </div>

  <div class="card">
    <div class="card-title">月次サマリ（全員）</div>
    <div class="table-wrap"><table>
      <thead><tr>
        <th class="tl">氏名</th><th>雇用区分</th><th>店舗</th>
        <th>実働合計</th><th>週40h超<br>残業(h)</th><th>深夜(h)</th><th>休日(h)</th>
        <th>出勤日数</th><th>36協定</th>
      </tr></thead>
      <tbody>
      ${rows.map(({ emp, result }) => {
        const r36  = check36(emp.id, year, month);
        const badge = r36.alerts.some(a=>a.level==='danger')
          ? '<span class="badge badge-red">超過</span>'
          : r36.alerts.some(a=>a.level==='warn')
          ? '<span class="badge badge-yellow">要注意</span>'
          : '<span class="badge badge-green">正常</span>';
        const cls = r36.alerts.some(a=>a.level==='danger') ? 'danger-row'
                  : r36.alerts.some(a=>a.level==='warn')   ? 'warning-row' : '';
        return `<tr class="${cls}">
          <td class="tl">${emp.name}</td>
          <td>${emp.type}</td>
          <td>${emp.store||'—'}</td>
          <td>${hm(result.totalActual)}</td>
          <td><strong>${hm(result.monthOT)}</strong></td>
          <td>${hm(result.monthMidnight)}</td>
          <td>${hm(result.monthHoliday)}</td>
          <td>${getMonthSummary(emp.id,year,month).workDays}日</td>
          <td>${badge}</td>
        </tr>`;
      }).join('')}
      </tbody>
    </table></div>
  </div>

  <div class="card">
    <div class="card-title">週別詳細</div>
    <div class="form-group" style="margin-bottom:12px">
      <select id="weekEmpSel" onchange="renderWeekDetail(${year},${month})" style="border:1px solid #dce3ec;border-radius:6px;padding:5px 10px;font-family:inherit;font-size:13px">
        ${activeEmployeesExpanded().map(e=>`<option value="${e.id}">${e.name}</option>`).join('')}
      </select>
    </div>
    <div id="weekDetailWrap"></div>
  </div>`;
}

function isCrossMonthCheck(days, startDate, endDate) {
  return days.some(d => d.date < startDate || d.date > endDate) &&
         days.some(d => d.date >= startDate && d.date <= endDate);
}

function renderWeekDetail(year, month) {
  const sel = document.getElementById('weekEmpSel');
  if (!sel) return;
  const rawId = sel.value;
  const isBothId = rawId.includes('_enya') || rawId.includes('_marco');
  const empId = isBothId ? rawId : parseInt(rawId);
  const emp   = activeEmployeesExpanded().find(e => String(e.id) === String(empId));
  if (!emp) return;

  const extended = getExtendedDailyList(empId, year, month);
  const result   = calcWeeklyOT(extended, year, month);
  const DOW = ['日','月','火','水','木','金','土'];

  // 週ごとの日別詳細も表示
  const byWeek = {};
  for (const d of extended) {
    const dt  = new Date(d.date);
    const day = dt.getDay() || 7;
    const mon = new Date(dt); mon.setDate(dt.getDate()-day+1);
    const wk  = mon.toISOString().slice(0,10);
    if (!byWeek[wk]) byWeek[wk] = [];
    byWeek[wk].push(d);
  }

  let html = '';
  for (const wkStart of Object.keys(byWeek).sort()) {
    const days   = byWeek[wkStart];
    const endDt  = new Date(wkStart); endDt.setDate(endDt.getDate()+6);
    const wkEnd  = endDt.toISOString().slice(0,10);
    // 週全日の合計（月マタギでも全部合算 → 法的に正しい週40h判定）
    const allActualMins = days.reduce((s,d)=>s+Math.round((d.actual||0)*60),0);
    const wkActualAll   = allActualMins / 60;

    // 給与期間内の日だけ（表示・深夜・休日は当月分のみ）
    const { startDate, endDate } = getPayPeriod(year, month);
    const inPeriod     = days.filter(d => d.date >= startDate && d.date <= endDate);
    const inPeriodMins = inPeriod.reduce((s,d)=>s+Math.round((d.actual||0)*60),0);

    // 当月表示用の実働（当月期間分のみ）
    const wkActual = inPeriodMins / 60;

    // 月マタギ種別判定
    const isCrossMonth = isCrossMonthCheck(days, startDate, endDate);

    const wkMidnight = inPeriod.reduce((s,d)=>s+Math.round((d.midnight||0)*60),0)/60;
    const wkHoliday  = inPeriod.reduce((s,d)=>s+Math.round((d.holiday||0)*60),0)/60;

    // 週40h超残業を日別に帰属し、当月給与期間内の日の分だけ計上する。
    // 按分・翌月送りの分岐は廃止（旧方式は期末マタギで全額翌月送り／
    // 期首マタギで按分となっており、差額が計上漏れになるバグがあった）
    const otByDate = attributeWeeklyOT(days);
    let wkOTmins = 0;
    for (const [dDate, mins] of Object.entries(otByDate)) {
      if (dDate >= startDate && dDate <= endDate) wkOTmins += mins;
    }
    const wkOT = wkOTmins / 60;

    html += `
    <div style="margin-bottom:16px">
      <div style="font-weight:700;color:var(--primary);margin-bottom:6px;display:flex;align-items:center;gap:8px">
        📅 ${wkStart.replace(/-/g,'/')} 〜 ${wkEnd.replace(/-/g,'/')}
        ${isCrossMonth?'<span class="badge badge-yellow">月マタギ週</span>':''}
        <span style="margin-left:auto">週実働：${hm(wkActualAll)}${isCrossMonth?` <span style="font-size:11px;color:#888">（当月${hm(wkActual)}）</span>`:''} ／ 残業：<strong style="color:${wkOT>0?'var(--danger)':'inherit'}">${hm(wkOT)}</strong></span>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>日付</th><th>曜日</th><th>当月</th><th>実働(h)</th><th>深夜(h)</th><th>休日</th><th>週超残業</th><th>備考</th></tr></thead>
        <tbody>
        ${days.map(d=>{
          const dt = new Date(d.date);
          const dow = dt.getDay();
          const inMonth = isInPayPeriod(d.date, year, month);
          const dayWkOT = otByDate[d.date] ? hm(otByDate[d.date]/60) : '';
          return `<tr ${!inMonth?'style="opacity:0.5"':''}>
            <td>${d.date.replace(/-/g,'/')}</td>
            <td style="color:${dow===0?'#c0392b':dow===6?'#2980b9':'inherit'}">${DOW[dow]}</td>
            <td>${inMonth?'✓':d.date < startDate ? '前月' : '翌月'}</td>
            <td>${hm(d.actual||0)}</td>
            <td>${hm(d.midnight||0)}</td>
            <td>${d.holiday?'●':''}</td>
            <td>${dayWkOT ? '<strong style="color:var(--danger)">'+dayWkOT+'</strong>' : ''}</td>
            <td>${d.note||''}</td>
          </tr>`;
        }).join('')}
        </tbody>
        <tfoot><tr class="total-row">
          <td colspan="3">週計</td>
          <td>${hm(wkActual)}</td>
          <td>${hm(wkMidnight)}</td>
          <td>${hm(wkHoliday)}</td>
          <td colspan="2">残業：<strong>${hm(wkOT)}</strong></td>
        </tr></tfoot>
      </table></div>
    </div>`;
  }

  document.getElementById('weekDetailWrap').innerHTML = html || '<p>勤怠データがありません</p>';
}

function exportWeeklyCSV(year, month) {
  const header = ['氏名','雇用区分','店舗','実働合計(h)','週40h超残業(h)','深夜(h)','休日(h)','出勤日数'];
  const rows = activeEmployeesExpanded().map(emp => {
    const r = calcWeeklyOT(getExtendedDailyList(emp.id, year, month), year, month);
    const s = getMonthSummary(emp.id, year, month);
    return [emp.name, emp.type, emp.store||'', r.totalActual, r.monthOT, r.monthMidnight, r.monthHoliday, s.workDays];
  });
  const csv = [header,...rows].map(r=>r.join(',')).join('\n');
  dlFile(`週次集計_${year}年${month}月.csv`, csv, 'text/csv');
}

// 月次勤怠ページ
function renderMonthly(year, month) {
  // noMerge=true：両店スタッフは【本店】【マルコ】各行にその店舗の実働のみを表示
  const rows = activeEmployeesExpanded().map(emp => {
    const s = getMonthSummary(emp.id, year, month, true);
    return { emp, s };
  });
  const totals = rows.reduce((acc, { s }) => {
    acc.workDays   += s.workDays;
    acc.totalActual += s.totalActual;
    acc.monthOT    += s.monthOT;
    acc.monthMidnight += s.monthMidnight;
    acc.monthHoliday  += s.monthHoliday;
    acc.paidDays   += s.paidDays;
    acc.absentDays += s.absentDays;
    return acc;
  }, { workDays:0, totalActual:0, monthOT:0, monthMidnight:0, monthHoliday:0, paidDays:0, absentDays:0 });

  return `
  <div class="section-header">
    <div class="section-title">📋 月次勤怠一覧 ― ${year}年${month}月</div>
    <button class="btn-outline" onclick="exportMonthlyCSV(${year},${month})">CSV出力</button>
  </div>
  <div class="card">
    <div class="table-wrap"><table>
      <thead><tr>
        <th>No</th><th class="tl">氏名</th><th>雇用</th><th>店舗</th>
        <th>出勤日数</th><th>有給日数</th><th>欠勤日数</th>
        <th>実働(h)</th><th>週残業(h)</th><th>深夜(h)</th><th>休日(h)</th>
        <th>遅刻(h)</th>
      </tr></thead>
      <tbody>
      ${rows.map(({emp,s})=>`<tr>
        <td>${emp.id}</td>
        <td class="tl">${emp.name}</td>
        <td>${emp.type}</td>
        <td>${emp.store||'—'}</td>
        <td>${s.workDays}</td>
        <td>${s.paidDays}</td>
        <td>${s.absentDays}</td>
        <td>${hm(s.totalActual)}</td>
        <td><strong>${hm(s.monthOT)}</strong></td>
        <td>${hm(s.monthMidnight)}</td>
        <td>${hm(s.monthHoliday)}</td>
        <td>${s.lateDays}</td>
      </tr>`).join('')}
      </tbody>
      <tfoot><tr class="total-row">
        <td colspan="4">合計</td>
        <td>${totals.workDays}</td>
        <td>${totals.paidDays}</td>
        <td>${totals.absentDays}</td>
        <td>${hm(totals.totalActual)}</td>
        <td><strong>${hm(totals.monthOT)}</strong></td>
        <td>${hm(totals.monthMidnight)}</td>
        <td>${hm(totals.monthHoliday)}</td>
        <td>—</td>
      </tr></tfoot>
    </table></div>
  </div>`;
}

function exportMonthlyCSV(year, month) {
  const header = ['No','氏名','雇用区分','出勤日数','有給日数','欠勤日数','実働(h)','週残業(h)','深夜(h)','休日(h)'];
  // 【R8.12.21】全員「氏名【本店】／氏名【マルコ】」の店ごとの行で出す（実際に働いた店の実働）。
  // WCSAのインセンティブ按分はこの行の店名で、その店の実働だけを使う。
  const r2 = v => Math.round((v || 0) * 100) / 100;
  const rows = [];
  for (const emp of activeEmployeesExpanded()) {
    const s = getMonthSummary(emp.id, year, month, true);
    if (String(emp.id).includes('_')) {   // 両店スタッフ（キーで店が分かれている）
      rows.push([emp.id, emp.name, emp.type, s.workDays, s.paidDays, s.absentDays, s.totalActual, s.monthOT, s.monthMidnight, s.monthHoliday]);
      continue;
    }
    const sp = getMonthStoreSplit(emp, year, month);
    const home = emp.store === 'マルコ' ? 'マルコ' : '本店';
    const other = home === '本店' ? 'マルコ' : '本店';
    // 所属店の行：有給・欠勤・週残業（人ごとの値）はこちらに載せる
    rows.push([emp.id, `${emp.name}【${home}】`, emp.type, sp[home].days, s.paidDays, s.absentDays,
      r2(sp[home].actual), s.monthOT, r2(sp[home].midnight), r2(sp[home].holiday)]);
    if (sp[other].days > 0 || sp[other].actual > 0) {
      rows.push([emp.id, `${emp.name}【${other}】`, emp.type, sp[other].days, 0, 0,
        r2(sp[other].actual), 0, r2(sp[other].midnight), r2(sp[other].holiday)]);
    }
  }
  const csv = [header,...rows].map(r=>r.join(',')).join('\n');
  dlFile(`月次勤怠_${year}年${month}月.csv`, csv, 'text/csv');
}
