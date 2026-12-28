(function () {
  'use strict';
  const D = window.MoldDataset;
  const CS = window.ChartSystem;
  let chart = null;
  let metric = 'totalQty';

  function metaFor(m) {
    if (m === 'modTotal') return { label: 'Tổng lần sửa đổi (Cột M)', color: '#E11D48', unit: 'lần' };
    if (m === 'custTmCount') return { label: 'Khách hàng改模 (Cột R)', color: '#F59E0B', unit: 'lần' };
    if (m === 'trialHoursCol') return { label: 'Cột T (试模总工时)', color: '#0D9488', unit: '' };
    return { label: 'Số bộ khuôn (Cột E)', color: '#4F46E5', unit: 'bộ' };
  }

  function render() {
    if (chart) chart.destroy();
    const m = metaFor(metric);
    const ranked = [...D.projects].filter((p) => (p[metric] || 0) > 0).sort((a, b) => (b[metric] || 0) - (a[metric] || 0));
    const top15 = ranked.slice(0, 15);
    const totalVal = ranked.reduce((s, r) => s + (r[metric] || 0), 0);

    CS.stats(document.getElementById('detail-stats'), [
      { label: 'Dự án có số liệu', value: String(ranked.length), unit: '/ 37 DA', note: m.label },
      { label: 'Tổng giá trị chỉ tiêu', value: CS.fmt.num(totalVal), unit: m.unit, note: 'Toàn bộ Sheet "2026"' },
      { label: 'Hạng #1', value: top15[0] ? top15[0].project : '—', note: top15[0] ? `${top15[0][metric]} ${m.unit} (${top15[0].customer})` : '' },
      { label: 'Top 5 chiếm', value: `${totalVal ? ((top15.slice(0, 5).reduce((s, r) => s + r[metric], 0) / totalVal) * 100).toFixed(1) : 0}%`, note: 'Mức độ tập trung' }
    ]);

    chart = new ApexCharts(document.getElementById('detail-chart'), CS.apex({
      chart: { type: 'bar', height: 470 },
      series: [{ name: m.label, data: top15.map((p) => p[metric]) }],
      colors: [m.color],
      plotOptions: { bar: { horizontal: true, borderRadius: 5, barHeight: '65%', dataLabels: { position: 'top' } } },
      dataLabels: { enabled: true, offsetX: 8, style: { fontSize: '11px', fontWeight: 700, colors: ['#0F172A'] } },
      xaxis: { categories: top15.map((p) => `${p.project} (${p.customer})`) },
      grid: { xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } } }
    }));
    chart.render();

    document.getElementById('tbl-body').innerHTML = ranked.map((p, i) => `
      <tr>
        <td class="center"><b>#${i + 1}</b></td>
        <td><b>${CS.esc(p.project)}</b></td>
        <td>${CS.esc(p.customer)}</td>
        <td>${CS.esc(p.engineer)}</td>
        <td class="num">${p.totalQty}</td>
        <td class="num">${p.modTotal !== null ? p.modTotal : '—'}</td>
        <td class="num">${p.custTmCount !== null ? p.custTmCount : '—'}</td>
        <td class="num">${p.trialHoursCol !== null ? p.trialHoursCol : '—'}</td>
        <td class="center">${CS.esc(p.status)}</td>
      </tr>`).join('');
  }

  CS.ready(() => {
    document.querySelectorAll('[data-metric]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-metric]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        metric = b.getAttribute('data-metric');
        render();
      });
    });
    render();
    if (window.ChartInsights) window.ChartInsights.render('insight-section', 'ranking');
  });
})();
