import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import {Sidebar, Topbar} from './components/layout';
import { DashboardPage, InventoryPage, BillingsPage, ReportsPage, OrdersPage, HRPage } from './pages';

function App() {
  return (
    <Router>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Topbar />
          <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/inventory" element={<InventoryPage />} />
              <Route path="/billing" element={<BillingsPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/hr" element={<HRPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
