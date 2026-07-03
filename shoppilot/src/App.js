import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { InventoryProvider } from './contexts/InventoryContext';
import AdminDashboard from './components/AdminDashboard';
import VerifyCheckout from './pages/VerifyCheckout';   // ✅ add this
import CreateOffer from './pages/CreateOffer';
import './App.css';

function App() {
  return (
    <InventoryProvider>
      <Router>
        <nav className="navbar">
          <div className="nav-content">
            <Link to="/" className="logo">🛒 Shop-Pilot</Link>
            <Link to="/admin" className="admin-btn">Admin Dashboard</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/verify-checkout" element={<VerifyCheckout />} />
          <Route path="/create-offer" element={<CreateOffer />} />
        </Routes>
      </Router>
    </InventoryProvider>
  );
}

const Home = () => (
  <div className="home">
    <h1>Welcome to Shop-Pilot Smart Shopping</h1>
    <p>Use the Admin Dashboard to view inventory &amp; sales analytics.</p>
  </div>
);

export default App;
