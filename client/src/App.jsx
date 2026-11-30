
import { Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";

import Home from "./pages/Home";
import PortalLogin from "./pages/PortalLogin";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import ClaimCode from "./pages/ClaimCode";
import Transactions from "./pages/Transactions";
import Rewards from "./pages/Rewards";
import Redemptions from "./pages/Redemptions";
import Notifications from "./pages/Notifications";
import Leaderboard from "./pages/Leaderboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCustomers from "./pages/AdminCustomers";
import AdminProductCodes from "./pages/AdminProductCodes";
import AdminRewards from "./pages/AdminRewards";
import AdminRedemptions from "./pages/AdminRedemptions";
import StaffDashboard from "./pages/StaffDashboard";

function ProtectedRoute({ role, children }) {
  const token = localStorage.getItem(`${role}Token`);

  if (!token) {
    return <Navigate to={`/login/${role}`} replace />;
  }

  return children;
}

function App() {
  return (
    <ThemeProvider>
      <ThemeToggle />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login/:role" element={<PortalLogin />} />
        <Route path="/register" element={<Register />} />

        <Route path="/customer/dashboard" element={<ProtectedRoute role="customer"><CustomerDashboard /></ProtectedRoute>} />
<Route path="/customer/claim-code" element={<ProtectedRoute role="customer"><ClaimCode /></ProtectedRoute>} />
<Route path="/customer/transactions" element={<ProtectedRoute role="customer"><Transactions /></ProtectedRoute>} />
<Route path="/customer/rewards" element={<ProtectedRoute role="customer"><Rewards /></ProtectedRoute>} />
<Route path="/customer/redemptions" element={<ProtectedRoute role="customer"><Redemptions /></ProtectedRoute>} />
<Route path="/customer/notifications" element={<ProtectedRoute role="customer"><Notifications /></ProtectedRoute>} />
<Route path="/customer/leaderboard" element={<ProtectedRoute role="customer"><Leaderboard /></ProtectedRoute>} />

        <Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute role="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/customers"
  element={
    <ProtectedRoute role="admin">
      <AdminCustomers />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/product-codes"
  element={
    <ProtectedRoute role="admin">
      <AdminProductCodes />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/rewards"
  element={
    <ProtectedRoute role="admin">
      <AdminRewards />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/redemptions"
  element={
    <ProtectedRoute role="admin">
      <AdminRedemptions />
    </ProtectedRoute>
  }
/>

<Route
  path="/staff/dashboard"
  element={
    <ProtectedRoute role="staff">
      <StaffDashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
    </ThemeProvider>
  );
}

export default App;
