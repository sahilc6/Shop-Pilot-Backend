const mongoose = require("mongoose");

const SplitRequestSchema = new mongoose.Schema({
  billId: { type: mongoose.Schema.Types.ObjectId, ref: "BillSplit", required: true },
  fromUser: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  toUser: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  toPhone: { type: String, required: true }, // 🔴 required
  items: [{ name: String, price: Number, quantity: { type: Number, default: 1 } }],
  totalAmount: { type: Number, required: true }, // 🔴 should be required
  status: { type: String, enum: ["PENDING", "ACCEPTED", "REJECTED"], default: "PENDING" },
}, { timestamps: true });

module.exports = mongoose.model("SplitRequest", SplitRequestSchema);
