# 2026-report

Báo cáo tổng hợp dự án khuôn 2026 (**Mold BI 2026 — Executive Dashboard**) được xây dựng từ dữ liệu 2026新项目情况汇总 updated 20261003.xlsx.

## Nội dung chính
- **Trang chủ điều hành:** `index.html` (4 thẻ KPI, 6 biểu đồ ApexCharts tương tác, bộ lọc động, xuất Excel)
- **7 trang phân tích chi tiết (`pages/`):**
  - `pages/chart-monthly-trend.html` — Tiến độ mở khuôn theo tháng 2022–2026 & lũy kế
  - `pages/chart-factory-bu.html` — Phân bổ xưởng VN / DG & cơ cấu New / DT theo khách hàng
  - `pages/chart-project-status.html` — Cơ cấu trạng thái 37 dự án (tương tác lọc 2 chiều)
  - `pages/chart-quality-kpi.html` — KPI chất lượng, đúng hạn & so sánh 2024–2026
  - `pages/chart-project-ranking.html` — Xếp hạng dự án theo 4 tiêu chí
  - `pages/chart-mod-reasons.html` — Phân tích nguyên nhân sửa khuôn 2026
  - `pages/table-excel-data.html` — Bảng dữ liệu đầy đủ 5 sheet (SheetJS Live Grid)