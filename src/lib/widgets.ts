/**
 * Tên + mô tả hiển thị cho từng productId — header mỗi widget demo đọc từ đây
 * để các trang không phải lặp lại.
 */
export type WidgetInfo = { name: string; description: string };

export const WIDGETS: Record<string, WidgetInfo> = {
  'menu-derivatives': {
    name: 'Phái sinh',
    description:
      'Bản tin khuyến nghị hợp đồng tương lai: biên hỗ trợ / kháng cự và khoảng trống giá theo ngày.',
  },
  'menu-signals': {
    name: 'Tín hiệu — menu đầy đủ',
    description:
      'Danh sách tín hiệu theo nhóm (Đáng đầu tư, Rủi ro, Nắm giữ tốt…) kèm ô tìm kiếm mã.',
  },
  'comp-signals': {
    name: 'Tín hiệu — khối gọn',
    description: 'Khối tín hiệu thu gọn, đặt cạnh nội dung khác của trang.',
  },
  'menu-board': {
    name: 'Bảng điện',
    description:
      'Chỉ số thị trường và bảng giá theo sàn (HOSE, VN30, HNX, UPCOM), cập nhật realtime.',
  },
  'menu-news': {
    name: 'Tin tức thị trường',
    description:
      'Tin tức theo nhóm ngành kèm dòng tiền ngành; cuộn tới cuối để tải thêm.',
  },
  'menu-reports': {
    name: 'Báo cáo — menu đầy đủ',
    description:
      'Không gian báo cáo: người xem tự thêm và bố trí biểu đồ ngay trong widget.',
  },
  'comp-reports': {
    name: 'Báo cáo — khối gọn',
    description: 'Khối báo cáo thu gọn, cùng nội dung với bản menu đầy đủ.',
  },
  'comp-stock-detail': {
    name: 'Chi tiết cổ phiếu',
    description:
      'Biểu đồ giá, sổ lệnh, khớp lệnh và các tab tài chính / cổ đông / hồ sơ của một mã.',
  },
  'comp-financials': {
    name: 'Báo cáo tài chính',
    description: 'Bảng cân đối, kết quả kinh doanh, lưu chuyển tiền tệ theo quý / năm.',
  },
  'comp-shareholders': {
    name: 'Cổ đông',
    description: 'Cơ cấu sở hữu, cổ đông lớn và giao dịch nội bộ.',
  },
  'comp-profile': {
    name: 'Hồ sơ doanh nghiệp',
    description: 'Giới thiệu, thông tin niêm yết và danh sách công ty con.',
  },
  'comp-news': {
    name: 'Tin tức doanh nghiệp',
    description: 'Tin tức, báo cáo tài chính và văn bản công bố của doanh nghiệp.',
  },
  'overlay-stock-detail': {
    name: 'Drawer chi tiết cổ phiếu',
    description:
      'Mount là tự mở drawer Chi tiết cổ phiếu; khối host chỉ hiển thị trạng thái.',
  },
  'overlay-index-detail': {
    name: 'Chi tiết chỉ số',
    description: 'Biểu đồ chỉ số thị trường và bảng top cổ phiếu ảnh hưởng.',
  },
  'overlay-industry-detail': {
    name: 'Chi tiết ngành',
    description: 'Biểu đồ chỉ số ngành và bảng top cổ phiếu trong ngành.',
  },
  'stock-filter': {
    name: 'Bộ lọc cổ phiếu',
    description:
      'Lọc mã theo sàn và điều kiện kỹ thuật; chọn mã sẽ bắn sự kiện qua onPartnerAction.',
  },
  'comp-trading-view': {
    name: 'Biểu đồ kỹ thuật TradingView',
    description:
      'Biểu đồ nến kỹ thuật đầy đủ chỉ báo, công cụ vẽ và đa khung thời gian cho mã chứng khoán được chọn.',
  },
  'comp-report-smart-money': {
    name: 'Báo cáo — Dòng tiền thông minh',
    description:
      'Biểu đồ theo dõi dòng tiền thông minh luân chuyển trên thị trường theo phiên.',
  },
  'comp-report-top-stocks': {
    name: 'Báo cáo — Top cổ phiếu biến động',
    description:
      'Biểu đồ xếp hạng nhóm cổ phiếu tăng / giảm mạnh và thanh khoản dẫn đầu thị trường.',
  },
  'comp-report-active-buysell': {
    name: 'Báo cáo — Chủ động mua bán',
    description:
      'Biểu đồ phân tích tỷ trọng khớp lệnh chủ động Mua / Bán trên toàn thị trường.',
  },
  'comp-report-volume': {
    name: 'Báo cáo — Đột biến khối lượng',
    description:
      'Biểu đồ phát hiện các mã có khối lượng giao dịch đột biến so với trung bình nhiều phiên.',
  },
  'comp-report-sector-group': {
    name: 'Báo cáo — Biến động nhóm ngành',
    description:
      'Biểu đồ so sánh hiệu suất tăng trưởng và dòng tiền giữa các nhóm ngành trên thị trường.',
  },
  'comp-report-rrg-industry': {
    name: 'Báo cáo — Chu kỳ ngành (RRG)',
    description:
      'Biểu đồ Relative Rotation Graph (RRG) xác định vị trí chu kỳ Dẫn dắt / Suy yếu / Tích lũy / Cải thiện của các ngành.',
  },
  'comp-report-correlates-indust': {
    name: 'Báo cáo — Tương quan các ngành',
    description:
      'Biểu đồ ma trận và đường tương quan biến động giữa các nhóm ngành chứng khoán.',
  },
  'comp-report-top-sym-indust': {
    name: 'Báo cáo — Top cổ phiếu trong ngành',
    description:
      'Biểu đồ xếp hạng các cổ phiếu dẫn dắt trong từng nhóm ngành cụ thể.',
  },
  'comp-report-impact': {
    name: 'Báo cáo — Tác động tới INDEX',
    description:
      'Biểu đồ nhóm cổ phiếu đóng góp điểm tăng và kéo giảm mạnh nhất tới chỉ số thị trường (VNINDEX, VN30…).',
  },
  'comp-report-stock-trend': {
    name: 'Báo cáo — Biểu đồ xu hướng cổ phiếu',
    description:
      'Biểu đồ phân bổ xu hướng kỹ thuật ngắn hạn / trung hạn của các cổ phiếu trên thị trường.',
  },
  chatpanel: {
    name: 'FAC ChatPanel — Trợ lý AI tài chính',
    description:
      'Khung chat hỏi đáp AI tài chính theo luồng riêng FacAgentChat (/financial-panel/chatpanel.js).',
  },
};

