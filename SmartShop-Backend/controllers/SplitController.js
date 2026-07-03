// controllers/SplitController.js

const SplitRequest = require("../models/SplitRequest");
const User = require("../models/User");
const BillSplit = require("../models/BillSplit");

/* ------------------ SEND SPLIT REQUEST ------------------ */
/**
 * POST /api/split/send
 */
exports.sendSplitRequest = async (req, res) => {
  try {
    const { toPhone, items, totalAmount } = req.body;

    // ✅ Validate input
    if (!toPhone || !items || !items.length || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: "Recipient phone, items, and totalAmount are required",
      });
    }

    // 1️⃣ Find receiver by phone
    const receiver = await User.findOne({ phone: String(toPhone).trim() });
    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: "User with this phone number is not registered",
      });
    }

    // 2️⃣ Create BillSplit
    const bill = await BillSplit.create({
      createdBy: req.user.id, // ✅ user ID from requireLogin
      items,
      totalAmount,
    });

    // 3️⃣ Create SplitRequest
    const split = await SplitRequest.create({
      billId: bill._id,
      fromUser: req.user.id,
      toUser: receiver._id,
      toPhone: receiver.phone, // 🔥 explicitly required in schema
      items: items.map(i => ({
        name: i.name,
        price: i.price,
        quantity: i.quantity || 1,
      })),
      totalAmount,
    });

    res.status(201).json({
      success: true,
      message: "Split request sent successfully",
      split,
    });

  } catch (err) {
    console.error("SEND SPLIT ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ------------------ GET INCOMING SPLITS ------------------ */
/**
 * GET /api/split/incoming
 */
exports.getIncomingSplits = async (req, res) => {
  try {
    const splits = await SplitRequest.find({
      toUser: req.user.id,
      status: "PENDING",
    })
      .populate("fromUser", "name phone")
      .sort({ createdAt: -1 });

    res.json({ success: true, splits });
  } catch (err) {
    console.error("INCOMING SPLITS ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ------------------ RESPOND TO SPLIT ------------------ */
/**
 * POST /api/split/respond
 */
exports.respondToSplit = async (req, res) => {
  try {
    const { splitId, action } = req.body;

    if (!splitId || !["ACCEPTED", "REJECTED"].includes(action)) {
      return res.status(400).json({
        success: false,
        message: "Valid splitId and action (ACCEPTED/REJECTED) are required",
      });
    }

    const split = await SplitRequest.findOne({
      _id: splitId,
      toUser: req.user.id,
    });

    if (!split) {
      return res.status(404).json({ success: false, message: "Split not found" });
    }

    split.status = action;
    await split.save();

    res.json({
      success: true,
      message: `Split ${action.toLowerCase()}`,
      split,
    });
  } catch (err) {
    console.error("RESPOND SPLIT ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ------------------ GET SENT SPLITS ------------------ */
/**
 * GET /api/split/sent
 */
exports.getSentSplits = async (req, res) => {
  try {
    const splits = await SplitRequest.find({
      fromUser: req.user.id,
    })
      .populate("toUser", "name phone")
      .sort({ updatedAt: -1 });

    res.json({ success: true, splits });
  } catch (err) {
    console.error("SENT SPLITS ERROR:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
