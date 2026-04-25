const express = require("express");
const router = express.Router();
const controller = require("../controllers/assignmentController");
const authMiddleware = require("../middleware/authMiddleware");

// Teacher creates assignment
router.post("/assignment/create", authMiddleware, controller.createAssignment);

// Get all assignments (student/teacher)
router.get("/assignments", authMiddleware, controller.getAssignments);

module.exports = router;