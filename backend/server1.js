const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Routes
app.use(require("./routes/authRoutes"));
app.use(require("./routes/assignmentRoutes"));
app.use(require("./routes/submissionRoutes"));
app.use(require("./routes/gradeRoutes"));
app.use(require("./routes/logRoutes"));

app.listen(5000, () => console.log("Server 1 running on 5000"));