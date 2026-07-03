const ShopPresence = require("../models/ShopPresence");

// Define shop coordinates and radius (meters)
const SHOP_LAT = 18.893889;  // college latitude
const SHOP_LNG = 73.176670; // college longitude

//const SHOP_LAT = 18.899262;  // house latitude
//const SHOP_LNG = 73.180640;

const RADIUS_METERS = 200;

function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371000; // meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Endpoint: POST /presence/update
exports.updatePresence = async (req, res) => {
  try {
    const { deviceId, lat, lng } = req.body;

    if (!deviceId || lat == null || lng == null)
      return res.status(400).json({ message: "Missing data" });

    const distance = getDistance(lat, lng, SHOP_LAT, SHOP_LNG);
    const insideShop = distance <= RADIUS_METERS;

    if (!insideShop) return res.json({ insideShop: false });

    // Upsert device presence
    await ShopPresence.findOneAndUpdate(
      { deviceId },
      { location: { lat, lng }, lastSeen: new Date() },
      { upsert: true, new: true }
    );

    res.json({ insideShop: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Endpoint: GET /presence/crowd
exports.getCrowdCount = async (req, res) => {
  try {
    const timeout = new Date(Date.now() - 15 * 1000); // 15s timeout
    const count = await ShopPresence.countDocuments({ lastSeen: { $gte: timeout } });
    res.json({ crowdCount: count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
