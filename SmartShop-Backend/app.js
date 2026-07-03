// app.js
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const connectDB = require("./config/database");
require("dotenv").config();

// Initialize Express app
const app = express();

// ✅ Trust Render's proxy for secure cookies
app.set("trust proxy", 1);

// ---------------- Connect DB ----------------
connectDB();

// ---------------- CORS (MUST BE FIRST) ----------------
app.use(
  cors({
    origin: true, // allow Expo / device IP
    credentials: true, // allow cookies
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
  })
);

app.options("*", cors());

// ---------------- BODY PARSER ----------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------------- SESSION MIDDLEWARE ----------------
// ⚠️ Using default MemoryStore (good for development only)
app.use(
  session({
    name: "shop-pilot.sid",
    secret: process.env.SESSION_SECRET || "shop_pilot_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true only for HTTPS
      maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
  })
);

// ---------------- ROUTES ----------------
app.use("/auth", require("./routes/authRoutes"));
app.use("/bills", require("./routes/BillRoutes"));
app.use("/marketBasket", require("./routes/marketBasketRoutes"));
app.use("/shop-presence", require("./routes/shopPresenceRoutes"));
app.use("/Split", require("./routes/splitRoutes"));
app.use("/Offer", require("./routes/offerRoutes"));
app.use("/coupons", require("./routes/couponsRoutes"));

// ---------------- TEST SESSION ----------------
app.get("/me", (req, res) => {
  res.json(req.session.user || null);
});

// ---------------- 404 HANDLER ----------------
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// ---------------- GLOBAL ERROR HANDLER ----------------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

module.exports = app;