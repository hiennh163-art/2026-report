(function () {
  'use strict';
  const D = window.MoldDataset;
  const CS = window.ChartSystem;

  CS.ready(() => {
    const s = D.summary2026;
    const unattributed = s.modTotal - (s.modMoldRoom + s.modEngActual + s.modOther);

    CS.stats(document.getElementById('detail-stats'), [
      { label: 'Tổng sửa đổi (Cột M)', value: String(s.modTotal), unit: 'lượt', note: 'Dòng M41 = 142' },
      { label: 'Nguyên nhân: Kỹ thuật', value: String(s.modEngActual), unit: 'lượt', note: 'O41 lỗi text -> giá trị đúng = 30' },
      { label: 'Xưởng khuôn / Khác', value: `${s.modMoldRoom} / ${s.modOther}`, unit: 'lượt', note: 'Cột N = 17 · Cột P = 5' },
      { label: 'KH yêu cầu (客户改模)', value: String(s.custTmTotal), unit: 'lượt', note: 'Cột R = 27 · SV061 chiếm 20' }
    ]);

    const donut = new ApexCharts(document.getElementById('donut-chart'), CS.apex({
      chart: { type: 'donut', height: 360 },
      series: [s.modMoldRoom, s.modEngActual, s.modOther, unattributed],
      labels: ['Xưởng khuôn (模房)', 'Kỹ thuật (工程)*', 'Khác (其他)', 'Chưa tách nguyên nhân'],
      colors: ['#4F46E5', '#0D9488', '#F59E0B', '#CBD5E1'],
      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: { show: true, value: { fontSize: '22px', fontWeight: 800 }, total: { show: true, label: 'Tổng cột M', formatter: () => `${s.modTotal}` } }
          }
        }
      }
    }));
    donut.render();
    CS.legend(document.getElementById('donut-legend'), [
      { name: 'Xưởng khuôn (模房)', color: '#4F46E5', kind: 'circle', value: '17' },
      { name: 'Kỹ thuật (工程)*', color: '#0D9488', kind: 'circle', value: '30' },
      { name: 'Khác (其他)', color: '#F59E0B', kind: 'circle', value: '5' },
      { name: 'Chưa tách chi tiết', color: '#CBD5E1', kind: 'circle', value: String(unattributed) }
    ], { interactive: false });

    const withMod = D.projects.filter((p) => (p.modTotal || 0) > 0 || (p.custTmCount || 0) > 0)
      .sort((a, b) => (b.modTotal || 0) - (a.modTotal || 0));

    const stack = new ApexCharts(document.getElementById('stack-chart'), CS.apex({
      chart: { type: 'bar', stacked: true, height: 360 },
      series: [
        { name: 'Xưởng khuôn (模房)', data: withMod.slice(0, 12).map((p) => p.modMoldRoom || 0) },
        { name: 'Kỹ thuật (工程)', data: withMod.slice(0, 12).map((p) => p.modEng || 0) },
        { name: 'Khác (其他)', data: withMod.slice(0, 12).map((p) => p.modOther || 0) },
        { name: 'KH改模 (客户)', data: withMod.slice(0, 12).map((p) => p.custTmCount || 0) }
      ],
      colors: ['#4F46E5', '#0D9488', '#F59E0B', '#E11D48'],
      xaxis: { categories: withMod.slice(0, 12).map((p) => p.project.slice(0, 14)), labels: { rotate: -25 } },
      yaxis: { title: { text: 'Số lượt' } },
      tooltip: { shared: true, intersect: false }
    }));
    stack.render();

    document.getElementById('tbl-body').innerHTML = withMod.map((p) => `
      <tr>
        <td><b>${CS.esc(p.project)}</b></td>
        <td>${CS.esc(p.customer)}</td>
        <td>${CS.esc(p.engineer)}</td>
        <td class="num"><b>${p.modTotal !== null ? p.modTotal : '—'}</b></td>
        <td class="num">${p.modMoldRoom !== null ? p.modMoldRoom : '—'}</td>
        <td class="num">${p.modEng !== null ? p.modEng : '—'}</td>
        <td class="num">${p.modOther !== null ? p.modOther : '—'}</td>
        <td class="num">${p.modOnTime !== null ? p.modOnTime + '%' : '—'}</td>
        <td class="num">${p.custTmCount !== null ? p.custTmCount : '—'}</td>
        <td class="num">${p.custTmOnTime !== null ? p.custTmOnTime + '%' : '—'}</td>
      </tr>`).join('');
    if (window.ChartInsights) window.ChartInsights.render('insight-section', 'mod');
  });
})();
