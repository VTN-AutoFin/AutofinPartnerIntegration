import ActionLog from '../components/ActionLog';
import WidgetHost from '../components/WidgetHost';
import PageScaffold from './PageScaffold';
import { PARTNER_CODE } from '../lib/embed';

/**
 * Các widget chi tiết doanh nghiệp — tất cả nhận option `symbol` (mã CK,
 * ví dụ FPT/VCB). Đổi mã lúc chạy: handle.setProps({ symbol: 'VCB' }).
 */
export default function CompanyPage() {
  return (
    <PageScaffold
      title="Widget chi tiết doanh nghiệp & TradingView (comp-*)"
      intro={
        <>
          Nhóm widget gắn theo <strong>mã chứng khoán</strong> — truyền{' '}
          <code>symbol: 'FPT'</code> khi mount, đổi lúc chạy bằng{' '}
          <code>handle.setProps({'{ symbol: "VCB" }'})</code>. Bao gồm{' '}
          <code>comp-stock-detail</code>, <code>comp-trading-view</code>,{' '}
          <code>comp-financials</code>, <code>comp-shareholders</code>,{' '}
          <code>comp-profile</code>, <code>comp-news</code> và{' '}
          <code>overlay-stock-detail</code>.
        </>
      }
    >
      <WidgetHost
        productId="comp-stock-detail"
        partnerCode={PARTNER_CODE}
        symbol="FPT"
        height={720}
      />
      <WidgetHost
        productId="comp-trading-view"
        partnerCode={PARTNER_CODE}
        symbol="FPT"
        height={600}
      />
      <WidgetHost
        productId="comp-financials"
        partnerCode={PARTNER_CODE}
        symbol="FPT"
        height={450}
      />
      <WidgetHost
        productId="comp-shareholders"
        partnerCode={PARTNER_CODE}
        symbol="FPT"
        height={450}
      />
      <WidgetHost
        productId="comp-profile"
        partnerCode={PARTNER_CODE}
        symbol="FPT"
        height={450}
      />
      <WidgetHost
        productId="comp-news"
        partnerCode={PARTNER_CODE}
        symbol="FPT"
        height={450}
      />
      <WidgetHost
        productId="overlay-stock-detail"
        partnerCode={PARTNER_CODE}
        symbol="FPT"
        height={320}
      />
      <ActionLog />
    </PageScaffold>
  );
}
