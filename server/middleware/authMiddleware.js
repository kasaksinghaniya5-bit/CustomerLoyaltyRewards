
const jwt = require("jsonwebtoken");
const Customer = require("../models/Customer");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. Please log in.",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check whether the account still exists
    const account = await Customer.findById(decoded.id).select(
      "_id role status"
    );

    if (!account) {
      return res.status(401).json({
        message: "Account not found. Please log in again.",
      });
    }

    // Check current account status
    if (account.status !== "active") {
      return res.status(403).json({
        message: "Your account is suspended. Access denied.",
      });
    }

    // Use the latest role and account ID from the database
    req.user = {
      id: account._id,
      role: account.role,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired authentication token.",
    });
  }
};

module.exports = protect;