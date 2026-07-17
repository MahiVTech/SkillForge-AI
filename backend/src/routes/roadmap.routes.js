const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errorHandler");
const { getRoadmap, generate, updateNodeStatus } = require("../controllers/roadmap.controller");

const router = express.Router();

router.get("/:track", requireAuth, asyncHandler(getRoadmap));
router.post("/generate", requireAuth, asyncHandler(generate));
router.patch("/node/:id", requireAuth, asyncHandler(updateNodeStatus));

module.exports = router;
