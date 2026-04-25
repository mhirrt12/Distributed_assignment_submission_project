const db = require("../config/db");

// Grade submission
exports.grade = (req, res) => {
  const { submission_id, grade, feedback } = req.body;

  db.query(
    "INSERT INTO grades (submission_id, grade, feedback) VALUES (?,?,?)",
    [submission_id, grade, feedback],
    (err) => {
      if (err) return res.send(err);
      res.send("Graded successfully");
    }
  );
};

// Get student grades
exports.getGrades = (req, res) => {
  const student_id = req.params.student_id;

  db.query(
    `SELECT grades.grade, grades.feedback, submissions.assignment_id
     FROM grades
     JOIN submissions ON grades.submission_id = submissions.id
     WHERE submissions.student_id=?`,
    [student_id],
    (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    }
  );
};