import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardPage from "./pages/DashboardPage";
import EmployeesPage from "./pages/EmployeesPage";
import OnboardingPage from "./pages/OnboardingPage";
import LeaveManagementPage from "./pages/LeaveManagementPage";

const titles = {
  "/": "Dashboard",
  "/employees": "Employees",
  "/onboarding": "Onboarding",
  "/leave": "Leave Management",
};

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const title = titles[location.pathname] || "Dashboard";

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title={title} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 lg:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/employees" element={<EmployeesPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/leave" element={<LeaveManagementPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
