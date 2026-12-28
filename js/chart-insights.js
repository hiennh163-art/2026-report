/**
 * chart-insights.js — Khối Đánh giá, Phân tích kết quả & Định hướng cải thiện
 * Đồng bộ 100% số liệu đã chuẩn hóa Δ = 0 (2026新项目情况汇总_updated_from_Yan1209_20261228.xlsx)
 * Tổng: 128 bộ (127 T1–T12 + 1 Pending Q20584) | 39 dự án | VN 95 / DG 33 | New 91 / DT 37
 */
(function (global) {
  'use strict';

  const CS = global.ChartSystem;

  const INSIGHTS = {
    monthly: {
      subtitle: 'Dựa trên chuỗi số liệu đã đồng bộ 2022–2026 (T1–T12 = 127 bộ + 1 Pending = 128 bộ, Δ = 0)',
      statusBadge: 'Tăng trưởng +26,7% YoY',
      eval: [
        '<strong>Sản lượng 2026 tăng mạnh:</strong> Đạt <strong>128 bộ</strong> (127 bộ có lịch T1–T12 + 1 Pending <code>Q20584</code>), tăng <strong>+26,7%</strong> so với 2025 (101 bộ) và <strong>+10,3%</strong> so với tổng tháng 2024 (116 bộ).',
        '<strong>Đã đồng bộ hoàn toàn Δ = 0:</strong> Sheet 1, Sheet "by BU" và Sheet "2026" đều khớp tuyệt đối từng tháng từ T1 đến T12 (đã gỡ link ngoài <code>[1]2026</code>).',
        '<strong>Đỉnh cao điểm tập trung:</strong> T2 (<strong>30 bộ</strong>), T9 (<strong>27 bộ</strong>) và T10 (<strong>22 bộ</strong>) đóng góp <strong>79/128 bộ (61,7%)</strong> cả năm.'
      ],
      analysis: [
        '<strong>Mất cân đối tải theo mùa:</strong> T3 = <strong>0</strong>, T5 = <strong>1</strong>, T4 = <strong>2 bộ</strong> trong khi T2 & T9–T10 dồn tải lớn → dễ gây nghẽn máy CNC/EDM và máy ép thử T0.',
        '<strong>Đuôi dự án gối sang 2027:</strong> T11 có <strong>10 bộ</strong> (ESF5003=4, TR2601450=5, Q20554=1), T12 có <strong>3 bộ</strong> (TR2601423/Q20567) và <strong>1 bộ Pending</strong> (Q20584).',
        '<strong>Dự báo Pipeline ngoài tổng:</strong> Dòng <code>FC01 (OP, 9 bộ)</code> ở Yan SUM R49 chưa có mã khuôn/xưởng/ngày Kick-off nên được tách riêng ngoài 128.'
      ],
      actions: [
        '<strong>Cân bằng công suất theo quý:</strong> Đặt trước thép/đế khuôn và slot máy thử trước 4–6 tuần cho các đợt sóng T2 và T9–T10; giãn tải đơn DT không gấp sang T3–T5.',
        '<strong>Theo dõi chuyển tiếp Q1/2027:</strong> Chốt lịch T0 riêng cho 14 bộ cuối năm (10 bộ T11 + 3 bộ T12 + 1 bộ Pending) và xác minh trạng thái <code>FC01 (9 bộ)</code>.',
        '<strong>Duy trì 1 nguồn chuẩn:</strong> Tiếp tục giữ liên kết công thức nội bộ Sheet "by BU" ↔ Sheet 1 để không phát sinh lại chênh lệch.'
      ],
      targetLabel: 'Trạng thái đối soát',
      targetVal: 'Sai lệch Δ = 0 ✓'
    },
    factory: {
      subtitle: 'Đồng bộ hoàn toàn Sheet "2026" & "by BU": 128 bộ (VN 95 / DG 33 | New 91 / DT 37)',
      statusBadge: 'VN 74,2% · New 71,1%',
      eval: [
        '<strong>Xưởng Việt Nam (CY/VN) là trụ cột:</strong> Đảm nhận <strong>95/128 bộ (74,2%)</strong>, Đông Quản (DG) đảm nhận <strong>33/128 bộ (25,8%)</strong>.',
        '<strong>Cơ cấu New / DT đã thống nhất 100%:</strong> <strong>New = 91 bộ (71,1%)</strong> và <strong>DT = 37 bộ (28,9%)</strong> trên cả 3 sheet (đã sửa 8 dự án bị đảo nhãn trước đó).',
        '<strong>Top 3 nhóm BU chính:</strong> <strong>OP (47 bộ, 36,7%)</strong>, <strong>FC (26 bộ, 20,3%)</strong> và <strong>Other (26 bộ, 20,3%: SN 10, Lexy 8, KA 4, VEXOS 3, SEB 1)</strong>.'
      ],
      analysis: [
        '<strong>Phụ thuộc lớn vào OP & FC:</strong> 2 BU này chiếm <strong>57,0%</strong> tổng sản lượng; kế hoạch thay đổi của khách hàng ảnh hưởng trực tiếp tải máy VN.',
        '<strong>Khách hàng 100% tại VN:</strong> <strong>MIL (13 bộ)</strong>, <strong>VEXOS (3 bộ)</strong>, <strong>SEB (1 bộ)</strong> đều chạy hoàn toàn tại VN; <strong>CPT (14/16 bộ = 87,5%)</strong> cũng tập trung ở VN.',
        '<strong>Điểm cần xác nhận nhỏ:</strong> <code>TR2400035 (OP, 2 bộ)</code> đang giữ DG 1 / CY 1 theo Yan SUM, trong khi file Kick-off và Zhou Gong ghi VN 2.'
      ],
      actions: [
        '<strong>Quản trị cân bằng tải VN ↔ DG:</strong> Đặt ngưỡng điều tiết khi tải VN vượt 85%, sẵn sàng chuyển các khuôn ít ràng buộc sang DG và khóa SLA bàn giao T0/EB.',
        '<strong>Xác nhận lại TR2400035:</strong> Rà soát chứng từ vật lý/đế khuôn thực tế để chốt dứt điểm DG 1/CY 1 hay VN 2.',
        '<strong>Giữ chuẩn danh mục 9 BU:</strong> Duy trì mapping <code>OP, CPT, FC, MIL, SN, Lexy, KA, VEXOS, SEB</code> xuyên suốt 2027.'
      ],
      targetLabel: 'Mục tiêu công suất',
      targetVal: 'Cân bằng VN ≤85% tải'
    },
    status: {
      subtitle: 'Phân tích luồng tiến độ chuẩn 39 dự án (128 bộ khuôn) theo 8 giai đoạn thực tế',
      statusBadge: 'MP 28,9% · Chưa qua EB 64,1%',
      eval: [
        '<strong>Nhóm giai đoạn cuối (MP/PP/QB) = 47/128 bộ (36,7%):</strong> <strong>MP (37 bộ / 10 DA)</strong>, <strong>PP (1 bộ / 1 DA)</strong>, <strong>QB (9 bộ / 5 DA)</strong>.',
        '<strong>Nhóm đang triển khai T1 / ESB / EB = 67/128 bộ (52,3%):</strong> <strong>T1 (38 bộ / 11 DA)</strong>, <strong>EB (20 bộ / 6 DA)</strong>, <strong>ESB (9 bộ / 1 DA — TR2601083)</strong>.',
        '<strong>Nhóm đầu vào (Processing / DFM) = 14/128 bộ (10,9%):</strong> <strong>Processing (8 bộ / 3 DA)</strong> và <strong>DFM (6 bộ / 2 DA: TR2601450, Q20584)</strong>.'
      ],
      analysis: [
        '<strong>Tồn đọng lớn ở giữa phễu:</strong> Tới <strong>81/128 bộ (63,3%)</strong> chưa bước vào giai đoạn QB/PP/MP — áp lực thử mẫu và sửa khuôn T1/EB rất cao vào đầu Q1/2027.',
        '<strong>Thiếu ngày đóng dự án (结案时间):</strong> Chỉ <strong>10/39 dự án (25,6%)</strong> có ngày đóng chính thức; các dự án MP lớn như <strong>SV061 (26 bộ)</strong>, TR2600457 vẫn chưa ghi ngày đóng.',
        '<strong>Đã tách rõ nhãn trạng thái:</strong> Bỏ nhãn gộp <code>T0-TN</code> cũ, chuyển hẳn sang chuỗi chuẩn <code>DFM → Processing → T1 → ESB → EB → QB → PP → MP</code>.'
      ],
      actions: [
        '<strong>Chiến dịch giải phóng T1 & EB:</strong> Theo dõi sát hàng tuần cho 18 dự án (<strong>67 bộ</strong>) ở T1/ESB/EB, ưu tiên dự án lớn (<code>TR2601083: 9 bộ</code>, <code>KCL LA341: 8 bộ</code>, <code>TR2600458~468: 7 bộ</code>, <code>TR2601105: 6 bộ</code>).',
        '<strong>Đóng sổ dứt điểm nhóm MP:</strong> Bắt buộc điền <code>结案时间</code>, thanh toán final và hồ sơ SER cho toàn bộ 10 dự án MP (đặc biệt SV061).',
        '<strong>Khóa cổng DFM → Processing:</strong> Theo sát 2 dự án DFM (<code>TR2601450: 5 bộ</code>, <code>Q20584: 1 bộ</code>) để duyệt thiết kế và chốt Kick-off đúng hạn.'
      ],
      targetLabel: 'Mục tiêu Q1/2027',
      targetVal: 'Đẩy 70% T1/EB lên QB+'
    },
    quality: {
      subtitle: 'Đánh giá KPI từ dòng tổng R43 (đã sửa vùng công thức đủ 39 dự án)',
      statusBadge: 'Điểm yếu: FAI 73%',
      eval: [
        '<strong>Tiến độ giao hàng & phản hồi tốt:</strong> T0 đúng hạn đạt <strong>95%</strong> (phục hồi mạnh từ 46%* của 2025), sửa khuôn đúng hạn <strong>99%</strong> và KH改模 đúng hạn <strong>98%</strong>.',
        '<strong>Chất lượng lần đầu (T0 FAI) còn thấp:</strong> Chỉ đạt <strong>73%</strong>, giảm <strong>−13 điểm %</strong> so với năm 2025 (86%).',
        '<strong>Công thức đã chuẩn hóa:</strong> <code>K43, L43, Q43, S43</code> đã bao quát đầy đủ dòng 3–41 (39 dự án).'
      ],
      analysis: [
        '<strong>Nhóm kéo giảm T0 FAI (&lt;60%):</strong> <strong>Q20535 (0%)</strong>, <strong>TR2200637/638 (40%)</strong>, <strong>PBLSV715 (40%)</strong>, <strong>TR2600492 (54%)</strong> và <strong>TR2500634 (57%)</strong>.',
        '<strong>Nhóm kéo giảm T0 đúng hạn (≤80%):</strong> <strong>TR2601083 (66,7%)</strong>, <strong>KCL LA341 (70%)</strong>, <strong>TR2600458~468 (70%)</strong> và <strong>TR2600538 (80%)</strong>.',
        '<strong>Dữ liệu cần bổ sung:</strong> Các dự án T11–T12 và DFM (14 bộ) chưa đến mốc đo T0/FAI; nên cập nhật lại KPI K..V mới nhất từ file thử khuôn T12.'
      ],
      actions: [
        '<strong>Nâng T0 FAI từ 73% → ≥85%:</strong> Bắt buộc checklist DFM + phân tích co ngót/biến dạng (Moldflow) và rà soát dung sai quan trọng trước khi gia công thép.',
        '<strong>Hậu kiểm 5 dự án FAI thấp:</strong> Phân tích lỗi kích thước lặp lại của Q20535, TR2200637/638, PBLSV715 để cập nhật tiêu chuẩn thiết kế khuôn.',
        '<strong>Cảnh báo sớm T0 trước 7 ngày:</strong> Ưu tiên theo dõi cụm dự án ≥6 bộ (TR2601083, LA341, TR2600458~468) để giữ vững T0 On-time ≥95%.'
      ],
      targetLabel: 'Mục tiêu FAI 2027',
      targetVal: '73% → ≥85%'
    },
    ranking: {
      subtitle: 'Phân tích tập trung Pareto trên 39 dự án (128 bộ, gồm TR2601083=9, ESF5003=4, TR2601450=5, Q20584=1)',
      statusBadge: 'SV061 chiếm 43,7% sửa đổi',
      eval: [
        '<strong>Top 5 dự án theo số bộ:</strong> <strong>SV061 (24)</strong>, <strong>TR2601083 (9)</strong>, <strong>KCL LA341 (8)</strong>, <strong>TR2600458~468 (7)</strong>, <strong>CFP150 (6)</strong> = <strong>54/128 bộ (42,2%)</strong>.',
        '<strong>SV061 là dự án tâm điểm cả năm:</strong> 2 dòng SV061 (26 bộ = <strong>20,3%</strong> số khuôn) chiếm <strong>62/142 lượt sửa (43,7%)</strong>, <strong>20/27 KH改模 (74,1%)</strong> và <strong>116/264 cột T (43,9%)</strong>.',
        '<strong>Nhóm dự án mới cập nhật:</strong> Bổ sung đầy đủ <code>TR2601450 (5 bộ)</code>, <code>Q20584 (1 bộ)</code>; sửa <code>TR2601083 (8 → 9)</code> và <code>ESF5003 (5 → 4)</code>.'
      ],
      analysis: [
        '<strong>Cường độ sửa đổi cao (≥2,5 lần/bộ):</strong> <strong>TR25001161</strong> (7/1 bộ), <strong>TR2600501</strong> (8/2 bộ = 4,0), <strong>TR2400035</strong> (8/2 bộ = 4,0), <strong>TR2500634</strong> (7/2 bộ = 3,5), <strong>Q20535</strong> (6/2 bộ = 3,0), <strong>D056</strong> (10/4 bộ = 2,5).',
        '<strong>Rủi ro đơn điểm:</strong> Khối lượng dồn mạnh vào cụm dự án ≥6 bộ khiến kỹ sư & máy móc dễ bị nghẽn dây chuyền khi có thay đổi thiết kế.',
        '<strong>Đơn vị cột T (<code>试模总工时</code>):</strong> Giá trị phản ánh số lần thử khuôn hơn là tổng giờ chạy máy — cần tách thành 2 cột riêng.'
      ],
      actions: [
        '<strong>Quản trị dự án Tier-1 (≥6 bộ):</strong> Thiết lập PM + kỹ sư backup và họp tiến độ 2 lần/tuần cho các dự án lớn (SV061, TR2601083, LA341, TR2600458~468, CFP150, TR2601105).',
        '<strong>Phân tích 8D cho nhóm sửa ≥3 lần/bộ:</strong> Chặn lặp lại lỗi cơ khí/kích thước trên các khuôn nhỏ nhưng sửa nhiều lần.',
        '<strong>Chuẩn hóa cột thử khuôn:</strong> Tách riêng <strong>Số lần thử (次)</strong> và <strong>Tổng giờ máy (h)</strong> để tính chính xác chi phí thử khuôn.'
      ],
      targetLabel: 'Ngưỡng kiểm soát 2027',
      targetVal: '≤ 1,5 lần sửa / bộ'
    },
    mod: {
      subtitle: 'Đã sửa lỗi công thức O43 = 30, P43 = 5, R43 = 27 (bao quát đủ 39 dự án)',
      statusBadge: '63,4% chưa tách nguyên nhân',
      eval: [
        '<strong>Tổng khối lượng sửa đổi:</strong> <strong>142 lượt sửa</strong> (<code>M43</code>) + <strong>27 lượt KH改模</strong> (<code>R43</code>), tỷ lệ đúng hạn bình quân <strong>99%</strong>.',
        '<strong>Đã khắc phục lỗi công thức O43:</strong> Đổi từ chuỗi text <code>"=SUM(O3:O19)"</code> sang công thức số <code>=SUM(O3:O41) = 30</code>.',
        '<strong>Cơ cấu trong 52 lượt đã gắn nhãn:</strong> <strong>Kỹ thuật (工程) = 30 (57,7%)</strong>, <strong>Xưởng khuôn (模房) = 17 (32,7%)</strong>, <strong>Khác = 5 (9,6%)</strong>.'
      ],
      analysis: [
        '<strong>Thiếu phân loại nguyên nhân:</strong> Còn <strong>90/142 lượt (63,4%) chưa tách rõ nguyên nhân</strong> (gồm cả 62 lượt SV061 và 10 lượt D056).',
        '<strong>Kỹ thuật chiếm tỷ trọng cao:</strong> Trong phần đã bóc tách, sửa do <strong>Kỹ thuật (57,7%)</strong> gần gấp đôi Xưởng khuôn (32,7%).',
        '<strong>Sheet 3 "TM Status" còn trống:</strong> Chưa được cập nhật số liệu TM năm 2026 để đối soát thanh toán/SER.'
      ],
      actions: [
        '<strong>Bắt buộc gắn nhãn nguyên nhân 100%:</strong> Mọi phiếu sửa khuôn phải chọn <code>模房 / 工程 / 其他 / 客户TM</code> trước khi đóng ca (giảm tỷ lệ chưa phân loại xuống <strong>&lt;5%</strong>).',
        '<strong>Giảm lỗi kỹ thuật trước T0:</strong> Bổ sung review chéo 3D/kết cấu trượt-đẩy & DFMEA trước khi cắt thép.',
        '<strong>Cập nhật đồng bộ Sheet 3 "TM Status":</strong> Đưa đầy đủ dữ liệu KH改模 năm 2026 vào Sheet 3 để khớp nối chứng từ SER/thanh toán.'
      ],
      targetLabel: 'Mục tiêu dữ liệu 2027',
      targetVal: '100% gắn nguyên nhân'
    }
  };

  function renderInsight(containerId, key) {
    const el = document.getElementById(containerId);
    const data = INSIGHTS[key];
    if (!el || !data) return;

    el.innerHTML = `
      <div class="insight-card">
        <div class="insight-card__head">
          <div>
            <h2 class="insight-card__title">
              <i data-lucide="sparkles"></i>
              Đánh Giá, Phân Tích Kết Quả & Định Hướng Cải Thiện
            </h2>
            <p class="insight-card__sub">${CS.esc(data.subtitle)}</p>
          </div>
          <span class="kpi-chip kpi-chip--blue">${CS.esc(data.statusBadge)}</span>
        </div>
        <div class="insight-grid">
          <div class="insight-col insight-col--eval">
            <div class="insight-col__head">
              <span class="insight-col__badge"><i data-lucide="check-circle-2"></i></span>
              <span>1. Đánh giá kết quả</span>
            </div>
            <ul class="insight-list">
              ${data.eval.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </div>
          <div class="insight-col insight-col--analysis">
            <div class="insight-col__head">
              <span class="insight-col__badge"><i data-lucide="search-check"></i></span>
              <span>2. Phân tích nguyên nhân & điểm nghẽn</span>
            </div>
            <ul class="insight-list">
              ${data.analysis.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </div>
          <div class="insight-col insight-col--action">
            <div class="insight-col__head">
              <span class="insight-col__badge"><i data-lucide="compass"></i></span>
              <span>3. Định hướng cải thiện tiếp theo</span>
            </div>
            <ul class="insight-list">
              ${data.actions.map((item) => `<li>${item}</li>`).join('')}
            </ul>
            <div class="insight-target-tag">
              <span>${CS.esc(data.targetLabel)}</span>
              <span class="val">${CS.esc(data.targetVal)}</span>
            </div>
          </div>
        </div>
      </div>`;

    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  global.ChartInsights = { render: renderInsight };
})(window);
