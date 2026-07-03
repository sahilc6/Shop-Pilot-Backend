// service/CouponService.js
const Coupon = require("../models/Coupon");
const crypto = require("crypto");

class CouponService {
  static async generateCoupons(billAmount, userId) {
  if (!billAmount || billAmount < 2000) return [];

  const baseAmount = Math.floor(billAmount / 1000) * 1000;
  const couponAmount = baseAmount / 10;

  const fixedNames = ["sahil", "chetan", "pradnya", "abhijeet"];
  const randomName =
    fixedNames[Math.floor(Math.random() * fixedNames.length)];

  const code = `${randomName}${couponAmount}`;

  // Generate unique couponId
  let couponId;
  let exists = true;

  while (exists) {
    couponId = crypto.randomBytes(6)
      .toString("hex")
      .toUpperCase();

    const check = await Coupon.findOne({ couponId });
    if (!check) exists = false;
  }

  const coupon = await Coupon.create({
    couponId,
    code,
    amount: couponAmount,
    userId,
    used: false,
  });

  return [coupon];
}


  static async getAvailableCoupons(userId) {
    return await Coupon.find({
      userId,
      used: false,
    });
  }

  static async useCoupon({ couponId, userId, billId }) {
    const coupon = await Coupon.findOne({
      couponId,
      userId,
      used: false,
    });

    if (!coupon) {
      throw new Error("Invalid or already used coupon");
    }

    coupon.used = true;
    coupon.billId = billId;

    await coupon.save();

    return coupon;
  }
}

module.exports = CouponService;
