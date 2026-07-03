// routes/coupons.js
const express = require("express");
const router = express.Router();
const CouponController = require("../controllers/couponController");
const requireLogin = require("../middleware/requireLogin"); // your auth middleware

// Generate coupons after a bill
router.post("/generate", requireLogin, CouponController.generateCoupons);

// List available coupons
router.get("/", requireLogin, CouponController.getAvailableCoupons);

// Use a coupon
router.post("/use", requireLogin, CouponController.useCoupon);

module.exports = router;
