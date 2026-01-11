const express = require("express");
const router = express.Router();
const jobsController = require("../controllers/jobs.controller");

router.post("/", jobsController.createJob);
router.get("/", jobsController.getAllJobs);
router.post("/run-job/:id", jobsController.runJob);
router.get("/:id", jobsController.getJobById);

module.exports = router;