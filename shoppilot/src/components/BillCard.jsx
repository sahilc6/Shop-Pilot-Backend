import React from "react";

const BillCard = ({ bill, onComplete }) => {
    return (
        <div style={styles.card}>
            <h3>Bill ID: {bill.billId}</h3>

            <p><strong>Counter:</strong> {bill.counterNo}</p>
            <p><strong>Total Weight:</strong> {bill.totalWeight} kg</p>
            
            <div style={styles.priceBreakdown}>
                <p><strong>Subtotal:</strong> ₹{bill.subtotal}</p>
                {bill.autoDiscount > 0 && (
                    <p style={styles.discount}>
                        <strong>Auto Discount:</strong> -₹{bill.autoDiscount}
                    </p>
                )}
                {bill.couponDiscount > 0 && (
                    <p style={styles.discount}>
                        <strong>Coupon Discount:</strong> -₹{bill.couponDiscount}
                    </p>
                )}
                <p style={styles.total}>
                    <strong>Total Amount:</strong> ₹{bill.totalAmount}
                </p>
            </div>

            <h4>Items</h4>
            <ul style={styles.itemList}>
                {bill.items.map((item, index) => (
                    <li key={index} style={styles.item}>
                        <span>{item.name}</span>
                        <span>x{item.quantity} @ ₹{item.price}</span>
                    </li>
                ))}
            </ul>

            <button
                style={styles.button}
                onClick={() => onComplete(bill.billId)}
            >
                Verify & Complete
            </button>
        </div>
    );
};

const styles = {
    card: {
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        padding: "16px",
        marginBottom: "16px",
        backgroundColor: "#f9fafb",
    },
    priceBreakdown: {
        backgroundColor: "#fff",
        padding: "10px",
        borderRadius: "6px",
        marginBottom: "12px",
    },
    discount: {
        color: "#dc2626",
    },
    total: {
        color: "#16a34a",
        fontWeight: "bold",
        fontSize: "16px",
        borderTop: "1px solid #e5e7eb",
        paddingTop: "8px",
        marginTop: "8px",
    },
    itemList: {
        listStyle: "none",
        padding: 0,
        marginBottom: "12px",
    },
    item: {
        display: "flex",
        justifyContent: "space-between",
        padding: "6px 0",
        borderBottom: "1px solid #f3f4f6",
    },
    button: {
        marginTop: "10px",
        padding: "10px 16px",
        backgroundColor: "#16a34a",
        color: "white",
        border: "none",
        cursor: "pointer",
        borderRadius: "6px",
        fontWeight: "bold",
    }
};

export default BillCard;
