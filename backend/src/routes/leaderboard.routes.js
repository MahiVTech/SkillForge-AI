const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errorHandler");
const { getLeaderboard } = require("../controllers/leaderboard.controller");

const router = express.Router();

router.get("/", requireAuth, asyncHandler(getLeaderboard));

module.exports = router;
