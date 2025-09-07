const rateLimit = require("express-rate-limit");
const { Account } = require("../models");
const { ipKeyGenerator } = require("express-rate-limit");

// Rate limit: 5 requests/sec per account
const incomingDataRateLimiter = rateLimit({
  windowMs: 1000, // 1 second
  max: 5,         // max 5 requests per windowMs
  keyGenerator: (req, res) => {
    const token = req.header("CL-X-TOKEN");
    if (!token) return ipKeyGenerator(req); // ✅ safe fallback
    return token;
  },
  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message: "Too many requests. Please wait and try again."
    });
  }
});

module.exports = { incomingDataRateLimiter };
