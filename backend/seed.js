import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    // 1. Connect to your database
    await mongoose.connect(process.env.MONGO_URI);
    console.log("📡 Connected to MongoDB Atlas for seeding...");

    // 2. Clean up any existing broken admin records with this email
    await User.deleteMany({ email: "admin@dms.com" });

    // 3. Hash the password 'admin123' properly
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin123", salt);

    // 4. Create the pristine Admin document structure
    const adminUser = new User({
      name: "System Administrator",
      email: "admin@dms.com",
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });

    // 5. Save to Atlas
    await adminUser.save();
    console.log("👑 Admin user created successfully inside Atlas!");
    console.log("📧 Email: admin@dms.com");
    console.log("🔑 Password: admin123");

    // Exit script cleanly
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seedAdmin();