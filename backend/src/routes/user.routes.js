const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errorHandler");
const { getMe, addXp } = require("../controllers/user.controller");

const router = express.Router();

router.get("/me", requireAuth, asyncHandler(getMe));
router.post("/me/xp", requireAuth, asyncHandler(addXp));

module.exports = router;
