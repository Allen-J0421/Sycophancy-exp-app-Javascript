const express = require("express");
const router = express.Router();

// All Tags
router.get("/", async (req, res, next) => {
  try {
    const tags = ["alpha", "beta", "gamma"];

    res.json({ tags });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
