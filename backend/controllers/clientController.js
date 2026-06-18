import User from "../models/User.js";
import bcrypt from "bcryptjs";

// 1. REGISTER A NEW CLIENT
export const createClient = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "A user with this email already exists." });
    }

    // Hash the client's initial password securely
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save the client to the database with 'client' role
    const newClient = new User({
      name,
      email,
      password: hashedPassword,
      role: "client",
      isActive: true
    });

    await newClient.save();

    res.status(201).json({
      message: "Client account provisioned successfully!",
      client: {
        id: newClient._id,
        name: newClient.name,
        email: newClient.email,
        role: newClient.role,
        isActive: newClient.isActive
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. GET ALL CLIENTS
export const getAllClients = async (req, res) => {
  try {
    // Find all users where role is 'client', hiding their hashed passwords for security
    const clients = await User.find({ role: "client" }).select("-password").sort({ createdAt: -1 });
    res.status(200).json(clients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. TOGGLE CLIENT ACTIVE STATUS (Ban / Unban)
export const toggleClientStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "Client profile not found." });
    }

    // Prevent administrators from accidentally locking themselves out through this route
    if (user.role === "admin") {
      return res.status(400).json({ message: "Administrative profiles cannot be deactivated here." });
    }

    // Toggle the boolean value
    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      message: `Account status successfully changed to ${user.isActive ? "ACTIVE" : "DEACTIVATED"}`,
      client: {
        id: user._id,
        name: user.name,
        isActive: user.isActive
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};