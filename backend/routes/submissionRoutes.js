const express = require("express");
const multer = require("multer");
const router = express.Router();
const controller = require("../controllers/submissionController");
const authMiddleware = require("../middleware/authMiddleware");

// Storage config
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

// File filter (PDF + ZIP only)
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "application/pdf" ||
      file.mimetype === "application/zip"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and ZIP allowed"));
    }
  }
});

// Submit assignment
router.post("/submit", authMiddleware, upload.single("file"), controller.submit);

// Get submissions (teacher)
router.get("/submissions", authMiddleware, controller.getSubmissions);

module.exports = router;