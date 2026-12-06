import { Link } from 'react-router-dom';
import PageScaffold from './PageScaffold';

const ARCH = `┌──────────────────────────────┐
│  Browser (site đối tác)      │
│  — chỉ thấy domain proxy     │
└──────────┬───────────────────┘
           │  /embedded/autofin-embed.js
           │  /api/gw/v1/*
           ▼
┌──────────────────────────────┐
│  Proxy server (BFF)          │   ← project này: server/server.mjs
│  — serve SDK (cache)         │
│  — tự gắn Bearer machine     │
│    token (ORG_CLIENT_ID/     │
│    SECRET không xuống        │
│    browser)                  │
└──────┬───────────────┬───────┘
       │ /embed/*      │ /api/* (Bearer)
       ▼               ▼
┌────────────┐  ┌──────────────┐
│ WebApp     │  │ finserver    │
│ (SDK file) │  │ (API nguồn)  │
└────────────┘  └──────────────┘`;

const WIDGETS: Array<{ to: string; label: string; desc: string }> = [
  {
    to: '/all-widgets',
    label: '★ Trọn bộ 25 Widget Chính Thức (14 Menu + 11 Component)',
    desc: 'Bảng tra cứu & nhúng thử toàn bộ 25 sản phẩm trong AUTOFIN Partner Catalog trên môi trường SIT',
  },
  { to: '/derivatives', label: 'menu-derivatives', desc: 'Bảng giá hợp đồng tương lai/phái sinh' },
  { to: '/signals', label: 'comp-signals · menu-signals', desc: 'Khối và menu tín hiệu giao dịch' },
  { to: '/board', label: 'menu-board', desc: 'Bảng điện thị trường' },
  { to: '/news', label: 'menu-news', desc: 'Tin tức thị trường (autoMount)' },
  {
    to: '/reports',
    label: 'menu-reports · comp-reports · 10 comp-report-*',
    desc: 'Menu báo cáo đầy đủ + 10 biểu đồ báo cáo thành phần độc lập (Dòng tiền, RRG, Tương quan ngành, Tác động INDEX…)',
  },
  {
    to: '/company',
    label: 'comp-stock-detail · comp-trading-view · comp-financials · comp-shareholders · comp-profile · comp-news',
    desc: 'Nhóm widget chi tiết doanh nghiệp & Biểu đồ kỹ thuật TradingView — truyền symbol (FPT/VCB…), đổi lúc chạy bằng setProps',
  },
  {
    to: '/market',
    label: 'overlay-index-detail · overlay-industry-detail',
    desc: 'Chỉ số thị trường & ngành — nhúng inline, symbol = id chỉ số/ngành (VNINDEX/INDUST_6)',
  },
  { to: '/stock-filter', label: 'stock-filter', desc: 'Bộ lọc cổ phiếu (tắt overlay nội bộ)' },
  { to: '/callbacks', label: 'onPartnerAction', desc: 'Bắt sự kiện → mở form đặt lệnh mẫu' },
  { to: '/chatpanel', label: 'FAC ChatPanel', desc: 'Chat AI — SDK riêng FacAgentChat, API /api/v1/* qua proxy' },
];

export default function HomePage() {
  return (
    <PageScaffold
      title="Tổng quan"
      intro={
        <>
          Project ví dụ tích hợp <strong>AUTOFIN Widget (25 sản phẩm)</strong> vào site đối tác:
          một <strong>proxy server</strong> là điểm tiếp xúc duy nhất (giấu toàn bộ API nguồn),
          và nhiều trang ví dụ — mỗi trang mount widget qua domain proxy.
          Xem <code>docs/</code> để biết chi tiết.
        </>
      }
    >
      <div className="widget-card">
        <div className="widget-card-title">Kiến trúc</div>
        <pre className="code-block">{ARCH}</pre>
      </div>

      <div className="widget-card">
        <div className="widget-card-title">Các widget ví dụ (25 sản phẩm SIT)</div>
        <div className="widget-grid">
          {WIDGETS.map((w) => (
            <Link key={w.to} to={w.to} className="widget-link">
              <code>{w.label}</code>
              <span>{w.desc}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="widget-card">
        <div className="widget-card-title">Quick start</div>
        <pre className="code-block">{`# 1) Cấu hình credential tổ chức
cp .env.example .env     # điền ORG_CLIENT_ID / ORG_CLIENT_SECRET

# 2) Chạy proxy + example app (dev)
npm install
npm run dev              # proxy :5501 + web :5174

# 3) Mở http://localhost:5174 — DevTools Network chỉ thấy origin này`}</pre>
        <p className="muted">
          Lưu ý: SDK hiện tại render trực tiếp từ SIT (https://sit.autofin.vn:4443). Luồng
          nạp SDK → mount → callback → gọi API qua proxy chạy đầy đủ ở mọi trang.
        </p>
      </div>
    </PageScaffold>
  );
}
