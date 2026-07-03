// controllers/couponController.js
const CouponService = require("../service/CouponService");

/* ------------------ GENERATE COUPON ------------------ */
async function generateCoupons(req, res) {
  try {
    const { billAmount } = req.body;
    const userId = req.user.id; // ✅ from session

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const coupons = await CouponService.generateCoupons(
      billAmount,
      userId
    );

    res.status(201).json({ success: true, coupons });
  } catch (err) {
    console.error("GENERATE COUPON ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

/* ------------------ GET USER COUPONS ------------------ */
async function getAvailableCoupons(req, res) {
  try {
    const userId = req.user.id; // ✅ from session

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const coupons =
      await CouponService.getAvailableCoupons(userId);

    res.json({ success: true, coupons });
  } catch (err) {
    console.error("GET COUPONS ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

/* ------------------ USE COUPON ------------------ */
async function useCoupon(req, res) {
  try {
    const { couponId, billId } = req.body;  // ✅ extract couponId
    const userId = req.user.id;

    if (!couponId || !billId) {             // ✅ validate couponId
      return res.status(400).json({
        success: false,
        message: "couponId & billId required",
      });
    }

    const coupon = await CouponService.useCoupon({
      couponId,  // ✅ now it's defined
      userId,
      billId,
    });

    res.json({
      success: true,
      message: "Coupon applied",
      coupon,
    });
  } catch (err) {
    console.error("USE COUPON ERROR:", err);
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
}

module.exports = {
  generateCoupons,
  getAvailableCoupons,
  useCoupon,
};
