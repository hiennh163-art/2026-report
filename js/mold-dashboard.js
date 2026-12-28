/**
 * mold-dashboard.js — Logic chính cho Master Executive Dashboard (index.html)
 * Toàn bộ số liệu từ MoldDataset (js/shared-data.js) — File nguồn 2026新项目情况汇总 updated 20261003.xlsx
 */
(function () {
  'use strict';

  const D = window.MoldDataset;
  const CS = window.ChartSystem;
  const charts = {};
  const state = {
    customer: 'ALL',
    status: 'ALL',
    moldType: 'ALL',
    factory: 'ALL',
    search: '',
    monthlyMode: '2026_S5',   // '2026_S5' | '2026_S1' | 'COMPARE'
    factoryMode: 'SHEET5',    // 'SHEET5' | 'BYBU'
    rankingMode: 'qty'        // 'qty' | 'mod' | 'trial'
  };

  function statusClass(st) {
    const s = (st || '').toUpperCase();
    if (s === 'MP') return 'st-mp';
    if (s === 'PP') return 'st-pp';
    if (s === 'QB') return 'st-qb';
    if (s === 'EB') return 'st-eb';
    if (s === 'ESB') return 'st-esb';
    if (s === 'T1') return 'st-t1';
    if (s.includes('T0')) return 'st-t0';
    if (s === 'DFM') return 'st-dfm';
    return 'st-proc';
  }

  function typeBadge(t) {
    return t === '新模'
      ? '<span class="st-pill type-new">New · 新模</span>'
      : '<span class="st-pill type-dt">DT · 复制</span>';
  }

  function avgNonNull(arr) {
    const valid = arr.filter((v) => typeof v === 'number' && !isNaN(v));
    if (!valid.length) return null;
    return valid.reduce((a, b) => a + b, 0) / valid.length;
  }

  function getFilteredProjects() {
    const q = state.search.trim().toLowerCase();
    return D.projects.filter((p) => {
      if (state.customer !== 'ALL' && p.customer !== state.customer) return false;
      if (state.status !== 'ALL' && p.status !== state.status) return false;
      if (state.moldType !== 'ALL' && p.moldType !== state.moldType) return false;
      if (state.factory === 'VN' && p.vnQty <= 0) return false;
      if (state.factory === 'DG' && p.dgQty <= 0) return false;
      if (q) {
        const hay = `${p.project} ${p.customer} ${p.engineer} ${p.status}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function populateFilters() {
    const custSel = document.getElementById('filter-customer');
    const stSel = document.getElementById('filter-status');
    const customers = [...new Set(D.projects.map((p) => p.customer))].sort();
    const statuses = ['MP', 'PP', 'QB', 'EB', 'ESB', 'T1', 'Processing', 'DFM'];
    customers.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      custSel.appendChild(opt);
    });
    statuses.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      stSel.appendChild(opt);
    });
  }

  function renderKPIs(rows) {
    const total = rows.reduce((s, r) => s + r.totalQty, 0);
    const dg = rows.reduce((s, r) => s + r.dgQty, 0);
    const vn = rows.reduce((s, r) => s + r.vnQty, 0);
    const newQ = rows.filter((r) => r.moldType === '新模').reduce((s, r) => s + r.totalQty, 0);
    const dtQ = total - newQ;
    const mpProj = rows.filter((r) => r.status === 'MP').length;
    const mpSets = rows.filter((r) => r.status === 'MP').reduce((s, r) => s + r.totalQty, 0);
    const closedProj = rows.filter((r) => r.closedDate).length;
    const t0Avg = avgNonNull(rows.map((r) => r.t0OnTime));
    const faiAvg = avgNonNull(rows.map((r) => r.t0FaiRate));
    const modTotal = rows.reduce((s, r) => s + (r.modTotal || 0), 0);
    const custTm = rows.reduce((s, r) => s + (r.custTmCount || 0), 0);
    const engMod = rows.reduce((s, r) => s + (r.modEng || 0), 0);
    const mrMod = rows.reduce((s, r) => s + (r.modMoldRoom || 0), 0);

    document.getElementById('kpi-total-sets').textContent = CS.fmt.num(total);
    document.getElementById('kpi-total-meta').innerHTML =
      `<span class="kpi-chip kpi-chip--blue">${rows.length} dự án</span><span>VN: <b>${vn}</b> · DG: <b>${dg}</b></span>`;

    document.getElementById('kpi-new-dt').textContent = `${newQ} / ${dtQ}`;
    const newPct = total ? Math.round((newQ / total) * 1000) / 10 : 0;
    document.getElementById('kpi-new-dt-meta').innerHTML =
      `<span class="kpi-chip kpi-chip--green">New ${CS.fmt.pct(newPct, 1)}</span><span>Đồng bộ by BU & Sheet 2026 (Δ=0)</span>`;

    document.getElementById('kpi-mp-t0').textContent = t0Avg !== null ? CS.fmt.pct(t0Avg, 1) : '—';
    document.getElementById('kpi-mp-meta').innerHTML =
      `<span class="kpi-chip kpi-chip--amber">FAI ${faiAvg !== null ? CS.fmt.pct(faiAvg, 1) : '—'}</span><span>MP: <b>${mpProj}</b> DA (${mpSets} bộ) · Đóng: <b>${closedProj}</b></span>`;

    document.getElementById('kpi-mod-total').textContent = CS.fmt.num(modTotal);
    document.getElementById('kpi-mod-meta').innerHTML =
      `<span class="kpi-chip kpi-chip--rose">KH TM: ${custTm}</span><span>Eng: <b>${engMod}</b> · Xưởng: <b>${mrMod}</b></span>`;
  }

  function destroyChart(id) {
    if (charts[id]) {
      charts[id].destroy();
      delete charts[id];
    }
  }

  function renderMonthlyChart(rows) {
    destroyChart('monthly');
    const el = document.getElementById('chart-monthly');
    const isFiltered = state.customer !== 'ALL' || state.status !== 'ALL' || state.moldType !== 'ALL' || state.factory !== 'ALL' || state.search.trim() !== '';

    let series = [];
    let chartType = 'line';
    if (isFiltered || state.monthlyMode === '2026_S5') {
      const m = new Array(12).fill(0);
      rows.forEach((p) => { if (p.kickoffMonth >= 1 && p.kickoffMonth <= 12) m[p.kickoffMonth - 1] += p.totalQty; });
      const cum = [];
      let acc = 0;
      m.forEach((v) => { acc += v; cum.push(acc); });
      series = [
        { name: 'Khởi động trong tháng (Sheet 2026)', type: 'column', data: m },
        { name: 'Lũy kế năm 2026', type: 'line', data: cum }
      ];
    } else if (state.monthlyMode === '2026_S1') {
      const m = D.monthlyByYear['2026_S1'];
      const cum = [];
      let acc = 0;
      m.forEach((v) => { acc += v; cum.push(acc); });
      series = [
        { name: 'Theo tháng (Sheet 1 / by BU)', type: 'column', data: m },
        { name: 'Lũy kế', type: 'line', data: cum }
      ];
    } else {
      series = [
        { name: '2024 (116 bộ)', type: 'line', data: D.monthlyByYear['2024'] },
        { name: '2025 (101 bộ)', type: 'line', data: D.monthlyByYear['2025'] },
        { name: '2026 T1–T12 (127 + 1 Pend)', type: 'column', data: D.monthlyByYear['2026_S5'] }
      ];
    }

    const isCompare = !isFiltered && state.monthlyMode === 'COMPARE';
    const colors = isCompare ? ['#94A3B8', '#0D9488', '#4F46E5'] : ['#4F46E5', '#0D9488'];

    const opts = CS.apex({
      chart: { type: chartType, height: 295 },
      series,
      colors,
      stroke: isCompare ? { width: [2, 2, 0], dashArray: [4, 0, 0] } : { width: [0, 3], curve: 'smooth' },
      plotOptions: { bar: { borderRadius: 6, columnWidth: '48%' } },
      markers: isCompare ? { size: [3, 3, 0] } : { size: [0, 4] },
      dataLabels: { enabled: !isCompare, enabledOnSeries: [0], formatter: (v) => (v > 0 ? v : ''), style: { fontSize: '10px', colors: ['#FFFFFF'] } },
      xaxis: { categories: D.months },
      yaxis: isCompare
        ? { title: { text: 'Số bộ khuôn' } }
        : [
            { title: { text: 'Số bộ / tháng' }, min: 0 },
            { opposite: true, title: { text: 'Lũy kế (bộ)' }, min: 0 }
          ],
      tooltip: { shared: true, intersect: false }
    });
    charts.monthly = new ApexCharts(el, opts);
    charts.monthly.render();
    CS.legend(document.getElementById('legend-monthly'),
      series.map((s, i) => ({ name: s.name, color: colors[i], kind: s.type === 'column' ? 'square' : 'line' })),
      { interactive: false }
    );
  }

  function renderFactoryBUChart(rows) {
    destroyChart('factory');
    const el = document.getElementById('chart-factory');
    let cats = [], vnData = [], dgData = [], titleSub = '';

    if (state.factoryMode === 'BYBU') {
      cats = D.byBU.table1.map((r) => r.bu);
      vnData = D.byBU.table1.map((r) => r.vn);
      dgData = D.byBU.table1.map((r) => r.dg);
      titleSub = 'Sheet "by BU" (12/2026) — Tổng 128 bộ: VN 95 | DG 33 (New 91 | DT 37)';
    } else {
      const map = {};
      rows.forEach((p) => {
        if (!map[p.customer]) map[p.customer] = { vn: 0, dg: 0, tot: 0 };
        map[p.customer].vn += p.vnQty;
        map[p.customer].dg += p.dgQty;
        map[p.customer].tot += p.totalQty;
      });
      const sorted = Object.entries(map).sort((a, b) => b[1].tot - a[1].tot);
      cats = sorted.map(([k]) => k);
      vnData = sorted.map(([, v]) => v.vn);
      dgData = sorted.map(([, v]) => v.dg);
      const tVN = vnData.reduce((a, b) => a + b, 0);
      const tDG = dgData.reduce((a, b) => a + b, 0);
      titleSub = `Sheet "2026" — Tổng ${tVN + tDG} bộ: VN ${tVN} | DG ${tDG}`;
    }
    document.getElementById('sub-factory').textContent = titleSub;

    const opts = CS.apex({
      chart: { type: 'bar', stacked: true, height: 295 },
      series: [
        { name: 'Việt Nam (VN / CY)', data: vnData },
        { name: 'Đông Quản (DG)', data: dgData }
      ],
      colors: ['#4F46E5', '#F59E0B'],
      plotOptions: {
        bar: { borderRadius: 5, columnWidth: '52%', dataLabels: { total: { enabled: true, style: { fontSize: '11px', fontWeight: 700, color: '#0F172A' } } } }
      },
      xaxis: { categories: cats },
      yaxis: { title: { text: 'Số bộ khuôn' } },
      tooltip: { shared: true, intersect: false }
    });
    charts.factory = new ApexCharts(el, opts);
    charts.factory.render();
    CS.legend(document.getElementById('legend-factory'), [
      { name: 'Việt Nam (VN/CY)', color: '#4F46E5', kind: 'square' },
      { name: 'Đông Quản (DG)', color: '#F59E0B', kind: 'square' }
    ], { interactive: false });
  }

  function renderStatusDonut(rows) {
    destroyChart('status');
    const el = document.getElementById('chart-status');
    const order = ['MP', 'PP', 'QB', 'EB', 'ESB', 'T1', 'Processing', 'DFM'];
    const palette = ['#10B981', '#0EA5E9', '#4F46E5', '#F59E0B', '#F97316', '#A855F7', '#64748B', '#E11D48'];
    const map = {};
    order.forEach((o) => { map[o] = { proj: 0, sets: 0 }; });
    rows.forEach((p) => {
      if (!map[p.status]) map[p.status] = { proj: 0, sets: 0 };
      map[p.status].proj += 1;
      map[p.status].sets += p.totalQty;
    });
    const labels = order.filter((k) => map[k].sets > 0);
    const series = labels.map((k) => map[k].sets);
    const colors = labels.map((k) => palette[order.indexOf(k)]);
    const totalSets = series.reduce((a, b) => a + b, 0);

    const opts = CS.apex({
      chart: { type: 'donut', height: 295 },
      series,
      labels,
      colors,
      stroke: { width: 2, colors: ['#FFFFFF'] },
      plotOptions: {
        pie: {
          donut: {
            size: '68%',
            labels: {
              show: true,
              name: { fontSize: '12px', fontWeight: 700 },
              value: { fontSize: '22px', fontWeight: 800, formatter: (v) => `${v} bộ` },
              total: { show: true, label: `${rows.length} dự án`, formatter: () => `${totalSets} bộ` }
            }
          }
        }
      },
      tooltip: {
        y: {
          formatter: (val, ctx) => {
            const k = labels[ctx.seriesIndex];
            const pct = totalSets ? ((val / totalSets) * 100).toFixed(1) : '0.0';
            return `${val} bộ (${pct}%) · ${map[k].proj} dự án`;
          }
        }
      }
    });
    charts.status = new ApexCharts(el, opts);
    charts.status.render();
    CS.legend(document.getElementById('legend-status'),
      labels.map((k, i) => ({ name: `${k} (${map[k].proj} DA)`, color: colors[i], kind: 'circle', value: `${map[k].sets} bộ` })),
      { interactive: false }
    );
  }

  function renderQualityRadial(rows) {
    destroyChart('quality');
    const el = document.getElementById('chart-quality');
    const isFiltered = state.customer !== 'ALL' || state.status !== 'ALL' || state.moldType !== 'ALL' || state.factory !== 'ALL' || state.search.trim() !== '';

    const t0 = isFiltered ? (avgNonNull(rows.map((r) => r.t0OnTime)) || 0) : D.summary2026.t0OnTimeAvg;
    const fai = isFiltered ? (avgNonNull(rows.map((r) => r.t0FaiRate)) || 0) : D.summary2026.t0FaiAvg;
    const modOt = isFiltered ? (avgNonNull(rows.map((r) => r.modOnTime)) || 0) : D.summary2026.modOnTimeAvg;
    const ctmOt = isFiltered ? (avgNonNull(rows.map((r) => r.custTmOnTime)) || 0) : D.summary2026.custTmOnTimeAvg;

    const vals = [Math.round(modOt * 10) / 10, Math.round(ctmOt * 10) / 10, Math.round(t0 * 10) / 10, Math.round(fai * 10) / 10];
    const lbls = ['Sửa khuôn đúng hạn', 'KH改模 đúng hạn', 'T0 đúng hạn', 'T0 FAI đạt'];
    const cols = ['#10B981', '#0D9488', '#4F46E5', '#F59E0B'];

    const opts = CS.apex({
      chart: { type: 'radialBar', height: 295 },
      series: vals,
      labels: lbls,
      colors: cols,
      plotOptions: {
        radialBar: {
          offsetY: 0,
          startAngle: 0,
          endAngle: 270,
          hollow: { margin: 4, size: '30%', background: 'transparent' },
          track: { background: '#F1F5F9', strokeWidth: '100%', margin: 5 },
          dataLabels: { name: { show: false }, value: { show: false } }
        }
      },
      tooltip: { enabled: true, y: { formatter: (v) => `${v}%` } }
    });
    charts.quality = new ApexCharts(el, opts);
    charts.quality.render();
    CS.legend(document.getElementById('legend-quality'),
      lbls.map((name, i) => ({ name, color: cols[i], kind: 'circle', value: `${vals[i]}%` })),
      { interactive: false }
    );
  }

  function renderRankingChart(rows) {
    destroyChart('ranking');
    const el = document.getElementById('chart-ranking');
    const field = state.rankingMode === 'mod' ? 'modTotal' : state.rankingMode === 'trial' ? 'trialHoursCol' : 'totalQty';
    const labelName = state.rankingMode === 'mod' ? 'Tổng lần sửa khuôn' : state.rankingMode === 'trial' ? 'Giá trị cột T (试模)' : 'Số bộ khuôn';
    const color = state.rankingMode === 'mod' ? '#E11D48' : state.rankingMode === 'trial' ? '#0D9488' : '#4F46E5';

    const top = [...rows]
      .filter((r) => (r[field] || 0) > 0)
      .sort((a, b) => (b[field] || 0) - (a[field] || 0))
      .slice(0, 10);

    const opts = CS.apex({
      chart: { type: 'bar', height: 295 },
      series: [{ name: labelName, data: top.map((r) => r[field] || 0) }],
      colors: [color],
      plotOptions: {
        bar: { horizontal: true, borderRadius: 5, barHeight: '62%', dataLabels: { position: 'top' } }
      },
      dataLabels: { enabled: true, offsetX: 6, style: { fontSize: '11px', fontWeight: 700, colors: ['#0F172A'] } },
      xaxis: { categories: top.map((r) => `${r.project.slice(0, 18)} (${r.customer})`) },
      grid: { xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } } }
    });
    charts.ranking = new ApexCharts(el, opts);
    charts.ranking.render();
  }

  function renderModReasonChart(rows) {
    destroyChart('modreason');
    const el = document.getElementById('chart-modreason');
    const withMod = rows.filter((r) => (r.modMoldRoom || 0) + (r.modEng || 0) + (r.modOther || 0) + (r.custTmCount || 0) > 0)
      .sort((a, b) => ((b.modTotal || 0) + (b.custTmCount || 0)) - ((a.modTotal || 0) + (a.custTmCount || 0)))
      .slice(0, 10);

    const cats = withMod.map((r) => r.project.slice(0, 14));
    const opts = CS.apex({
      chart: { type: 'bar', stacked: true, height: 295 },
      series: [
        { name: 'Xưởng khuôn (模房)', data: withMod.map((r) => r.modMoldRoom || 0) },
        { name: 'Kỹ thuật (工程)', data: withMod.map((r) => r.modEng || 0) },
        { name: 'Khác (其他)', data: withMod.map((r) => r.modOther || 0) },
        { name: 'KH yêu cầu (客户改模)', data: withMod.map((r) => r.custTmCount || 0) }
      ],
      colors: ['#4F46E5', '#0D9488', '#94A3B8', '#E11D48'],
      plotOptions: { bar: { borderRadius: 4, columnWidth: '56%' } },
      xaxis: { categories: cats, labels: { rotate: -25 } },
      yaxis: { title: { text: 'Số lần sửa đổi' } },
      tooltip: { shared: true, intersect: false }
    });
    charts.modreason = new ApexCharts(el, opts);
    charts.modreason.render();
    CS.legend(document.getElementById('legend-modreason'), [
      { name: 'Xưởng khuôn (模房)', color: '#4F46E5', kind: 'square' },
      { name: 'Kỹ thuật (工程)', color: '#0D9488', kind: 'square' },
      { name: 'Khác (其他)', color: '#94A3B8', kind: 'square' },
      { name: 'KH改模', color: '#E11D48', kind: 'square' }
    ], { interactive: false });
  }

  function renderAuditNotes() {
    const wrap = document.getElementById('audit-notes-wrap');
    wrap.innerHTML = D.auditNotes.map((n) => `
      <div class="audit-item ${n.level === 'high' ? 'audit-item--high' : n.level === 'ok' ? 'audit-item--ok' : ''}">
        <div class="audit-item__title">${n.level === 'high' ? '⚠' : n.level === 'ok' ? '✅' : 'ℹ'} ${CS.esc(n.title)}</div>
        <div class="audit-item__desc">${CS.esc(n.detail)}</div>
      </div>`).join('');
  }

  function renderTable(rows) {
    const body = document.getElementById('overview-table-body');
    const foot = document.getElementById('overview-table-foot');
    body.innerHTML = rows.map((p) => `
      <tr>
        <td class="center idx-cell-muted">${CS.esc(p.seq)}</td>
        <td><span class="idx-cell-strong">${CS.esc(p.project)}</span></td>
        <td><span class="kpi-chip kpi-chip--blue">${CS.esc(p.customer)}</span></td>
        <td class="idx-cell-muted">${CS.esc(p.engineer)}</td>
        <td class="num idx-cell-num">${p.totalQty}</td>
        <td class="num">${p.dgQty}</td>
        <td class="num">${p.vnQty}</td>
        <td class="center">${typeBadge(p.moldType)}</td>
        <td class="center">${CS.esc(p.kickoffDate || '—')}</td>
        <td class="center"><span class="st-pill ${statusClass(p.status)}">${CS.esc(p.status)}</span></td>
        <td class="num">${p.t0OnTime !== null ? p.t0OnTime + '%' : '—'}</td>
        <td class="num">${p.t0FaiRate !== null ? p.t0FaiRate + '%' : '—'}</td>
        <td class="num">${p.modTotal !== null ? p.modTotal : '—'}</td>
        <td class="num">${p.custTmCount !== null ? p.custTmCount : '—'}</td>
        <td class="num">${p.trialHoursCol !== null ? p.trialHoursCol : '—'}</td>
        <td class="center">${CS.esc(p.closedDate || '—')}</td>
      </tr>`).join('');

    const tot = rows.reduce((s, r) => s + r.totalQty, 0);
    const dg = rows.reduce((s, r) => s + r.dgQty, 0);
    const vn = rows.reduce((s, r) => s + r.vnQty, 0);
    const mod = rows.reduce((s, r) => s + (r.modTotal || 0), 0);
    const ctm = rows.reduce((s, r) => s + (r.custTmCount || 0), 0);
    const tr = rows.reduce((s, r) => s + (r.trialHoursCol || 0), 0);
    const t0 = avgNonNull(rows.map((r) => r.t0OnTime));
    const fai = avgNonNull(rows.map((r) => r.t0FaiRate));

    foot.innerHTML = `
      <tr>
        <td colspan="4">TỔNG CỘNG (${rows.length} dự án hiển thị)</td>
        <td class="num">${tot}</td>
        <td class="num">${dg}</td>
        <td class="num">${vn}</td>
        <td colspan="3"></td>
        <td class="num">${t0 !== null ? t0.toFixed(1) + '%' : '—'}</td>
        <td class="num">${fai !== null ? fai.toFixed(1) + '%' : '—'}</td>
        <td class="num">${mod}</td>
        <td class="num">${ctm}</td>
        <td class="num">${tr}</td>
        <td></td>
      </tr>`;
    document.getElementById('table-count-badge').textContent = `${rows.length} / ${D.projects.length} dự án`;
  }

  function exportFilteredExcel() {
    if (!window.XLSX) return;
    const rows = getFilteredProjects().map((p) => ({
      'STT': p.seq,
      'Dự án (项目名称)': p.project,
      'Khách hàng (客户)': p.customer,
      'Kỹ sư (工程师)': p.engineer,
      'Tổng số bộ (模具数量)': p.totalQty,
      'DG': p.dgQty,
      'VN': p.vnQty,
      'Loại khuôn (模具类型)': p.moldType,
      'Ngày Kick-off (启动月份)': p.kickoffDate,
      'Trạng thái (项目当前状态)': p.status,
      'T0 đúng hạn (%)': p.t0OnTime,
      'T0 FAI đạt (%)': p.t0FaiRate,
      'Tổng sửa đổi (共计修改)': p.modTotal,
      'Sửa - Xưởng khuôn (模房)': p.modMoldRoom,
      'Sửa - Kỹ thuật (工程)': p.modEng,
      'Sửa - Khác (其他)': p.modOther,
      'Đúng hạn sửa (%)': p.modOnTime,
      'KH改模 (客户改模次数)': p.custTmCount,
      'KH改模 đúng hạn (%)': p.custTmOnTime,
      'Cột T (试模总工时)': p.trialHoursCol,
      'Ngày đóng (结案时间)': p.closedDate
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '2026_Projects');
    XLSX.writeFile(wb, '2026_Mold_Projects_Dashboard_Export.xlsx');
  }

  function refreshAll() {
    const rows = getFilteredProjects();
    renderKPIs(rows);
    renderMonthlyChart(rows);
    renderFactoryBUChart(rows);
    renderStatusDonut(rows);
    renderQualityRadial(rows);
    renderRankingChart(rows);
    renderModReasonChart(rows);
    renderTable(rows);
  }

  function initDialog() {
    const dlg = document.getElementById('detail-dialog');
    const frame = document.getElementById('detail-frame');
    const title = document.getElementById('detail-title');
    const fullLink = document.getElementById('detail-open-full');
    const closeBtn = document.getElementById('detail-close');

    document.querySelectorAll('[data-open-page]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = btn.getAttribute('data-open-page');
        title.textContent = btn.getAttribute('data-title') || 'Chi tiết phân tích';
        fullLink.href = url;
        frame.src = `${url}?embed=1&v=20261228-4`;
        dlg.showModal();
        document.body.classList.add('idx-dialog-open');
      });
    });

    function closeDlg() {
      dlg.close();
      frame.src = 'about:blank';
      document.body.classList.remove('idx-dialog-open');
    }
    closeBtn.addEventListener('click', closeDlg);
    dlg.addEventListener('click', (e) => { if (e.target === dlg) closeDlg(); });
    dlg.addEventListener('cancel', () => { frame.src = 'about:blank'; document.body.classList.remove('idx-dialog-open'); });
  }

  function initSidebar() {
    const sb = document.getElementById('sidebar');
    const btn = document.getElementById('toggle-sidebar-btn');
    btn.addEventListener('click', () => sb.classList.toggle('collapsed'));
  }

  function bindEvents() {
    document.getElementById('filter-customer').addEventListener('change', (e) => { state.customer = e.target.value; refreshAll(); });
    document.getElementById('filter-status').addEventListener('change', (e) => { state.status = e.target.value; refreshAll(); });
    document.getElementById('filter-type').addEventListener('change', (e) => { state.moldType = e.target.value; refreshAll(); });
    document.getElementById('filter-factory').addEventListener('change', (e) => { state.factory = e.target.value; refreshAll(); });
    document.getElementById('filter-search').addEventListener('input', (e) => { state.search = e.target.value; refreshAll(); });
    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      state.customer = 'ALL'; state.status = 'ALL'; state.moldType = 'ALL'; state.factory = 'ALL'; state.search = '';
      document.getElementById('filter-customer').value = 'ALL';
      document.getElementById('filter-status').value = 'ALL';
      document.getElementById('filter-type').value = 'ALL';
      document.getElementById('filter-factory').value = 'ALL';
      document.getElementById('filter-search').value = '';
      refreshAll();
    });
    document.getElementById('btn-export-xlsx').addEventListener('click', exportFilteredExcel);

    document.querySelectorAll('[data-monthly-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-monthly-mode]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        state.monthlyMode = b.getAttribute('data-monthly-mode');
        renderMonthlyChart(getFilteredProjects());
      });
    });
    document.querySelectorAll('[data-factory-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-factory-mode]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        state.factoryMode = b.getAttribute('data-factory-mode');
        renderFactoryBUChart(getFilteredProjects());
      });
    });
    document.querySelectorAll('[data-ranking-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-ranking-mode]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        state.rankingMode = b.getAttribute('data-ranking-mode');
        renderRankingChart(getFilteredProjects());
      });
    });
  }

  CS.ready(() => {
    populateFilters();
    renderAuditNotes();
    initSidebar();
    initDialog();
    bindEvents();
    refreshAll();
  });
})();
