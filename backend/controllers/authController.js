const db = require("../config/db");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
  const { name, email, password, role } = req.body;

  db.query(
    "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
    [name, email, password, role],
    (err) => {
      if (err) return res.send(err);
      res.send("Registered");
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (result.length === 0) return res.send("Invalid");

      const token = jwt.sign({ id: result[0].id }, "secretkey");
      res.json({
  token,
  role: result[0].role,
  id: result[0].id
});
    }
  );
};