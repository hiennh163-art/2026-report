(function () {
  'use strict';
  const D = window.MoldDataset;
  const CS = window.ChartSystem;

  CS.ready(() => {
    const s = D.summary2026;
    CS.stats(document.getElementById('detail-stats'), [
      { label: 'T0 đúng hạn (2026)', value: `${s.t0OnTimeAvg}%`, note: '2024: 95% · 2025: 46%*' },
      { label: 'T0 FAI đạt (2026)', value: `${s.t0FaiAvg}%`, note: '2024: 71% · 2025: 86%' },
      { label: 'Sửa khuôn đúng hạn', value: `${s.modOnTimeAvg}%`, note: 'Trung bình dòng Q43' },
      { label: 'KH改模 đúng hạn', value: `${s.custTmOnTimeAvg}%`, note: 'Trung bình dòng S43 (R3:R41)' }
    ]);

    const vals = [s.modOnTimeAvg, s.custTmOnTimeAvg, s.t0OnTimeAvg, s.t0FaiAvg];
    const lbls = ['Sửa khuôn đúng hạn (Q43)', 'KH改模 đúng hạn (S43)', 'T0 đúng hạn (K43)', 'T0 FAI đạt (L43)'];
    const cols = ['#10B981', '#0D9488', '#4F46E5', '#F59E0B'];

    const chart = new ApexCharts(document.getElementById('detail-chart'), CS.apex({
      chart: { type: 'radialBar', height: 400 },
      series: vals,
      labels: lbls,
      colors: cols,
      plotOptions: {
        radialBar: {
          startAngle: 0, endAngle: 270,
          hollow: { size: '28%' },
          track: { background: '#F1F5F9', margin: 8 },
          dataLabels: { name: { fontSize: '13px' }, value: { fontSize: '20px', fontWeight: 800, formatter: (v) => `${v}%` } }
        }
      }
    }));
    chart.render();

    const compareChart = new ApexCharts(document.getElementById('compare-chart'), CS.apex({
      chart: { type: 'bar', height: 340 },
      series: [
        { name: '2024', data: [95, 71, 97, 96] },
        { name: '2025*', data: [46, 86, 16, 41] },
        { name: '2026', data: [95, 73, 99, 98] }
      ],
      colors: ['#94A3B8', '#F59E0B', '#4F46E5'],
      plotOptions: { bar: { borderRadius: 5, columnWidth: '62%' } },
      dataLabels: { enabled: true, formatter: (v) => `${v}%`, style: { fontSize: '10px', colors: ['#FFFFFF'] } },
      xaxis: { categories: ['T0 / NT Đúng hạn', 'T0 FAI đạt', 'DT Leadtime / Sửa đúng hạn', 'FAI / KH改模 đúng hạn'] },
      yaxis: { max: 105, title: { text: '%' } }
    }));
    compareChart.render();
    CS.legend(document.getElementById('compare-legend'), [
      { name: '2024', color: '#94A3B8', kind: 'square' },
      { name: '2025 (Sheet 1)', color: '#F59E0B', kind: 'square' },
      { name: '2026 (Sheet "2026")', color: '#4F46E5', kind: 'square' }
    ], { interactive: false });

    const withKpi = D.projects.filter((p) => p.t0OnTime !== null || p.t0FaiRate !== null);
    document.getElementById('tbl-body').innerHTML = withKpi.map((p) => `
      <tr>
        <td><b>${CS.esc(p.project)}</b></td>
        <td>${CS.esc(p.customer)}</td>
        <td>${CS.esc(p.engineer)}</td>
        <td class="center">${CS.esc(p.status)}</td>
        <td class="num">${p.t0OnTime !== null ? p.t0OnTime + '%' : '—'}</td>
        <td class="num">${p.t0FaiRate !== null ? p.t0FaiRate + '%' : '—'}</td>
        <td class="num">${p.modOnTime !== null ? p.modOnTime + '%' : '—'}</td>
        <td class="num">${p.custTmOnTime !== null ? p.custTmOnTime + '%' : '—'}</td>
      </tr>`).join('');
    if (window.ChartInsights) window.ChartInsights.render('insight-section', 'quality');
  });
})();
