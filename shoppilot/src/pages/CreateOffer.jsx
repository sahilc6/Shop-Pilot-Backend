import React, { useState } from "react";

export default function CreateOfferPage() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    brand: "",
    originalPrice: "",
    discountPercentage: "",
    isOnOffer: true,
    offerStartDate: "",
    offerEndDate: "",
    imageUrl: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const apiBase = process.env.REACT_APP_API_URL || "http://localhost:5008";

  const update = (key) => (e) =>
    setForm((s) => ({ ...s, [key]: e.target?.value ?? e }));

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);

    if (!form.name.trim() || form.originalPrice === "") {
      setMsg({ type: "error", text: "Name and original price are required." });
      return;
    }

    setLoading(true);
    try {
      const body = {
        name: form.name.trim(),
        category: form.category.trim() || undefined,
        brand: form.brand.trim() || undefined,
        originalPrice: Number(form.originalPrice),
        discountPercentage: form.discountPercentage === "" ? 0 : Number(form.discountPercentage),
        isOnOffer: !!form.isOnOffer,
        offerStartDate: form.offerStartDate || undefined,
        offerEndDate: form.offerEndDate || undefined,
        imageUrl: form.imageUrl || undefined,
      };

      const res = await fetch(`${apiBase}/offers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create offer");

      setMsg({ type: "success", text: "Offer created successfully." });
      setForm({
        name: "",
        category: "",
        brand: "",
        originalPrice: "",
        discountPercentage: "",
        isOnOffer: true,
        offerStartDate: "",
        offerEndDate: "",
        imageUrl: "",
      });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Offer</h2>

        {msg && (
          <div
            style={{
              ...styles.alert,
              backgroundColor: msg.type === "error" ? "#FEE2E2" : "#ECFDF5",
              color: msg.type === "error" ? "#991B1B" : "#065F46",
            }}
          >
            {msg.text}
          </div>
        )}

        <form onSubmit={submit} style={styles.form}>
          <div style={styles.row}>
            <label style={styles.label}>Name*</label>
            <input style={styles.input} value={form.name} onChange={update("name")} />
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Category</label>
            <input style={styles.input} value={form.category} onChange={update("category")} />
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Brand</label>
            <input style={styles.input} value={form.brand} onChange={update("brand")} />
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Original Price*</label>
            <input
              style={styles.input}
              value={form.originalPrice}
              onChange={update("originalPrice")}
              type="number"
              step="0.01"
              min="0"
            />
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Discount %</label>
            <input
              style={styles.input}
              value={form.discountPercentage}
              onChange={update("discountPercentage")}
              type="number"
              step="0.1"
              min="0"
              max="100"
            />
          </div>

          <div style={styles.row}>
            <label style={styles.label}>On Offer</label>
            <select
              value={form.isOnOffer ? "true" : "false"}
              onChange={(e) => setForm((s) => ({ ...s, isOnOffer: e.target.value === "true" }))}
              style={styles.select}
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Start Date</label>
            <input style={styles.input} value={form.offerStartDate} onChange={update("offerStartDate")} type="date" />
          </div>

          <div style={styles.row}>
            <label style={styles.label}>End Date</label>
            <input style={styles.input} value={form.offerEndDate} onChange={update("offerEndDate")} type="date" />
          </div>

          <div style={styles.row}>
            <label style={styles.label}>Image URL</label>
            <input style={styles.input} value={form.imageUrl} onChange={update("imageUrl")} />
          </div>

          <div style={styles.actions}>
            <button type="submit" style={styles.primary} disabled={loading}>
              {loading ? "Saving..." : "Create Offer"}
            </button>
            <button
              type="button"
              style={styles.secondary}
              onClick={() =>
                setForm({
                  name: "",
                  category: "",
                  brand: "",
                  originalPrice: "",
                  discountPercentage: "",
                  isOnOffer: true,
                  offerStartDate: "",
                  offerEndDate: "",
                  imageUrl: "",
                })
              }
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#F3F4F6",
    padding: 32,
    fontFamily: "Inter, system-ui, sans-serif",
  },
  card: {
    maxWidth: 800,
    margin: "0 auto",
    background: "#fff",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 8px 28px rgba(15,23,42,0.06)",
  },
  title: { margin: 0, marginBottom: 16, fontSize: 20, color: "#0f172a" },
  form: { display: "grid", gap: 12 },
  row: { display: "flex", flexDirection: "column" },
  label: { marginBottom: 6, fontSize: 13, color: "#374151", fontWeight: 600 },
  input: {
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #E5E7EB",
    background: "#FAFAFB",
    fontSize: 14,
  },
  select: {
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #E5E7EB",
    background: "#fff",
    fontSize: 14,
  },
  actions: { display: "flex", gap: 10, marginTop: 8 },
  primary: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
  },
  secondary: {
    background: "#F3F4F6",
    color: "#111827",
    border: "none",
    padding: "10px 14px",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 600,
  },
  alert: { padding: 10, borderRadius: 8, marginBottom: 12 },
};