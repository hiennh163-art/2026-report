(function () {
  'use strict';
  const D = window.MoldDataset;
  const CS = window.ChartSystem;
  let chart = null;
  let source = 'SHEET5';
  let dimension = 'FACTORY';

  function aggregateSheet5() {
    const map = {};
    D.projects.forEach((p) => {
      if (!map[p.customer]) map[p.customer] = { bu: p.customer, vn: 0, dg: 0, newQty: 0, dtQty: 0, total: 0 };
      map[p.customer].vn += p.vnQty;
      map[p.customer].dg += p.dgQty;
      if (p.moldType === '新模') map[p.customer].newQty += p.totalQty;
      else map[p.customer].dtQty += p.totalQty;
      map[p.customer].total += p.totalQty;
    });
    return Object.values(map).sort((a, b) => b.total - a.total);
  }

  function getRows() {
    return source === 'BYBU' ? D.byBU.table1 : aggregateSheet5();
  }

  function render() {
    if (chart) chart.destroy();
    const rows = getRows();
    const cats = rows.map((r) => r.bu);
    const s1 = dimension === 'FACTORY'
      ? { name: 'Việt Nam (VN/CY)', data: rows.map((r) => r.vn) }
      : { name: 'Khuôn Mới (New / 新模)', data: rows.map((r) => r.newQty) };
    const s2 = dimension === 'FACTORY'
      ? { name: 'Đông Quản (DG)', data: rows.map((r) => r.dg) }
      : { name: 'Khuôn Copy / DT (复制)', data: rows.map((r) => r.dtQty) };
    const cols = dimension === 'FACTORY' ? ['#4F46E5', '#F59E0B'] : ['#0D9488', '#E11D48'];

    chart = new ApexCharts(document.getElementById('detail-chart'), CS.apex({
      chart: { type: 'bar', stacked: true, height: 400 },
      series: [s1, s2],
      colors: cols,
      plotOptions: {
        bar: { borderRadius: 6, columnWidth: '52%', dataLabels: { total: { enabled: true, style: { fontSize: '12px', fontWeight: 700, color: '#0F172A' } } } }
      },
      xaxis: { categories: cats },
      yaxis: { title: { text: 'Số bộ khuôn' } },
      tooltip: { shared: true, intersect: false }
    }));
    chart.render();
    CS.legend(document.getElementById('detail-legend'), [
      { name: s1.name, color: cols[0], kind: 'square' },
      { name: s2.name, color: cols[1], kind: 'square' }
    ], { interactive: false });

    const totAll = rows.reduce((a, b) => a + b.total, 0);
    const totVN = rows.reduce((a, b) => a + b.vn, 0);
    const totDG = rows.reduce((a, b) => a + b.dg, 0);
    const totNew = rows.reduce((a, b) => a + b.newQty, 0);
    const totDT = rows.reduce((a, b) => a + b.dtQty, 0);

    CS.stats(document.getElementById('detail-stats'), [
      { label: 'Tổng bộ khuôn', value: String(totAll), unit: 'bộ', note: source === 'BYBU' ? 'Sheet "by BU"' : 'Sheet "2026"' },
      { label: 'Việt Nam (VN / CY)', value: String(totVN), unit: 'bộ', note: `${((totVN / totAll) * 100).toFixed(1)}% tổng` },
      { label: 'Đông Quản (DG)', value: String(totDG), unit: 'bộ', note: `${((totDG / totAll) * 100).toFixed(1)}% tổng` },
      { label: 'New / DT', value: `${totNew} / ${totDT}`, unit: 'bộ', note: `New chiếm ${((totNew / totAll) * 100).toFixed(1)}%` }
    ]);

    document.getElementById('side-list').innerHTML = rows.map((r, i) => `
      <div class="detail-row-item">
        <span class="detail-dot" style="background:${CS.CAT[i % CS.CAT.length]}"></span>
        <div>
          <div class="detail-item-title">${CS.esc(r.bu)}</div>
          <div class="detail-item-sub">VN ${r.vn} · DG ${r.dg} | New ${r.newQty} · DT ${r.dtQty}</div>
        </div>
        <span class="detail-item-val">${r.total} bộ</span>
      </div>`).join('');

    document.getElementById('tbl-body').innerHTML = rows.map((r) => `
      <tr>
        <td><b>${CS.esc(r.bu)}</b></td>
        <td class="num">${r.vn}</td>
        <td class="num">${r.dg}</td>
        <td class="num">${r.newQty}</td>
        <td class="num">${r.dtQty}</td>
        <td class="num"><b>${r.total}</b></td>
        <td class="num">${((r.total / totAll) * 100).toFixed(1)}%</td>
      </tr>`).join('');

    document.getElementById('tbl-foot').innerHTML = `<tr>
      <td>TỔNG CỘNG</td>
      <td class="num">${totVN}</td><td class="num">${totDG}</td>
      <td class="num">${totNew}</td><td class="num">${totDT}</td>
      <td class="num">${totAll}</td><td class="num">100%</td>
    </tr>`;
  }

  CS.ready(() => {
    document.querySelectorAll('[data-source]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-source]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        source = b.getAttribute('data-source');
        render();
      });
    });
    document.querySelectorAll('[data-dim]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-dim]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        dimension = b.getAttribute('data-dim');
        render();
      });
    });
    render();
    if (window.ChartInsights) window.ChartInsights.render('insight-section', 'factory');
  });
})();
