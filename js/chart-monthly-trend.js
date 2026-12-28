(function () {
  'use strict';
  const D = window.MoldDataset;
  const CS = window.ChartSystem;
  let chart = null;
  let mode = 'COMPARE_2026';

  function render() {
    if (chart) chart.destroy();
    const s5 = D.monthlyByYear['2026_S5'];
    const s1 = D.monthlyByYear['2026_S1'];
    let series = [], colors = [], stroke = {}, yaxis = [];

    if (mode === 'COMPARE_2026') {
      series = [
        { name: 'Sheet "2026" (T1–T12 = 127)', type: 'column', data: s5 },
        { name: 'Sheet 1 / by BU (127, Δ = 0)', type: 'column', data: s1 }
      ];
      colors = ['#4F46E5', '#0D9488'];
      stroke = { width: [0, 0] };
      yaxis = [{ title: { text: 'Số bộ khuôn' } }];
    } else if (mode === 'CUMULATIVE') {
      let a5 = 0, a1 = 0;
      const c5 = s5.map((v) => (a5 += v));
      const c1 = s1.map((v) => (a1 += v));
      series = [
        { name: 'Sheet "2026" / tháng', type: 'column', data: s5 },
        { name: 'Lũy kế Sheet "2026" (127)', type: 'line', data: c5 },
        { name: 'Lũy kế Sheet 1 (127)', type: 'line', data: c1 }
      ];
      colors = ['#C7D2FE', '#4F46E5', '#0D9488'];
      stroke = { width: [0, 3, 2.5], dashArray: [0, 0, 5], curve: 'smooth' };
      yaxis = [
        { title: { text: 'Số bộ / tháng' }, min: 0 },
        { opposite: true, title: { text: 'Lũy kế (bộ)' }, min: 0 }
      ];
    } else {
      series = [
        { name: '2022 (13 bộ)', type: 'line', data: D.monthlyByYear['2022'] },
        { name: '2023 (71 bộ)', type: 'line', data: D.monthlyByYear['2023'] },
        { name: '2024 (116 bộ)', type: 'line', data: D.monthlyByYear['2024'] },
        { name: '2025 (101 bộ)', type: 'line', data: D.monthlyByYear['2025'] },
        { name: '2026 T1–T12 (127 + 1 Pend)', type: 'column', data: s5 }
      ];
      colors = ['#94A3B8', '#0EA5E9', '#F59E0B', '#0D9488', '#4F46E5'];
      stroke = { width: [2, 2, 2, 2.5, 0], curve: 'smooth' };
      yaxis = [{ title: { text: 'Số bộ khuôn' } }];
    }

    chart = new ApexCharts(document.getElementById('detail-chart'), CS.apex({
      chart: { type: 'line', height: 400 },
      series, colors, stroke,
      plotOptions: { bar: { borderRadius: 6, columnWidth: '48%' } },
      xaxis: { categories: D.months },
      yaxis,
      tooltip: { shared: true, intersect: false }
    }));
    chart.render();

    CS.legend(document.getElementById('detail-legend'),
      series.map((s, i) => ({ name: s.name, color: colors[i], kind: s.type === 'column' ? 'square' : 'line' })),
      { interactive: false }
    );
  }

  function renderSideAndTable() {
    const s5 = D.monthlyByYear['2026_S5'];
    const s1 = D.monthlyByYear['2026_S1'];
    let cum5 = 0;
    document.getElementById('side-list').innerHTML = D.months.map((m, i) => {
      const diff = s5[i] - s1[i];
      const badge = diff === 0 ? 'Khớp' : (diff > 0 ? `+${diff}` : `${diff}`);
      const color = diff === 0 ? '#10B981' : (diff > 0 ? '#4F46E5' : '#E11D48');
      return `<button type="button" class="detail-row-item" data-m="${i}">
        <span class="detail-dot" style="background:${color}"></span>
        <div><div class="detail-item-title">${m}/2026</div><div class="detail-item-sub">Sheet 5: ${s5[i]} · Sheet 1: ${s1[i]}</div></div>
        <span class="detail-item-val">${badge}</span>
      </button>`;
    }).join('');

    document.getElementById('tbl-body').innerHTML = D.months.map((m, i) => {
      cum5 += s5[i];
      const diff = s5[i] - s1[i];
      return `<tr>
        <td class="center"><b>${m}</b></td>
        <td class="num">${D.monthlyByYear['2022'][i]}</td>
        <td class="num">${D.monthlyByYear['2023'][i]}</td>
        <td class="num">${D.monthlyByYear['2024'][i]}</td>
        <td class="num">${D.monthlyByYear['2025'][i]}</td>
        <td class="num">${s1[i]}</td>
        <td class="num"><b>${s5[i]}</b></td>
        <td class="num">${cum5}</td>
        <td class="num">${diff > 0 ? '+' + diff : diff}</td>
      </tr>`;
    }).join('');

    document.getElementById('tbl-foot').innerHTML = `<tr>
      <td class="center">TỔNG</td>
      <td class="num">13</td><td class="num">71</td><td class="num">116</td><td class="num">101</td>
      <td class="num">127</td><td class="num">127</td><td class="num">127 (+1 Pend)</td><td class="num">0</td>
    </tr>`;
  }

  CS.ready(() => {
    CS.stats(document.getElementById('detail-stats'), [
      { label: '2026 (Tổng gồm Pending)', value: '128', unit: 'bộ', note: '39 dự án (Δ = 0)' },
      { label: 'Có lịch T1–T12', value: '127', unit: 'bộ', note: 'Pending: 1 bộ (Q20584)' },
      { label: 'Tháng cao điểm 2026', value: 'T2 (30)', unit: 'bộ', note: 'T9: 27 bộ · T10: 22 bộ' },
      { label: 'Năm 2025 (cùng kỳ)', value: '101', unit: 'bộ', delta: { text: '+26,7%', dir: 1, good: true }, note: 'So sánh 128 vs 101' }
    ]);
    document.querySelectorAll('[data-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-mode]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        mode = b.getAttribute('data-mode');
        render();
      });
    });
    render();
    renderSideAndTable();
    if (window.ChartInsights) window.ChartInsights.render('insight-section', 'monthly');
  });
})();
