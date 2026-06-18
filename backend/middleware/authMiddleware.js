import jwt from "jsonwebtoken";

// Verify logged-in state
export const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access Denied: No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Appends token payload { id, role } to request
    next();
  } catch (err) {
    return res.status(401).json({ message: "Session expired or invalid token" });
  }
};

// Check if user is an Admin
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Access Denied: Administrative rights required" });
  }
};