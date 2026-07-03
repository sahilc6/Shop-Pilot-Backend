import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useInventory } from '../contexts/InventoryContext';
import styles from './AdminDashboard.module.css';

const AdminDashboard = () => {
  const { inventory } = useInventory();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalSales: 150000, // explicit hardcoded amount
    totalProducts: 35,  // explicit
    lowStock: 0,
    activeUsers: 12
  });

  useEffect(() => {
    const lowStockItems = inventory.filter((item) => item.quantity < 5);
    setStats((prev) => ({
      ...prev,
      lowStock: lowStockItems.length
    }));
  }, [inventory]);

  const salesData = [
    { day: 'Mon', sales: 20, orders: 5 },
    { day: 'Tue', sales: 45, orders: 12 },
    { day: 'Wed', sales: 28, orders: 8 },
    { day: 'Thu', sales: 80, orders: 22 },
    { day: 'Fri', sales: 99, orders: 28 },
    { day: 'Sat', sales: 43, orders: 15 }
  ];

  const categoryData = [
    { name: 'Dairy', value: 45, color: '#28a745' },
    { name: 'Fruits', value: 30, color: '#007bff' },
    { name: 'Vegetables', value: 25, color: '#17a2b8' }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.statsGrid}>
        <StatCard
          icon="📈"
          title="Total Sales"
          value={`₹${stats.totalSales.toLocaleString()}`}
          color="green"
        />
        <StatCard
          icon="📦"
          title="Products"
          value={stats.totalProducts}
          color="blue"
        />
        <StatCard
          icon="⚠️"
          title="Low Stock"
          value={stats.lowStock}
          color="red"
        />
        <StatCard
          icon="👥"
          title="Active Users"
          value={stats.activeUsers}
          color="yellow"
        />
      </div>

      {/* NEW: Verify Checkout section */}
      <div
        className={styles.verifySection}
        onClick={() => navigate('/verify-checkout')}
      >
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button
            type="button"
            className={styles.verifyButton}
            onClick={(e) => {
              e.stopPropagation();
              navigate('/verify-checkout');
            }}
          >
            🔍 Verify Checkout User
          </button>

          <button
            type="button"
            className={styles.verifyButton}
            onClick={(e) => {
              e.stopPropagation();
              navigate('/create-offer');
            }}
            title="Create a new offer"
          >
            ➕ Create Offer
          </button>
        </div>

        <p className={styles.verifyText}>
          Go to the verification screen to review and confirm customer checkouts.
        </p>
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Sales Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#6366f1"
                strokeWidth={3}
              />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#10b981"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Category Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.tableCard}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Recent Orders</h3>
            <button className={styles.viewAllBtn}>View All</button>
          </div>
          <RecentOrdersTable data={inventory.slice(0, 5)} />
        </div>
        <InventoryAlerts data={inventory} />
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, color }) => {
  const colorStyles = {
    green: styles.greenIcon,
    blue: styles.blueIcon,
    red: styles.redIcon,
    yellow: styles.yellowIcon
  };

  return (
    <div className={`${styles.statCard} ${styles[color + 'Border']}`}>
      <div className={`${styles.icon} ${colorStyles[color]}`}>{icon}</div>
      <p className={styles.statValue}>{value}</p>
      <p className={styles.statTitle}>{title}</p>
    </div>
  );
};

const RecentOrdersTable = ({ data }) => (
  <div className={styles.tableContainer}>
    <table className={styles.table}>
      <thead className={styles.tableHead}>
        <tr>
          <th className={styles.tableHeader}>Product</th>
          <th className={styles.tableHeader}>Qty</th>
          <th className={styles.tableHeader}>Total</th>
        </tr>
      </thead>
      <tbody className={styles.tableBody}>
        {data.map((item) => (
          <tr key={item.id} className={styles.tableRow}>
            <td className={styles.tableCell}>{item.name}</td>
            <td className={styles.tableCell}>x{item.quantity}</td>
            <td className={styles.tableCellPrice}>
              ₹{(item.price * item.quantity).toLocaleString()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const InventoryAlerts = ({ data }) => {
  const lowStock = data.filter((item) => item.quantity < 5);

  return (
    <div className={styles.alertsCard}>
      <h3 className={styles.alertsTitle}>Low Stock Alerts</h3>
      {lowStock.length > 0 ? (
        lowStock.map((item) => (
          <div key={item.id} className={styles.alertItem}>
            <div className={styles.alertDot}></div>
            <div>
              <p className={styles.alertName}>{item.name}</p>
              <p className={styles.alertText}>
                {item.quantity} left - Reorder Now
              </p>
            </div>
          </div>
        ))
      ) : (
        <div className={styles.noAlerts}>
          <div className={styles.successIcon}>✅</div>
          <p>All stock levels good</p>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
