import React, { useEffect, useState } from "react";
import BillCard from "../components/BillCard";

const API_BASE = "http://localhost:5008";

const VerifyCheckout = () => {
  const [counterNo, setCounterNo] = useState(null);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ------------------ FETCH BILLS ------------------ */
  const fetchBills = async () => {
    if (!counterNo) return;

    try {
      setLoading(true);

      const res = await fetch(
        `${API_BASE}/bills/counter/${counterNo}/bills`
      );

      if (!res.ok) throw new Error("Failed to fetch bills");

      const data = await res.json();

      // ✅ backend returns { success, bills }
      setBills(data.bills || []);
    } catch (err) {
      console.error("Failed to fetch bills", err);
    } finally {
      setLoading(false);
    }
  };

  /* ------------------ COMPLETE BILL ------------------ */
  const completeBill = async (billId) => {
    try {
      const res = await fetch(
        `${API_BASE}/bills/bill/${billId}/complete`,
        { method: "POST" }
      );

      if (!res.ok) throw new Error("Failed to complete bill");

      // Remove completed bill instantly
      setBills((prev) => prev.filter((b) => b.billId !== billId));
    } catch (err) {
      console.error(err);
    }
  };

  /* ------------------ AUTO FETCH ------------------ */
  useEffect(() => {
    fetchBills();

    if (!counterNo) return;

    const interval = setInterval(fetchBills, 5000); // auto refresh
    return () => clearInterval(interval);
  }, [counterNo]);

  return (
    <div style={styles.container}>
      <h2>🧾 Verify Checkout</h2>

      <div style={styles.topBar}>
        <div>
          <label style={{ fontWeight: "bold" }}>Counter No: </label>
          <select
            value={counterNo ?? ""}
            onChange={(e) =>
              setCounterNo(e.target.value ? Number(e.target.value) : null)
            }
            style={styles.select}
          >
            <option value="">Select Counter</option>
            <option value="1">Counter 1</option>
            <option value="2">Counter 2</option>
            <option value="3">Counter 3</option>
            <option value="4">Counter 4</option>
          </select>
        </div>

        <button
          style={styles.refreshBtn}
          onClick={fetchBills}
          disabled={!counterNo || loading}
        >
          🔄 Refresh
        </button>
      </div>

      {loading && <p>Loading bills...</p>}

      {!loading && counterNo && bills.length === 0 && (
        <p style={{ color: "#16a34a", fontWeight: "bold" }}>
          ✅ No pending bills
        </p>
      )}

      {bills.map((bill) => (
        <BillCard
          key={bill.billId}
          bill={bill}
          onComplete={completeBill}
        />
      ))}
    </div>
  );
};

/* ------------------ STYLES ------------------ */
const styles = {
  container: {
    padding: "20px",
    maxWidth: "900px",
    margin: "auto",
    fontFamily: "sans-serif",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  select: {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid #e5e7eb",
    marginLeft: "8px",
  },
  refreshBtn: {
    padding: "8px 14px",
    cursor: "pointer",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
  },
};

export default VerifyCheckout;
