const auth = require("../middleware/auth");

router.get("/profile", auth, async (req, res) => {
  res.json({ message: `Welcome ${req.userId}` });
});

// In backend/routes/auth.js
const express = require("express");
const router = express.Router();

router.get("/test", (req, res) => {
  res.json({ message: "Auth route working fine!" });
});

module.exports = router;
