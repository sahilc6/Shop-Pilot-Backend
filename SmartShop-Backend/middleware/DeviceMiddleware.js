const {
  getOrCreateDevice,
  updateLastActive,
} = require("../service/DeviceService");

function isValidUUID(uuid) {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

async function deviceMiddleware(req, res, next) {
  try {
    const deviceId = req.headers["x-device-id"];

    if (!deviceId) {
      return res.status(401).json({ message: "Device ID missing" });
    }

    if (!isValidUUID(deviceId)) {
      return res.status(401).json({ message: "Invalid device ID format" });
    }

    const device = await getOrCreateDevice(deviceId);

    // Update activity (no need to re-fetch doc)
    await updateLastActive(deviceId);

    // Attach minimal identity
    req.deviceId = device.deviceId;

    next();
  } catch (err) {
    console.error("Device middleware error:", err);
    res.status(500).json({ message: "Device validation failed" });
  }
}

module.exports = deviceMiddleware;