export type CatalogWidgetSpec = {
  index: number;
  productId: string;
  kind: 'menu' | 'component';
  height: number;
  symbol?: string;
  features?: { internalOverlays?: boolean };
  route: string;
};

/**
 * Danh mục chuẩn 25 Widget chính thức trên AUTOFIN Partner Catalog (mirror EMBED_PRODUCTS).
 * - 14 widget nhóm Menu (kind: 'menu')
 * - 11 widget nhóm Component lẻ (kind: 'component')
 */
export const OFFICIAL_25_WIDGETS: CatalogWidgetSpec[] = [
  // --- 14 MENU WIDGETS ---
  { index: 1, productId: 'menu-derivatives', kind: 'menu', height: 480, route: '/derivatives' },
  { index: 2, productId: 'menu-signals', kind: 'menu', height: 480, route: '/signals' },
  { index: 3, productId: 'menu-reports', kind: 'menu', height: 480, route: '/reports' },
  { index: 4, productId: 'menu-news', kind: 'menu', height: 480, route: '/news' },
  { index: 5, productId: 'menu-board', kind: 'menu', height: 760, route: '/board' },
  {
    index: 6,
    productId: 'stock-filter',
    kind: 'menu',
    height: 480,
    features: { internalOverlays: false },
    route: '/stock-filter',
  },
  { index: 7, productId: 'comp-stock-detail', kind: 'menu', height: 720, symbol: 'FPT', route: '/company' },
  { index: 8, productId: 'comp-financials', kind: 'menu', height: 450, symbol: 'FPT', route: '/company' },
  { index: 9, productId: 'comp-shareholders', kind: 'menu', height: 450, symbol: 'FPT', route: '/company' },
  { index: 10, productId: 'comp-profile', kind: 'menu', height: 450, symbol: 'FPT', route: '/company' },
  { index: 11, productId: 'comp-news', kind: 'menu', height: 450, symbol: 'FPT', route: '/company' },
  { index: 12, productId: 'overlay-index-detail', kind: 'menu', height: 900, symbol: 'VNINDEX', route: '/market' },
  { index: 13, productId: 'overlay-industry-detail', kind: 'menu', height: 900, symbol: 'INDUST_6', route: '/market' },
  { index: 14, productId: 'chatpanel', kind: 'menu', height: 600, route: '/chatpanel' },

  // --- 11 COMPONENT WIDGETS ---
  { index: 15, productId: 'comp-trading-view', kind: 'component', height: 600, symbol: 'FPT', route: '/company' },
  { index: 16, productId: 'comp-report-smart-money', kind: 'component', height: 500, route: '/reports' },
  { index: 17, productId: 'comp-report-top-stocks', kind: 'component', height: 500, route: '/reports' },
  { index: 18, productId: 'comp-report-active-buysell', kind: 'component', height: 500, route: '/reports' },
  { index: 19, productId: 'comp-report-volume', kind: 'component', height: 500, route: '/reports' },
  { index: 20, productId: 'comp-report-sector-group', kind: 'component', height: 500, route: '/reports' },
  { index: 21, productId: 'comp-report-rrg-industry', kind: 'component', height: 500, route: '/reports' },
  { index: 22, productId: 'comp-report-correlates-indust', kind: 'component', height: 500, route: '/reports' },
  { index: 23, productId: 'comp-report-top-sym-indust', kind: 'component', height: 500, route: '/reports' },
  { index: 24, productId: 'comp-report-impact', kind: 'component', height: 500, route: '/reports' },
  { index: 25, productId: 'comp-report-stock-trend', kind: 'component', height: 500, route: '/reports' },
];

export function widgetInfo(productId: string): WidgetInfo {
  return WIDGETS[productId] ?? { name: productId, description: '' };
}
