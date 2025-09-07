const jwt = require("jsonwebtoken");
const { User, Role, AccountMember } = require("../models");

const JWT_SECRET = process.env.JWT_SECRET || "mysecret";

exports.authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ success: false, message: "No token provided" });

    const decoded = jwt.verify(token, JWT_SECRET);

    // Attach user to request
    const user = await User.findByPk(decoded.user_id);
    if (!user) return res.status(401).json({ success: false, message: "Invalid token" });

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
};


exports.authorize = (roles = []) => {
  return async (req, res, next) => {
    try {
      const accountMember = await AccountMember.findOne({
        where: { user_id: req.user.user_id },
        include: [{ model: Role }]
      });

      if (!accountMember) {
        return res.status(403).json({ success: false, message: "No role assigned" });
      }

      const userRole = accountMember.Role.role_name;
      if (!roles.includes(userRole)) {
        return res.status(403).json({ success: false, message: "Forbidden: Insufficient permissions" });
      }

      next();
    } catch (err) {
      console.error(err);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  };
};
