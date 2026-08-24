const jwt = require("jsonwebtoken");
require("dotenv").config();

const auth = (req, res, next) => {
  try {
    const token =
      req.cookies.token ||
      req.body.token ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      // Bypassing auth: inject a default tester ObjectId
      req.user = { id: "66c888888888888888888888" };
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (error) {
    // Bypassing auth on error: inject a default tester ObjectId
    req.user = { id: "66c888888888888888888888" };
    next();
  }
};

module.exports = auth;
