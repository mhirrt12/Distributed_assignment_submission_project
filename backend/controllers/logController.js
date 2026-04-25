const db = require("../config/db");

exports.log = (server_id, endpoint, method) => {
  db.query(
    "INSERT INTO request_logs (server_id,endpoint,method) VALUES (?,?,?)",
    [server_id, endpoint, method]
  );
};