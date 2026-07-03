const mongoose = require("mongoose");

const ShopPresenceSchema = new mongoose.Schema({
  deviceId: { type: String, required: true }, // unique per device
  lastSeen: { type: Date, default: Date.now },
  location: {
    lat: Number,
    lng: Number
  },
});

module.exports = mongoose.model("ShopPresence", ShopPresenceSchema);
