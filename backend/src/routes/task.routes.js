const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errorHandler");
const { listTasks, createTask, updateTask, deleteTask } = require("../controllers/task.controller");

const router = express.Router();

router.get("/", requireAuth, asyncHandler(listTasks));
router.post("/", requireAuth, asyncHandler(createTask));
router.patch("/:id", requireAuth, asyncHandler(updateTask));
router.delete("/:id", requireAuth, asyncHandler(deleteTask));

module.exports = router;
