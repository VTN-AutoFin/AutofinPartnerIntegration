import { NavLink, Outlet } from 'react-router-dom';
import { API_BASE, PARTNER_CODE } from '../lib/embed';

const NAV = [
  { to: '/', label: 'Tổng quan', end: true },
  { to: '/all-widgets', label: '★ Trọn bộ 25 Widget' },
  { to: '/derivatives', label: 'Phái sinh' },
  { to: '/signals', label: 'Tín hiệu' },
  { to: '/board', label: 'Bảng điện' },
  { to: '/news', label: 'Tin tức' },
  { to: '/reports', label: 'Báo cáo (12 widget)' },
  { to: '/company', label: 'Doanh nghiệp & TV (7)' },
  { to: '/market', label: 'Chỉ số & ngành' },
  { to: '/stock-filter', label: 'Bộ lọc cổ phiếu' },
  { to: '/callbacks', label: 'Callbacks (đặt lệnh)' },
  { to: '/chatpanel', label: 'FAC Chat (AI)' },
];

export default function Layout() {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-dot" />
          <div>
            <div className="brand-name">AUTOFIN Widget</div>
            <div className="brand-sub">Ví dụ tích hợp đối tác ({PARTNER_CODE})</div>
          </div>
        </div>
        <nav>
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="foot-row">
            <span>apiBase</span>
            <code>{API_BASE || '(cùng origin)'}</code>
          </div>
          <div className="foot-row">
            <span>SDK</span>
            <code>/embedded/autofin-embed.js</code>
          </div>
        </div>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
