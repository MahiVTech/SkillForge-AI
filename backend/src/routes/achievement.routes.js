const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errorHandler");
const { listAchievements, unlock } = require("../controllers/achievement.controller");

const router = express.Router();

router.get("/", requireAuth, asyncHandler(listAchievements));
router.post("/:id/unlock", requireAuth, asyncHandler(unlock));

module.exports = router;
