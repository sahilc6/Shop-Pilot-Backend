import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { InventoryProvider } from './contexts/InventoryContext';
import AdminDashboard from './components/AdminDashboard';
import VerifyCheckout from './pages/VerifyCheckout';
import './App.css';

export default function App() {
  return (
    <InventoryProvider>
      <BrowserRouter>
        <nav className="navbar">
          <div className="nav-content">
            <Link to="/" className="logo">🛒 Shop‑Pilot</Link>
            <Link to="/admin" className="admin-btn">Admin Dashboard</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/verify-checkout" element={<VerifyCheckout />} />
          <Route path="/" element={<div className="home">Home</div>} />
        </Routes>
      </BrowserRouter>
    </InventoryProvider>
  );
}
