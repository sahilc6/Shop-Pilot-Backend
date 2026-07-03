// service/BillService.js
const Bill = require("../models/Bill");

const TOTAL_COUNTERS = 4;
let lastCounter = 0;

/* ------------------ HELPERS ------------------ */
function generateBillId() {
  return "BILL_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
}

function assignCounter() {
  lastCounter = (lastCounter % TOTAL_COUNTERS) + 1;
  return lastCounter;
}

/* ------------------ CREATE BILL ------------------ */
// service/BillService.js
async function createBill(data) {
  const { 
    items, 
    totalWeight, 
    userId,
    subtotal,           // ✅ Add these
    autoDiscount,
    couponDiscount,
    couponId,
    totalAmount 
  } = data;

  if (!userId) {
    throw new Error("User not authenticated");
  }

  if (!items || !items.length) {
    throw new Error("No items provided for the bill");
  }

  if (totalWeight == null || totalWeight <= 0) {
    throw new Error("Invalid total weight");
  }

  if (subtotal == null || subtotal <= 0) {
    throw new Error("Invalid subtotal");
  }

  if (totalAmount == null || totalAmount <= 0) {
    throw new Error("Invalid total amount for bill");
  }

  const bill = new Bill({
    billId: generateBillId(),
    items,
    totalWeight,
    subtotal,              // ✅ Store all discount info
    autoDiscount: autoDiscount || 0,
    couponDiscount: couponDiscount || 0,
    couponId: couponId || null,
    totalAmount,
    counterNo: assignCounter(),
    status: "PAID",
    userId,
  });

  await bill.save();
  return bill;
}

/* ------------------ COUNTER VIEW ------------------ */
async function getBillsForCounter(counterNo) {
  if (!counterNo || counterNo < 1) {
    throw new Error("Invalid counter number");
  }

  return Bill.find({
    counterNo,
    status: "PAID",
  }).sort({ createdAt: 1 });
}

/* ------------------ COMPLETE BILL ------------------ */
async function completeBill(billId) {
  if (!billId) {
    throw new Error("Bill ID is required");
  }

  const updatedBill = await Bill.findOneAndUpdate(
    { billId },
    { status: "COMPLETED" },
    { new: true }
  );

  if (!updatedBill) {
    throw new Error("Bill not found");
  }

  return updatedBill;
}

module.exports = {
  createBill,
  getBillsForCounter,
  completeBill,
};
