const express = require("express");
const router = express.Router();
const controller = require("../controllers/gradeController");
const authMiddleware = require("../middleware/authMiddleware");

// Grade submission
router.post("/grade", authMiddleware, controller.grade);

// Get grades for student
router.get("/grades/:student_id", authMiddleware, controller.getGrades);

module.exports = router;