// controllers/billController.js
const billService = require("../service/BillService");

/* ------------------ CREATE BILL ------------------ */
async function createBill(req, res) {
  try {
    // ✅ userId comes from requireLogin middleware
    const userId = req.user.id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "User not authenticated" });
    }

    const bill = await billService.createBill({
      ...req.body,
      userId, // 🔥 safe now
    });

    res.status(201).json({
      success: true,
      message: "Bill created successfully",
      bill: {
        billId: bill.billId,
        counterNo: bill.counterNo,
        status: bill.status,
        totalAmount: bill.totalAmount,
      },
    });
  } catch (err) {
    console.error("CREATE BILL ERROR:", err);
    res.status(400).json({ success: false, message: err.message });
  }
}

/* ------------------ COUNTER SCREEN ------------------ */
async function getBillsForCounter(req, res) {
  try {
    const counterNo = Number(req.params.counterNo);
    if (!counterNo || counterNo < 1) {
      return res.status(400).json({ success: false, message: "Invalid counter number" });
    }

    const bills = await billService.getBillsForCounter(counterNo);

    res.json({ success: true, bills });
  } catch (err) {
    console.error("GET BILLS ERROR:", err);
    res.status(400).json({ success: false, message: err.message });
  }
}

/* ------------------ COMPLETE BILL ------------------ */
async function completeBill(req, res) {
  try {
    const { billId } = req.params;

    if (!billId) {
      return res.status(400).json({ success: false, message: "Bill ID is required" });
    }

    const updatedBill = await billService.completeBill(billId);

    if (!updatedBill) {
      return res.status(404).json({ success: false, message: "Bill not found" });
    }

    res.json({
      success: true,
      message: "Bill completed",
      bill: updatedBill,
    });
  } catch (err) {
    console.error("COMPLETE BILL ERROR:", err);
    res.status(400).json({ success: false, message: err.message });
  }
}

module.exports = {
  createBill,
  getBillsForCounter,
  completeBill,
};
