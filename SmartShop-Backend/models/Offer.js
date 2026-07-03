const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema({
    name: String,
    category: String,
    brand: String,
    originalPrice: Number,
    discountPercentage: Number,
    finalPrice: Number,
    isOnOffer: Boolean,
    offerStartDate: Date,
    offerEndDate: Date,
    imageUrl: String
});

module.exports = mongoose.model("Offer", offerSchema);
