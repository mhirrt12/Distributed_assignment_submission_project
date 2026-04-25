const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "distributed_system"
});

db.connect(err => {
  if (err) throw err;
  console.log("DB Connected");
});

module.exports = db;