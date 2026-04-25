const db = require("../config/db");

exports.submit = (req, res) => {
  const { assignment_id, student_id } = req.body;

  if (!req.file) return res.send("No file uploaded");

  const file = req.file.filename;

  db.query(
    "INSERT INTO submissions (assignment_id, student_id, file_path) VALUES (?,?,?)",
    [assignment_id, student_id, file],
    (err) => {
      if (err) return res.send(err);
      res.send("Submission successful");
    }
  );
};

// Teacher view all submissions
exports.getSubmissions = (req, res) => {
  db.query(
    `SELECT submissions.*, users.name AS student_name 
     FROM submissions 
     JOIN users ON submissions.student_id = users.id`,
    (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    }
  );
};