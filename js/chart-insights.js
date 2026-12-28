/**
 * chart-insights.js — Khối Đánh giá, Phân tích kết quả & Định hướng cải thiện
 * Dùng chung cho toàn bộ 6 trang biểu đồ chi tiết trong pages/
 * Toàn bộ con số bám sát 100% file 2026新项目情况汇总 updated 20261003.xlsx
 */
(function (global) {
  'use strict';

  const CS = global.ChartSystem;

  const INSIGHTS = {
    monthly: {
      subtitle: 'Dựa trên chuỗi số liệu 2022–2026 (Sheet "2026" = 122 bộ | Sheet 1 = 115 bộ)',
      statusBadge: 'Tăng trưởng +20,8% YoY',
      eval: [
        '<strong>Sản lượng 2026 tăng mạnh:</strong> Đạt <strong>122 bộ</strong> (Sheet "2026"), tăng <strong>+20,8%</strong> so với 2025 (101 bộ) và <strong>+5,2%</strong> so với tổng tháng 2024 (116 bộ).',
        '<strong>Giai đoạn cao điểm rõ nét:</strong> Tháng 2 (<strong>31 bộ</strong>) và Tháng 9 (<strong>30 bộ</strong>) chiếm <strong>50,0%</strong> tổng sản lượng cả năm.',
        '<strong>Mốc đối chiếu nội bộ:</strong> Chênh lệch <strong>+7 bộ</strong> giữa Sheet "2026" (122) và Sheet 1 / by BU (115) tập trung ở T6, T9, T11–T12.'
      ],
      analysis: [
        '<strong>Mất cân đối tải theo mùa:</strong> Riêng 3 tháng T2, T9, T10 gom tới <strong>79/122 bộ (64,8%)</strong>, trong khi T3 = <strong>0</strong>, T4 = <strong>2</strong>, T5 = <strong>1 bộ</strong> → dễ quá tải máy CNC/EDM & ép thử T0 vào quý III–IV.',
        '<strong>Nguyên nhân lệch số liệu giữa các sheet:</strong> Sheet 1 và Sheet "by BU" dừng cập nhật ở đầu tháng 11 (chỉ ghi 1 bộ T11, 0 bộ T12) và ô <code>C20</code> dính link ngoài <code>[1]2026</code>.',
        '<strong>Áp lực cuối năm:</strong> 9 bộ khởi động ở T11–T12 (ESF5003, TR2601423/Q20567, Q20554) sẽ kéo dài sang đầu năm 2027.'
      ],
      actions: [
        '<strong>Cân bằng công suất theo quý:</strong> Đặt trước thép/đế khuôn và giữ slot máy thử trước 4–6 tuần cho các đợt sóng T2 & T9–T10; giãn tải đơn DT không gấp sang T3–T5.',
        '<strong>Chuẩn hóa 1 nguồn duy nhất:</strong> Lấy Sheet "2026" làm gốc, tự động tổng hợp Sheet 1 & "by BU" bằng công thức nội bộ (gỡ hoàn toàn link ngoài <code>[1]2026</code> và sửa vùng <code>L15</code>).',
        '<strong>Theo dõi chuyển giao 2027:</strong> Lập kế hoạch chốt T0 riêng cho nhóm dự án khởi động T11–T12 ngay từ tuần đầu tháng 1/2027.'
      ],
      targetLabel: 'Mục tiêu 2027',
      targetVal: 'Sai lệch giữa sheet = 0'
    },
    factory: {
      subtitle: 'Đối chiếu phân bổ VN/DG & New/DT giữa Sheet "2026" (122 bộ) và Sheet "by BU" (114 bộ)',
      statusBadge: 'VN chiếm 73,8% tải',
      eval: [
        '<strong>Xưởng Việt Nam (VN/CY) giữ vai trò chủ lực:</strong> Đảm nhận <strong>90/122 bộ (73,8%)</strong> theo Sheet "2026" (và 81/114 = 71,1% theo Sheet "by BU"); Đông Quản (DG) chiếm <strong>32 bộ (26,2%)</strong>.',
        '<strong>Nhóm khách hàng trọng điểm:</strong> 3 nhóm <strong>OP (48 bộ)</strong>, <strong>FC (26 bộ)</strong> và <strong>Shark (18 bộ)</strong> đóng góp <strong>92/122 bộ (75,4%)</strong> toàn năm.',
        '<strong>Tính độc lập của VN tăng rõ:</strong> 100% dự án MIL (12 bộ), VEXOS (3 bộ), SEB (1 bộ) và 80% CPT (8/10 bộ) được thực hiện tại VN.'
      ],
      analysis: [
        '<strong>Mâu thuẫn nghiêm trọng ở phân loại New / DT:</strong> Sheet "by BU" ghi <strong>New 82 / DT 32 (71,9% New)</strong>, nhưng Sheet "2026" ghi <strong>New 49 / DT 73 (40,2% New)</strong> — chênh tới hơn 30 điểm phần trăm, làm sai lệch KPI lead-time và định mức chi phí.',
        '<strong>Rủi ro phụ thuộc BU lớn:</strong> OP + FC chiếm trên <strong>60%</strong> tổng sản lượng; biến động lịch khách hàng của 2 BU này sẽ ảnh hưởng trực tiếp công suất toàn xưởng VN.',
        '<strong>Chưa đồng nhất tên khách hàng:</strong> Sheet "by BU" gom nhóm <em>Khác (26 bộ)</em>, trong khi Sheet "2026" tách thành Shark (18), KA (4), VEXOS (3), SEB (1).'
      ],
      actions: [
        '<strong>Ban hành chuẩn phân loại New vs DT:</strong> Chốt quy tắc cố định (mở mới hoàn toàn vs copy/transfer) và áp dụng đồng nhất cho toàn bộ Sheet "2026", "by BU" và bảng nguồn Kick-off.',
        '<strong>Quản trị công suất liên xưởng VN ↔ DG:</strong> Duy trì ngưỡng điều tiết khi tải VN vượt 85% (đặc biệt với OP/FC), chuẩn hóa SLA bàn giao khuôn T0/EB từ DG về VN.',
        '<strong>Thống nhất danh mục BU chuẩn:</strong> Mapping cố định <code>SN / Lexy / Shark</code> và <code>KA / VEXOS / SEB</code> để báo cáo theo năm so sánh chính xác 100%.'
      ],
      targetLabel: 'Trọng tâm Q1/2027',
      targetVal: 'Chốt chuẩn New/DT'
    },
    status: {
      subtitle: 'Phân tích luồng tiến độ 37 dự án (122 bộ khuôn) trên Sheet "2026"',
      statusBadge: '59,0% chưa qua EB',
      eval: [
        '<strong>Nhóm hoàn thiện giai đoạn cuối đạt 41,0%:</strong> gồm <strong>MP (41 bộ / 12 DA)</strong>, <strong>PP (1 bộ)</strong> và <strong>QB (8 bộ / 4 DA)</strong> — tổng <strong>50/122 bộ</strong>.',
        '<strong>Tỷ lệ MP theo số dự án:</strong> <strong>12/37 dự án (32,4%)</strong> đã bước vào sản xuất hàng loạt (MP).',
        '<strong>Đã ghi nhận ngày đóng (结案时间):</strong> mới có <strong>10/37 dự án (27,0%)</strong> được điền ngày kết thúc chính thức.'
      ],
      analysis: [
        '<strong>Tồn đọng lớn ở giữa phễu:</strong> Có tới <strong>34 bộ (12 DA)</strong> ở <strong>T0-TN</strong> và <strong>30 bộ (6 DA)</strong> ở <strong>EB</strong> — cộng thêm <strong>8 bộ Processing</strong> là <strong>72/122 bộ (59,0%)</strong> chưa đạt QB/MP.',
        '<strong>Chậm cập nhật đóng dự án:</strong> 3 dự án đã lên MP (trong đó có dự án lớn nhất <strong>SV061: 24+2 bộ</strong>, TR2600457, TR2500634) vẫn bỏ trống cột <code>结案时间</code>.',
        '<strong>Chưa đồng nhất tên trạng thái:</strong> Nhóm <code>T0-TN</code> gom lẫn nhiều mức độ hoàn thiện khác nhau (từ mới thử T0 đến chờ duyệt T1/T2).'
      ],
      actions: [
        '<strong>Giải phóng điểm nghẽn T0-TN & EB:</strong> Tổ chức họp rà soát hàng tuần riêng cho 18 dự án (64 bộ) đang nằm ở <code>T0-TN</code> và <code>EB</code> để đẩy ít nhất 70% sang QB/PP trong Q1/2027.',
        '<strong>Khóa tiêu chí đóng dự án (MP Closure):</strong> Quy định điền đầy đủ <code>结案时间</code>, thanh toán final và hồ sơ SER ngay khi đạt MP (ưu tiên đóng SV061, TR2600457, TR2500634).',
        '<strong>Tách rõ mốc trạng thái:</strong> Chuẩn hóa luồng <code>DFM → Design → Processing → T0 → T1/ESB → EB → QB → PP → MP</code> thay cho nhãn gộp <code>T0-TN</code>.'
      ],
      targetLabel: 'Mục tiêu Q1/2027',
      targetVal: 'Đẩy 70% T0-TN/EB lên QB+'
    },
    quality: {
      subtitle: 'Đánh giá T0 đúng hạn (95%), T0 FAI đạt (73%), Sửa đúng hạn (99%) & KH改模 đúng hạn (98%)',
      statusBadge: 'Điểm yếu: FAI 73%',
      eval: [
        '<strong>Tiến độ giao hàng & phản hồi cực tốt:</strong> T0 đúng hạn đạt <strong>95%</strong> (phục hồi mạnh từ 46%* của 2025), sửa khuôn đúng hạn <strong>99%</strong> và KH改模 đúng hạn <strong>98%</strong>.',
        '<strong>Chất lượng lần đầu (T0 FAI) sụt giảm:</strong> Chỉ đạt <strong>73%</strong>, thấp hơn <strong>−13 điểm %</strong> so với năm 2025 (86%) và chỉ nhỉnh hơn 2024 (+2 điểm %).',
        '<strong>Mức độ hoàn chỉnh dữ liệu:</strong> 33/37 dự án có số liệu T0/FAI; các dự án mới T10–T12 chưa đến mốc đo.'
      ],
      analysis: [
        '<strong>Nhóm kéo giảm T0 FAI (&lt;60%):</strong> <strong>Q20535 (0%)</strong>, <strong>TR2200637/638 (40%)</strong>, <strong>PBLSV715 (40%)</strong>, <strong>TR2600492 (54%)</strong> và <strong>TR2500634 (57%)</strong> — cho thấy kiểm soát kích thước & biến dạng trước T0 chưa chặt.',
        '<strong>Nhóm kéo giảm T0 đúng hạn (≤80%):</strong> <strong>TR2601083 (66,7%)</strong>, <strong>KCL LA341 (70%)</strong>, <strong>TR2600539 (70%)</strong> và <strong>TR2600538 (80%)</strong> — chủ yếu ở cụm dự án lớn/đồng loạt.',
        '<strong>Rủi ro công thức Excel:</strong> Các ô tổng <code>K41</code> (bỏ sót dòng 39) và <code>S41</code> (cắt ở dòng 20) chưa bao quát hết 37 dòng; số liệu 2025 trên Sheet 1 chia cho tổng B8 gây méo tỷ lệ.'
      ],
      actions: [
        '<strong>Tăng T0 FAI từ 73% → ≥85%:</strong> Bắt buộc checklist DFM + phân tích Moldflow (biến dạng/co ngót) và rà soát dung sai quan trọng trước khi xuống thép cho mọi khuôn mới/DT.',
        '<strong>Hậu kiểm (Lessons Learned) 5 dự án FAI thấp:</strong> Phân tích lỗi kích thước đặc trưng của Q20535, TR2200637/638, PBLSV715 để cập nhật vào tiêu chuẩn thiết kế khuôn.',
        '<strong>Cảnh báo sớm trước T0 7 ngày:</strong> Kích hoạt theo dõi đỏ cho các dự án ≥6 bộ (tương tự TR2601083, LA341, TR2600539) để giữ vững T0 On-time ≥95%.'
      ],
      targetLabel: 'Mục tiêu FAI 2027',
      targetVal: '73% → ≥85%'
    },
    ranking: {
      subtitle: 'Phân tích mức độ tập trung Pareto (Top dự án theo quy mô, sửa đổi & cột T)',
      statusBadge: 'SV061 chiếm 43,7% sửa đổi',
      eval: [
        '<strong>Quy mô tập trung cao:</strong> Top 5 dự án theo số bộ (<strong>SV061: 24</strong>, TR2601083: 8, KCL LA341: 8, TR2600539: 7, CFP150: 6) chiếm <strong>53/122 bộ (43,4%)</strong>.',
        '<strong>SV061 là dự án tâm điểm cả năm:</strong> Riêng 2 dòng SV061 (24+2 bộ = <strong>21,3%</strong> số khuôn) chiếm <strong>62/142 lượt sửa (43,7%)</strong>, <strong>20/27 lần KH改模 (74,1%)</strong> và <strong>116/264 cột T (43,9%)</strong>.',
        '<strong>Tỷ lệ sửa đổi cao ở một số dự án nhỏ:</strong> Không chỉ dự án lớn mà các dự án 1–4 bộ cũng phát sinh rất nhiều lần chỉnh sửa.'
      ],
      analysis: [
        '<strong>Cường độ sửa đổi bất thường (≥2,5 lần/bộ):</strong> <strong>TR25001161</strong> (7 lần / 1 bộ), <strong>TR2600501</strong> (8 lần / 2 bộ = 4,0/bộ), <strong>TR2400035</strong> (8 lần / 2 bộ = 4,0/bộ), <strong>TR2500634</strong> (7 lần / 2 bộ = 3,5/bộ), <strong>Q20535</strong> (6 lần / 2 bộ = 3,0/bộ) và <strong>D056</strong> (10 lần / 4 bộ = 2,5/bộ).',
        '<strong>Rủi ro đơn điểm (Single-point risk):</strong> Tải lớn dồn vào vài dự án chủ lực khiến nhóm kỹ sư/xưởng khuôn dễ bị nghẽn dây chuyền.',
        '<strong>Nhầm lẫn đơn vị cột T (<code>试模总工时</code>):</strong> Giá trị đang ghi gần với số lần thử khuôn hơn là tổng giờ chạy máy — cần tách bạch để đo đúng chi phí ép thử.'
      ],
      actions: [
        '<strong>Quản trị phân tầng dự án (Tier-1):</strong> Thiết lập cơ chế báo cáo tiến độ & dự phòng nguồn lực riêng (PM + kỹ sư backup) cho mọi dự án có quy mô <strong>≥6 bộ</strong>.',
        '<strong>Chặn lặp lại lỗi ở nhóm sửa ≥3 lần/bộ:</strong> Thực hiện họp 8D / RCA cho TR25001161, TR2600501, TR2400035, TR2500634, Q20535 và chuẩn hóa checklist nghiệm thu khuôn trước thử.',
        '<strong>Tách rõ 2 chỉ số thử khuôn:</strong> Tạo riêng cột <strong>Số lần thử (次)</strong> và <strong>Tổng giờ máy (h)</strong> để tính chính xác chi phí thử khuôn trên mỗi bộ.'
      ],
      targetLabel: 'Ngưỡng kiểm soát 2027',
      targetVal: '≤ 1,5 lần sửa / bộ'
    },
    mod: {
      subtitle: 'Phân tích 142 lượt sửa nội bộ & 27 lượt khách hàng yêu cầu (KH改模)',
      statusBadge: '63,4% chưa tách nguyên nhân',
      eval: [
        '<strong>Tổng khối lượng sửa đổi lớn:</strong> <strong>142 lượt sửa</strong> (cột M) + <strong>27 lượt KH改模</strong> (cột R), tỷ lệ sửa đúng hạn bình quân đạt <strong>99%</strong>.',
        '<strong>Cơ cấu trong 52 lượt đã phân loại:</strong> <strong>Kỹ thuật (工程) = 30 lượt (57,7%)</strong>, <strong>Xưởng khuôn (模房) = 17 lượt (32,7%)</strong>, <strong>Khác (其他) = 5 lượt (9,6%)</strong>.',
        '<strong>Tập trung KH改模:</strong> Riêng <strong>SV061</strong> chiếm <strong>20/27 lượt (74,1%)</strong> yêu cầu thay đổi từ khách hàng.'
      ],
      analysis: [
        '<strong>Khoảng trống dữ liệu nghiêm trọng:</strong> Tới <strong>90/142 lượt (63,4%) chưa được phân loại nguyên nhân</strong> (không ghi nhận thuộc Xưởng khuôn, Kỹ thuật hay Khác), bao gồm cả 62 lượt của SV061 và 10 lượt của D056.',
        '<strong>Lỗi kỹ thuật chiếm đa số:</strong> Trong phần đã bóc tách, nguyên nhân từ <strong>Kỹ thuật (57,7%)</strong> cao gần gấp đôi Xưởng khuôn (32,7%), tập trung ở TR25001161 (7), TR2600501 (7), PBLPS01 (5).',
        '<strong>Lỗi công thức Excel:</strong> Ô <code>O41</code> bị lưu dạng chữ <code>"=SUM(O3:O19)"</code> nên không hiển thị tổng <strong>30</strong>; các ô <code>P41, R41, S41</code> cắt ở dòng 20; Sheet 3 <strong>"TM Status"</strong> bỏ trống 100% cho năm 2026.'
      ],
      actions: [
        '<strong>Bắt buộc gắn nhãn nguyên nhân 100%:</strong> Mọi phiếu sửa khuôn phải chọn rõ <code>模房 / 工程 / 其他 / 客户TM</code> trước khi đóng ca — kéo tỷ lệ chưa phân loại từ <strong>63,4% → &lt;5%</strong>.',
        '<strong>Giảm lỗi kỹ thuật trước T0:</strong> Bổ sung bước Review chéo thiết kế 3D/kết cấu trượt-đẩy & DFMEA cho mọi khuôn mới để giảm tỷ trọng sửa do Kỹ thuật.',
        '<strong>Sửa công thức & đồng bộ Sheet 3 "TM Status":</strong> Chuyển <code>O41</code> sang công thức số <code>=SUM(O3:O39)</code>, mở rộng <code>P41/R41/S41</code> xuống dòng 39 và kết nối đầy đủ dữ liệu KH改模 để đối soát thanh toán/SER.'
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
