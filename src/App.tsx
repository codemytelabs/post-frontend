import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import {Sidebar, Topbar} from './components/layout';
import { DashboardPage, InventoryPage, BillingsPage, ReportsPage, OrdersPage, HRPage } from './pages';
import { NewFeature } from './components/ui';

function App() {
  return (
    <Router>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Topbar />
          <main className="flex-1 p-6 bg-gray-100 overflow-y-auto">
            <Routes>
              {/* Dashboard */}
              <Route path="/" element={<DashboardPage />} />
              
              {/* Inventory Routes */}
              <Route path="/inventory/products" element={<NewFeature />} />
              <Route path="/inventory/stocks" element={<NewFeature />} />
              <Route path="/inventory/purchase-orders" element={<NewFeature />} />
              <Route path="/inventory/suppliers" element={<NewFeature />} />
              <Route path="/inventory" element={<InventoryPage />} />
              
              {/* Sales / CRM Routes */}
              <Route path="/sales/customers" element={<NewFeature />} />
              <Route path="/sales/orders" element={<OrdersPage />} />
              <Route path="/sales/invoices" element={<NewFeature />} />
              <Route path="/sales/delivery" element={<NewFeature />} />
              <Route path="/sales" element={<NewFeature />} />
              
              {/* Billing & Finance Routes */}
              <Route path="/billing/invoices" element={<NewFeature />} />
              <Route path="/billing/payments" element={<NewFeature />} />
              <Route path="/billing/expenses" element={<NewFeature />} />
              <Route path="/billing" element={<BillingsPage />} />
              
              {/* HR Routes */}
              <Route path="/hr/employees" element={<NewFeature />} />
              <Route path="/hr/departments" element={<NewFeature />} />
              <Route path="/hr/payroll" element={<NewFeature />} />
              <Route path="/hr/attendance" element={<NewFeature />} />
              <Route path="/hr" element={<HRPage />} />
              
              {/* Reports Routes */}
              <Route path="/reports/sales" element={<NewFeature />} />
              <Route path="/reports/inventory" element={<NewFeature />} />
              <Route path="/reports/hr" element={<NewFeature />} />
              <Route path="/reports/finance" element={<NewFeature />} />
              <Route path="/reports" element={<ReportsPage />} />
              
              {/* Legacy routes for backward compatibility */}
              <Route path="/orders" element={<OrdersPage />} />
              
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
