const express = require("express");
const router = express.Router();
const Offer = require("../models/Offer");

/* GET active offers */
router.get("/", async (req, res) => {
  try {
    const today = new Date();

    const offers = await Offer.find({
      isOnOffer: true,
      offerStartDate: { $lte: today },
      offerEndDate: { $gte: today },
    }).sort({ discountPercentage: -1 });

    res.json({
      success: true,
      count: offers.length,
      data: offers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching offers",
    });
  }
});

/* CREATE an offer */
router.post("/", async (req, res) => {
  try {
    const {
      name,
      category,
      brand,
      originalPrice,
      discountPercentage = 0,
      isOnOffer = false,
      offerStartDate,
      offerEndDate,
      imageUrl,
    } = req.body;

    if (!name || originalPrice == null) {
      return res.status(400).json({ success: false, message: "Missing required fields: name, originalPrice" });
    }

    const op = Number(originalPrice);
    const dp = Number(discountPercentage) || 0;

    if (isNaN(op) || op < 0) {
      return res.status(400).json({ success: false, message: "originalPrice must be a valid non-negative number" });
    }
    if (isNaN(dp) || dp < 0) {
      return res.status(400).json({ success: false, message: "discountPercentage must be a valid non-negative number" });
    }

    const start = offerStartDate ? new Date(offerStartDate) : null;
    const end = offerEndDate ? new Date(offerEndDate) : null;
    if (start && end && start > end) {
      return res.status(400).json({ success: false, message: "offerStartDate must be before offerEndDate" });
    }

    const finalPrice = Math.round(op * (1 - dp / 100) * 100) / 100;

    const newOffer = new Offer({
      name,
      category,
      brand,
      originalPrice: op,
      discountPercentage: dp,
      finalPrice,
      isOnOffer,
      offerStartDate: start,
      offerEndDate: end,
      imageUrl,
    });

    await newOffer.save();

    res.status(201).json({ success: true, data: newOffer });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error creating offer" });
  }
});

/* UPDATE an offer */
router.put("/:id", async (req, res) => {
  try {
    const updates = { ...req.body };

    if (updates.originalPrice != null) updates.originalPrice = Number(updates.originalPrice);
    if (updates.discountPercentage != null) updates.discountPercentage = Number(updates.discountPercentage);

    // Recalculate finalPrice if relevant fields provided
    if (updates.originalPrice != null || updates.discountPercentage != null) {
      const offer = await Offer.findById(req.params.id);
      if (!offer) return res.status(404).json({ success: false, message: "Offer not found" });

      const op = updates.originalPrice != null ? updates.originalPrice : offer.originalPrice;
      const dp = updates.discountPercentage != null ? updates.discountPercentage : offer.discountPercentage;
      updates.finalPrice = Math.round(Number(op) * (1 - Number(dp) / 100) * 100) / 100;
    }

    if (updates.offerStartDate) updates.offerStartDate = new Date(updates.offerStartDate);
    if (updates.offerEndDate) updates.offerEndDate = new Date(updates.offerEndDate);

    const updated = await Offer.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "Offer not found" });

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error updating offer" });
  }
});

/* DELETE an offer */
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Offer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Offer not found" });
    res.json({ success: true, message: "Offer deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting offer" });
  }
});

/* BULK create offers (optional) */
router.post("/bulk", async (req, res) => {
  try {
    const list = Array.isArray(req.body) ? req.body : [];
    if (!list.length) return res.status(400).json({ success: false, message: "Provide an array of offers" });

    const docs = list.map((o) => {
      const op = Number(o.originalPrice || 0);
      const dp = Number(o.discountPercentage || 0);
      return {
        name: o.name,
        category: o.category,
        brand: o.brand,
        originalPrice: op,
        discountPercentage: dp,
        finalPrice: Math.round(op * (1 - dp / 100) * 100) / 100,
        isOnOffer: !!o.isOnOffer,
        offerStartDate: o.offerStartDate ? new Date(o.offerStartDate) : null,
        offerEndDate: o.offerEndDate ? new Date(o.offerEndDate) : null,
        imageUrl: o.imageUrl,
      };
    });

    const created = await Offer.insertMany(docs);
    res.status(201).json({ success: true, count: created.length, data: created });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error bulk creating offers" });
  }
});

module.exports = router;
