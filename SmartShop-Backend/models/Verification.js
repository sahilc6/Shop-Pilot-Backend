const mongoose = require("mongoose");

const VerificationSchema = new mongoose.Schema({
  billNumber: {
    type: String,
    required: true,
  },

  counterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Counter",
  },

  verifiedBy: {
    type: String, // employeeId (future)
  },

  status: {
    type: String,
    enum: ["PENDING", "MATCHED", "MISMATCHED"],
    default: "PENDING",
  },

  remarks: String,

  verifiedAt: Date,
});

module.exports = mongoose.model("Verification", VerificationSchema);
