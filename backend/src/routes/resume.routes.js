const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errorHandler");
const { getResume, updateResume, score } = require("../controllers/resume.controller");

const router = express.Router();

router.get("/", requireAuth, asyncHandler(getResume));
router.put("/", requireAuth, asyncHandler(updateResume));
router.post("/score", requireAuth, asyncHandler(score));

module.exports = router;
