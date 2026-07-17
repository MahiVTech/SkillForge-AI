const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errorHandler");
const { listStats, upsertStat } = require("../controllers/coding.controller");

const router = express.Router();

router.get("/", requireAuth, asyncHandler(listStats));
router.post("/", requireAuth, asyncHandler(upsertStat));

module.exports = router;
