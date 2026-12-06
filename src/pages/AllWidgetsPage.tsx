import { useState } from 'react';
import { Link } from 'react-router-dom';
import ActionLog from '../components/ActionLog';
import WidgetHost from '../components/WidgetHost';
import { PARTNER_CODE } from '../lib/embed';
import { OFFICIAL_25_WIDGETS, widgetInfo } from '../lib/widgets';
import PageScaffold from './PageScaffold';

type GroupFilter = 'menu-core' | 'company' | 'report-comps' | 'all-embed';

const GROUPS: Array<{ id: GroupFilter; label: string; description: string }> = [
  {
    id: 'menu-core',
    label: '1. Menu & Thị trường (8 widget)',
    description:
      'menu-derivatives, menu-signals, menu-reports, menu-news, menu-board, stock-filter, overlay-index-detail, overlay-industry-detail',
  },
  {
    id: 'company',
    label: '2. Doanh nghiệp & TradingView (6 widget)',
    description:
      'comp-stock-detail, comp-trading-view, comp-financials, comp-shareholders, comp-profile, comp-news (symbol = FPT)',
  },
  {
    id: 'report-comps',
    label: '3. Biểu đồ Báo cáo lẻ (10 widget)',
    description:
      '10 biểu đồ báo cáo thành phần độc lập: comp-report-smart-money → comp-report-stock-trend',
  },
  {
    id: 'all-embed',
    label: 'Tất cả 24 Embed Widget + 1 ChatPanel (25)',
    description:
      'Hiển thị toàn bộ 24 widget dùng AutofinEmbed.mount() trên một trang (widget thứ 14 là FAC ChatPanel dùng SDK riêng tại /chatpanel).',
  },
];

export default function AllWidgetsPage() {
  const [activeGroup, setActiveGroup] = useState<GroupFilter>('menu-core');
  const [selectedId, setSelectedId] = useState<string>('');

  const filteredWidgets = OFFICIAL_25_WIDGETS.filter((item) => {
    if (item.productId === 'chatpanel') return false; // ChatPanel dùng FacAgentChat SDK riêng tại /chatpanel
    if (selectedId) return item.productId === selectedId;
    if (activeGroup === 'menu-core') {
      return [
        'menu-derivatives',
        'menu-signals',
        'menu-reports',
        'menu-news',
        'menu-board',
        'stock-filter',
        'overlay-index-detail',
        'overlay-industry-detail',
      ].includes(item.productId);
    }
    if (activeGroup === 'company') {
      return [
        'comp-stock-detail',
        'comp-trading-view',
        'comp-financials',
        'comp-shareholders',
        'comp-profile',
        'comp-news',
      ].includes(item.productId);
    }
    if (activeGroup === 'report-comps') {
      return item.productId.startsWith('comp-report-');
    }
    return true;
  });

  const activeGroupMeta = GROUPS.find((g) => g.id === activeGroup);

  return (
    <PageScaffold
      title="Trọn bộ 25 Widget Chính Thức (SIT Catalog)"
      intro={
        <>
          Danh mục đầy đủ <strong>25 sản phẩm nhúng chính thức</strong> trên AUTOFIN Partner
          Catalog (gồm <strong>14 Menu Widgets</strong> và <strong>11 Component Widgets</strong>)
          đang kết nối trực tiếp vào môi trường <strong>SIT</strong> với mã đối tác{' '}
          <code>{PARTNER_CODE}</code>.
        </>
      }
    >
      <div className="widget-card">
        <div className="widget-card-title">
          Bảng tổng hợp 25 Widget (click vào từng dòng để nhúng riêng hoặc mở trang chuyên biệt)
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 13,
              marginTop: 8,
            }}
          >
            <thead>
              <tr style={{ borderBottom: '1px solid #263147', textAlign: 'left' }}>
                <th style={{ padding: '8px 10px' }}>#</th>
                <th style={{ padding: '8px 10px' }}>Mã Widget (productId)</th>
                <th style={{ padding: '8px 10px' }}>Phân loại</th>
                <th style={{ padding: '8px 10px' }}>Tên hiển thị</th>
                <th style={{ padding: '8px 10px' }}>Tham số</th>
                <th style={{ padding: '8px 10px' }}>Trang</th>
              </tr>
            </thead>
            <tbody>
              {OFFICIAL_25_WIDGETS.map((w) => {
                const info = widgetInfo(w.productId);
                const isSelected = selectedId === w.productId;
                return (
                  <tr
                    key={w.productId}
                    onClick={() => {
                      if (w.productId === 'chatpanel') return;
                      setSelectedId(isSelected ? '' : w.productId);
                    }}
                    style={{
                      borderBottom: '1px solid #1b2436',
                      cursor: w.productId === 'chatpanel' ? 'default' : 'pointer',
                      background: isSelected ? 'rgba(56, 189, 248, 0.14)' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '7px 10px', opacity: 0.7 }}>{w.index}</td>
                    <td style={{ padding: '7px 10px' }}>
                      <code>{w.productId}</code>
                    </td>
                    <td style={{ padding: '7px 10px' }}>
                      <span className="tag">
                        {w.kind === 'menu' ? 'Menu (14)' : 'Component (11)'}
                      </span>
                    </td>
                    <td style={{ padding: '7px 10px', fontWeight: 500 }}>{info.name}</td>
                    <td style={{ padding: '7px 10px' }}>
                      {w.symbol ? <code>symbol=&quot;{w.symbol}&quot;</code> : <span className="muted">—</span>}{' '}
                      <span className="muted">({w.height}px)</span>
                    </td>
                    <td
                      style={{ padding: '7px 10px' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Link to={w.route} style={{ color: '#38bdf8' }}>
                        {w.route}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="widget-card">
        <div className="widget-card-title">Bộ lọc hiển thị trực tiếp (Live Mount)</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              className="btn-code"
              onClick={() => {
                setSelectedId('');
                setActiveGroup(g.id);
              }}
              style={{
                background:
                  !selectedId && activeGroup === g.id ? '#0284c7' : undefined,
                color: !selectedId && activeGroup === g.id ? '#fff' : undefined,
                borderColor:
                  !selectedId && activeGroup === g.id ? '#38bdf8' : undefined,
              }}
            >
              {g.label}
            </button>
          ))}
          <Link to="/chatpanel" className="btn-code" style={{ textDecoration: 'none' }}>
            4. Mở FAC ChatPanel (#14) →
          </Link>
          {selectedId ? (
            <button
              type="button"
              className="btn-code"
              onClick={() => setSelectedId('')}
            >
              Bỏ lọc ({selectedId}) ✕
            </button>
          ) : null}
        </div>
        <p className="muted" style={{ marginTop: 10, marginBottom: 0 }}>
          {selectedId
            ? `Đang lọc riêng 1 widget: ${selectedId}`
            : activeGroupMeta?.description}
        </p>
      </div>

      {filteredWidgets.map((w) => (
        <WidgetHost
          key={w.productId}
          productId={w.productId}
          partnerCode={PARTNER_CODE}
          symbol={w.symbol}
          height={w.height}
          features={w.features}
          name={`#${w.index} · ${widgetInfo(w.productId).name}`}
        />
      ))}

      <ActionLog />
    </PageScaffold>
  );
}
