const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errorHandler");
const { ask } = require("../controllers/mentor.controller");

const router = express.Router();

router.post("/ask", requireAuth, asyncHandler(ask));

module.exports = router;
