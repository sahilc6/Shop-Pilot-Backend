// models/Coupon.js
const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
  couponId: {
  type: String,
  required: true,
  unique: true,
  },
  code: {
    type: String,
    required: true,
  },

  amount: {
    type: Number,
    required: true,
  },

  // Coupon owner (assigned when generated)
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,   // ✅ make required
  },

  used: {
    type: Boolean,
    default: false,
  },

  billId: {
    type: String,
    default: null,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Coupon", couponSchema);
