// models/Bill.js
const mongoose = require("mongoose");

const BillSchema = new mongoose.Schema({
    billId: {
        type: String,
        required: true
    },
    items: [
        {
            id: String,
            name: String,
            quantity: { type: Number, default: 1 },
            price: { type: Number, default: 0 }
        }
    ],
    totalWeight: {
        type: Number,
        default: 0
    },
    subtotal: {                    // ✅ Add subtotal
        type: Number,
        required: true
    },
    autoDiscount: {                // ✅ Add auto discount
        type: Number,
        default: 0
    },
    couponDiscount: {              // ✅ Add coupon discount
        type: Number,
        default: 0
    },
    couponId: {                    // ✅ Track which coupon was used
        type: String,
        default: null
    },
    totalAmount: {                 // ✅ Final amount after discounts
        type: Number,
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    counterNo: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["PAID", "COMPLETED"],
        default: "PAID"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Bill", BillSchema);