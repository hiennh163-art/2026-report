(function () {
  'use strict';
  const D = window.MoldDataset;
  const CS = window.ChartSystem;
  let activeTab = 'S5';
  let search = '';

  function render() {
    const q = search.trim().toLowerCase();
    const wrap = document.getElementById('grid-wrap');
    const count = document.getElementById('row-count');

    if (activeTab === 'S5') {
      const rows = D.projects.filter((p) => !q || `${p.project} ${p.customer} ${p.engineer} ${p.status}`.toLowerCase().includes(q));
      count.textContent = `${rows.length} dòng (Sheet "2026")`;
      wrap.innerHTML = `<table class="mold-table"><thead><tr>
        <th class="center">STT</th><th>Dự án</th><th>BU</th><th>Kỹ sư</th>
        <th class="num">Tổng</th><th class="num">DG</th><th class="num">VN</th>
        <th class="center">Loại</th><th class="center">Kick-off</th><th class="center">Trạng thái</th>
        <th class="num">T0 OT</th><th class="num">FAI</th><th class="num">Sửa</th>
        <th class="num">模房</th><th class="num">工程</th><th class="num">其他</th>
        <th class="num">Sửa OT</th><th class="num">KH TM</th><th class="num">TM OT</th>
        <th class="num">Cột T</th><th class="center">Đóng DA</th>
      </tr></thead><tbody>${rows.map((p) => `<tr>
        <td class="center">${CS.esc(p.seq)}</td><td><b>${CS.esc(p.project)}</b></td><td>${CS.esc(p.customer)}</td><td>${CS.esc(p.engineer)}</td>
        <td class="num"><b>${p.totalQty}</b></td><td class="num">${p.dgQty}</td><td class="num">${p.vnQty}</td>
        <td class="center">${CS.esc(p.moldType)}</td><td class="center">${CS.esc(p.kickoffDate || '—')}</td><td class="center">${CS.esc(p.status)}</td>
        <td class="num">${p.t0OnTime !== null ? p.t0OnTime + '%' : '—'}</td><td class="num">${p.t0FaiRate !== null ? p.t0FaiRate + '%' : '—'}</td>
        <td class="num">${p.modTotal !== null ? p.modTotal : '—'}</td><td class="num">${p.modMoldRoom !== null ? p.modMoldRoom : '—'}</td>
        <td class="num">${p.modEng !== null ? p.modEng : '—'}</td><td class="num">${p.modOther !== null ? p.modOther : '—'}</td>
        <td class="num">${p.modOnTime !== null ? p.modOnTime + '%' : '—'}</td><td class="num">${p.custTmCount !== null ? p.custTmCount : '—'}</td>
        <td class="num">${p.custTmOnTime !== null ? p.custTmOnTime + '%' : '—'}</td><td class="num">${p.trialHoursCol !== null ? p.trialHoursCol : '—'}</td>
        <td class="center">${CS.esc(p.closedDate || '—')}</td>
      </tr>`).join('')}</tbody></table>`;
    } else if (activeTab === 'S1') {
      count.textContent = '5 năm (Sheet "TOTAL NT status (3)")';
      wrap.innerHTML = `<table class="mold-table"><thead><tr>
        <th class="center">Năm</th><th class="num">Tổng bộ</th><th class="num">Closed</th><th class="num">Pending</th>
        <th class="num">New Qty</th><th class="num">New On-time %</th><th class="num">T0 FAI %</th>
        <th class="num">DT Qty</th><th class="num">DT Leadtime %</th><th class="num">DT FAI %</th>
        <th class="num">Tổng bảng tháng</th><th class="num">Tổng bảng BU</th>
      </tr></thead><tbody>${D.historicalYearly.map((y) => `<tr>
        <td class="center"><b>${y.year}</b></td>
        <td class="num">${y.totalSets ?? '—'}</td><td class="num">${y.closed ?? '—'}</td><td class="num">${y.pending ?? '—'}</td>
        <td class="num">${y.newQty ?? '—'}</td><td class="num">${y.newOnTimeRate !== null ? y.newOnTimeRate + '%' : '—'}</td>
        <td class="num">${y.faiPassRate !== null ? y.faiPassRate + '%' : '—'}</td><td class="num">${y.dtQty ?? '—'}</td>
        <td class="num">${y.dtLeadtimeRate !== null ? y.dtLeadtimeRate + '%' : '—'}</td>
        <td class="num">${y.dtFaiOnTimeRate !== null ? y.dtFaiOnTimeRate + '%' : '—'}</td>
        <td class="num"><b>${y.monthlyTotal}</b></td><td class="num"><b>${y.buTotal}</b></td>
      </tr>`).join('')}</tbody></table>`;
    } else if (activeTab === 'S2') {
      count.textContent = '5 nhóm BU (Sheet "by BU" — 12/2026, Δ = 0)';
      wrap.innerHTML = `<table class="mold-table"><thead><tr>
        <th>Khách hàng</th><th class="num">VN (CY)</th><th class="num">DG</th>
        <th class="num">New</th><th class="num">DT</th><th class="num">Tổng (Bảng 1)</th>
        <th class="num">T1</th><th class="num">T2</th><th class="num">T4</th><th class="num">T5</th>
        <th class="num">T6</th><th class="num">T7</th><th class="num">T8</th><th class="num">T9</th><th class="num">T10</th><th class="num">T11</th><th class="num">T12</th><th class="num">Pend</th>
      </tr></thead><tbody>${D.byBU.table1.map((r) => {
        const key = r.bu.startsWith('Khác') ? 'Other' : r.bu;
        const m = D.byBU.monthlyByBU[key] || new Array(12).fill(0);
        const pd = (D.byBU.pendingByBU && D.byBU.pendingByBU[key]) || 0;
        return `<tr>
          <td><b>${CS.esc(r.bu)}</b></td>
          <td class="num">${r.vn}</td><td class="num">${r.dg}</td><td class="num">${r.newQty}</td><td class="num">${r.dtQty}</td><td class="num"><b>${r.total}</b></td>
          <td class="num">${m[0]}</td><td class="num">${m[1]}</td><td class="num">${m[3]}</td><td class="num">${m[4]}</td>
          <td class="num">${m[5]}</td><td class="num">${m[6]}</td><td class="num">${m[7]}</td><td class="num">${m[8]}</td><td class="num">${m[9]}</td><td class="num">${m[10]}</td><td class="num">${m[11]}</td><td class="num">${pd}</td>
        </tr>`;
      }).join('')}</tbody><tfoot><tr>
        <td>TỔNG CỘNG</td><td class="num">95</td><td class="num">33</td><td class="num">91</td><td class="num">37</td><td class="num">128</td>
        <td class="num">3</td><td class="num">30</td><td class="num">2</td><td class="num">1</td>
        <td class="num">6</td><td class="num">6</td><td class="num">17</td><td class="num">27</td><td class="num">22</td><td class="num">10</td><td class="num">3</td><td class="num">1</td>
      </tr></tfoot></table>`;
    } else if (activeTab === 'S3') {
      count.textContent = 'Sheet "TM Status"';
      wrap.innerHTML = `<table class="mold-table"><thead><tr><th>Năm</th><th class="num">Tooling Qty</th><th>Tình trạng dữ liệu trong file gốc</th></tr></thead>
      <tbody>
        <tr><td>2024</td><td class="num"><b>105</b></td><td>Chỉ có cột Tooling Qty (105), chưa có tỷ lệ On-time/Delay</td></tr>
        <tr><td>2025</td><td class="num">—</td><td>Trống trong file nguồn</td></tr>
        <tr><td><b>2026</b></td><td class="num">—</td><td>${CS.esc(D.tmStatus.y2026Status)}</td></tr>
      </tbody></table>`;
    } else {
      count.textContent = 'Sheet ẩn "TOTAL NT status (2)" (2022–2024)';
      wrap.innerHTML = `<table class="mold-table"><thead><tr><th>Năm</th><th class="num">Tổng</th><th class="num">OP</th><th class="num">CPT</th><th class="num">FC</th><th class="num">MIL</th><th>Ghi chú</th></tr></thead>
      <tbody>
        <tr><td><b>2022</b></td><td class="num">24</td><td class="num">—</td><td class="num">—</td><td class="num">4</td><td class="num">16*</td><td>${CS.esc(D.hiddenHistoryBU['2022'].note)}</td></tr>
        <tr><td><b>2023</b></td><td class="num">61</td><td class="num">25</td><td class="num">—</td><td class="num">31</td><td class="num">5</td><td>${CS.esc(D.hiddenHistoryBU['2023'].note)}</td></tr>
        <tr><td><b>2024</b></td><td class="num">128</td><td class="num">66</td><td class="num">31</td><td class="num">25</td><td class="num">6</td><td>Dữ liệu sheet ẩn lịch sử</td></tr>
      </tbody></table>`;
    }
  }

  function exportAllWorkbook() {
    if (!window.XLSX) return;
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(D.projects), '2026_Projects');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(D.historicalYearly), 'Yearly_Summary');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(D.byBU.table1), 'by_BU_10_2026');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(D.customerByYear), 'Customer_2022_2026');
    XLSX.writeFile(wb, '2026_Mold_Report_All_5_Sheets.xlsx');
  }

  CS.ready(() => {
    document.querySelectorAll('[data-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('[data-tab]').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        activeTab = b.getAttribute('data-tab');
        render();
      });
    });
    document.getElementById('grid-search').addEventListener('input', (e) => { search = e.target.value; render(); });
    document.getElementById('btn-export-all').addEventListener('click', exportAllWorkbook);
    render();
  });
})();
