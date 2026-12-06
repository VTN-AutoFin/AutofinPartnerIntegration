import ActionLog from '../components/ActionLog';
import WidgetHost from '../components/WidgetHost';
import PageScaffold from './PageScaffold';
import { PARTNER_CODE } from '../lib/embed';

const REPORT_COMPONENT_IDS = [
  'comp-report-smart-money',
  'comp-report-top-stocks',
  'comp-report-active-buysell',
  'comp-report-volume',
  'comp-report-sector-group',
  'comp-report-rrg-industry',
  'comp-report-correlates-indust',
  'comp-report-top-sym-indust',
  'comp-report-impact',
  'comp-report-stock-trend',
] as const;

/**
 * Widget Báo cáo — gồm menu đầy đủ (menu-reports), khối gọn (comp-reports)
 * và 10 biểu đồ báo cáo thành phần độc lập (comp-report-*).
 */
export default function ReportsPage() {
  return (
    <PageScaffold
      title="Widget Báo cáo (menu-reports · comp-reports · 10 comp-report-*)"
      intro={
        <>
          Bao gồm <strong>menu báo cáo đầy đủ</strong> (<code>menu-reports</code>),{' '}
          <strong>khối báo cáo gọn</strong> (<code>comp-reports</code>) và{' '}
          <strong>10 biểu đồ báo cáo thành phần độc lập</strong> (<code>comp-report-*</code>,
          chiều cao chuẩn <code>500px</code>).
        </>
      }
    >
      <WidgetHost productId="menu-reports" partnerCode={PARTNER_CODE} height={480} />
      <WidgetHost productId="comp-reports" partnerCode={PARTNER_CODE} height={320} />
      {REPORT_COMPONENT_IDS.map((productId) => (
        <WidgetHost
          key={productId}
          productId={productId}
          partnerCode={PARTNER_CODE}
          height={500}
        />
      ))}
      <ActionLog />
    </PageScaffold>
  );
}
