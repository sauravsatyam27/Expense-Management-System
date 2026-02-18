const express = require("express");
const router = express.Router();
const { signup, login } = require("../controllers/Auth");

router.post("/signup", signup);
router.post("/login", login);

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out" });
});

module.exports = router;
