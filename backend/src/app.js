const express = require("express");
const cors = require("cors");
const jobsRoutes = require("./routes/jobs.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/jobs", jobsRoutes);

app.get("/", (req, res) => {
  res.send("Job Scheduler API running");
});

module.exports = app;