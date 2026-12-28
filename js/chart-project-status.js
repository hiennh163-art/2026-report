(function () {
  'use strict';
  const D = window.MoldDataset;
  const CS = window.ChartSystem;
  const order = ['MP', 'PP', 'QB', 'EB', 'ESB', 'T1', 'Processing', 'DFM'];
  const palette = ['#10B981', '#0EA5E9', '#4F46E5', '#F59E0B', '#F97316', '#A855F7', '#64748B', '#E11D48'];
  let activeStatus = 'ALL';

  function renderTable(st) {
    const rows = st === 'ALL' ? D.projects : D.projects.filter((p) => p.status === st);
    document.getElementById('tbl-sub').textContent = st === 'ALL' ? `Toàn bộ ${D.projects.length} dự án (128 bộ)` : `Đang lọc trạng thái: ${st} (${rows.length} dự án)`;
    document.getElementById('tbl-body').innerHTML = rows.map((p) => `
      <tr>
        <td class="center">${CS.esc(p.seq)}</td>
        <td><b>${CS.esc(p.project)}</b></td>
        <td>${CS.esc(p.customer)}</td>
        <td>${CS.esc(p.engineer)}</td>
        <td class="num"><b>${p.totalQty}</b></td>
        <td class="num">${p.dgQty}</td>
        <td class="num">${p.vnQty}</td>
        <td class="center">${CS.esc(p.status)}</td>
        <td class="center">${CS.esc(p.kickoffDate || '—')}</td>
        <td class="center">${CS.esc(p.closedDate || '—')}</td>
      </tr>`).join('');
  }

  CS.ready(() => {
    const map = {};
    order.forEach((k) => { map[k] = { proj: 0, sets: 0, dg: 0, vn: 0 }; });
    D.projects.forEach((p) => {
      map[p.status].proj++;
      map[p.status].sets += p.totalQty;
      map[p.status].dg += p.dgQty;
      map[p.status].vn += p.vnQty;
    });
    const labels = order.filter((k) => map[k].sets > 0);
    const series = labels.map((k) => map[k].sets);
    const colors = labels.map((k) => palette[order.indexOf(k)]);
    const total = series.reduce((a, b) => a + b, 0);

    CS.stats(document.getElementById('detail-stats'), [
      { label: 'Đã lên MP', value: `${map.MP.sets} bộ`, note: `${map.MP.proj} dự án (${((map.MP.sets / total) * 100).toFixed(1)}%)` },
      { label: 'Giai đoạn PP / QB', value: `${map.PP.sets + map.QB.sets} bộ`, note: `${map.PP.proj + map.QB.proj} dự án` },
      { label: 'EB / ESB / T1', value: `${map.EB.sets + map.ESB.sets + map.T1.sets} bộ`, note: `${map.EB.proj + map.ESB.proj + map.T1.proj} dự án` },
      { label: 'Processing / DFM', value: `${map.Processing.sets + map.DFM.sets} bộ`, note: `${map.Processing.proj + map.DFM.proj} dự án` }
    ]);

    const chart = new ApexCharts(document.getElementById('detail-chart'), CS.apex({
      chart: {
        type: 'donut', height: 400,
        events: {
          dataPointSelection: (e, ctx, cfg) => {
            const clicked = labels[cfg.dataPointIndex];
            activeStatus = activeStatus === clicked ? 'ALL' : clicked;
            syncActive();
          }
        }
      },
      series, labels, colors,
      stroke: { width: 3, colors: ['#FFFFFF'] },
      plotOptions: {
        pie: {
          donut: {
            size: '65%',
            labels: {
              show: true,
              value: { fontSize: '26px', fontWeight: 800, formatter: (v) => `${v} bộ` },
              total: { show: true, label: '39 dự án', formatter: () => `${total} bộ` }
            }
          }
        }
      }
    }));
    chart.render();

    const side = document.getElementById('side-list');
    side.innerHTML = `<button type="button" class="detail-row-item active" data-st="ALL">
      <span class="detail-dot" style="background:#0F172A"></span>
      <div><div class="detail-item-title">Tất cả trạng thái</div><div class="detail-item-sub">39 dự án · VN 95 · DG 33</div></div>
      <span class="detail-item-val">${total} bộ</span>
    </button>` + labels.map((k, i) => `
      <button type="button" class="detail-row-item" data-st="${k}">
        <span class="detail-dot" style="background:${colors[i]}"></span>
        <div><div class="detail-item-title">${k}</div><div class="detail-item-sub">${map[k].proj} dự án · VN ${map[k].vn} · DG ${map[k].dg}</div></div>
        <span class="detail-item-val">${map[k].sets} bộ</span>
      </button>`).join('');

    function syncActive() {
      side.querySelectorAll('.detail-row-item').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-st') === activeStatus);
      });
      renderTable(activeStatus);
    }

    side.querySelectorAll('.detail-row-item').forEach((b) => {
      b.addEventListener('click', () => {
        activeStatus = b.getAttribute('data-st');
        syncActive();
      });
    });

    renderTable('ALL');
    if (window.ChartInsights) window.ChartInsights.render('insight-section', 'status');
  });
})();
