const express = require("express");
const router = express.Router();
const db = require("../config/db");

// View logs (admin/debug)
router.get("/logs", (req, res) => {
  db.query("SELECT * FROM request_logs", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

module.exports = router;