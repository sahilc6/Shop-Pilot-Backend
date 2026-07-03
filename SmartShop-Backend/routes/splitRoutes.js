const express = require("express");
const router = express.Router();
const requireLogin = require("../middleware/requireLogin");
const splitController = require("../controllers/SplitController");

router.post("/send", requireLogin, splitController.sendSplitRequest);
router.get("/incoming", requireLogin, splitController.getIncomingSplits);
router.post("/respond", requireLogin, splitController.respondToSplit);
router.get("/sent", requireLogin, splitController.getSentSplits);

module.exports = router;
