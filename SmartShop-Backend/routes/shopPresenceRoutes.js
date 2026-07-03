const express = require("express");
const router = express.Router();
const controller = require("../controllers/shopPresenceController");

router.post("/update", controller.updatePresence);   // send location
router.get("/crowd", controller.getCrowdCount);      // get crowd count

module.exports = router;
