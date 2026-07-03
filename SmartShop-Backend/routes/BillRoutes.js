const express = require("express");
const router = express.Router();
const billController = require("../controllers/billController");
const requireLogin = require("../middleware/requireLogin");

router.post("/bill/create", requireLogin ,billController.createBill);
router.get("/counter/:counterNo/bills", billController.getBillsForCounter);
router.post("/bill/:billId/complete", billController.completeBill);

module.exports = router;
