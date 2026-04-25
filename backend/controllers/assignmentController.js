const db = require("../config/db");

exports.createAssignment = (req, res) => {
  const { title, description, deadline, course_id } = req.body;

  db.query(
    "INSERT INTO assignments (title,description,deadline,course_id) VALUES (?,?,?,?)",
    [title, description, deadline, course_id],
    (err) => {
      if (err) return res.send(err);
      res.send("Assignment created");
    }
  );
};

exports.getAssignments = (req, res) => {
  db.query("SELECT * FROM assignments", (err, result) => {
    res.json(result);
  });
};