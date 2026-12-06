import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AllWidgetsPage from './pages/AllWidgetsPage';
import DerivativesPage from './pages/DerivativesPage';
import SignalsPage from './pages/SignalsPage';
import BoardPage from './pages/BoardPage';
import NewsPage from './pages/NewsPage';
import ReportsPage from './pages/ReportsPage';
import CompanyPage from './pages/CompanyPage';
import MarketPage from './pages/MarketPage';
import StockFilterPage from './pages/StockFilterPage';
import CallbacksPage from './pages/CallbacksPage';
import ChatPanelPage from './pages/ChatPanelPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/all-widgets" element={<AllWidgetsPage />} />
          <Route path="/derivatives" element={<DerivativesPage />} />
          <Route path="/signals" element={<SignalsPage />} />
          <Route path="/board" element={<BoardPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/market" element={<MarketPage />} />
          <Route path="/stock-filter" element={<StockFilterPage />} />
          <Route path="/callbacks" element={<CallbacksPage />} />
          <Route path="/chatpanel" element={<ChatPanelPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
