const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(require("./routes/authRoutes"));
app.use(require("./routes/assignmentRoutes"));
app.use(require("./routes/submissionRoutes"));
app.use(require("./routes/gradeRoutes"));

app.listen(5001, () => console.log("Server 2 running on 5001"));