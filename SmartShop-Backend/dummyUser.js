// dummyUser.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User"); // adjust path if needed

// 1. Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/shop_pilot", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

// 2. Create a dummy user
async function createDummyUser() {
  try {
    // Check if user already exists
    const existing = await User.findOne({ name: "testuser" });
    if (existing) {
      console.log("Dummy user already exists");
      mongoose.disconnect();
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash("password123", 10);

    const user = new User({
      name: "testuser",
      password: hashedPassword
    });

    await user.save();
    console.log("Dummy user created successfully!");
  } catch (err) {
    console.error("Error creating dummy user:", err);
  } finally {
    mongoose.disconnect();
  }
}

createDummyUser();
