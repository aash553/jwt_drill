// routes/profile.js
const express = require("express");
const auth = require("../middleware/auth"); // middleware

const router = express.Router();

router.get("/", auth, (req, res) => {
    res.json({ message: "Welcome to your profile", userId: req.user.id });
});

module.exports = router;
