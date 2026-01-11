const db = require("../db/db");

exports.createJob = (req, res) => {
  const { taskName, payload, priority } = req.body;

  if (!taskName || !payload || !priority) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // SQL - Inserting the job
  const sql = `
    INSERT INTO jobs (taskName, payload, priority, status)
    VALUES (?, ?, ?, 'pending')
  `;

  db.query(
    sql,
    [taskName, JSON.stringify(payload), priority],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        message: "Job created successfully",
        jobId: result.insertId
      });
    }
  );
};

exports.getAllJobs = (req, res) => {
    const { status, priority } = req.query;
  
    let sql = "SELECT * FROM jobs WHERE 1=1";
    const params = [];
  
    if (status) {
      sql += " AND status = ?";
      params.push(status);
    }
  
    if (priority) {
      sql += " AND priority = ?";
      params.push(priority);
    }
  
    sql += " ORDER BY createdAt DESC";
  
    db.query(sql, params, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
  
      res.json(results);
    });
  };

const axios = require("axios");

exports.runJob = (req, res) => {
  const jobId = req.params.id;

  db.query("SELECT * FROM jobs WHERE id = ?", [jobId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Job not found" });
    }

    // SQL - Updating the status of job to running
    db.query(
      "UPDATE jobs SET status = 'running', updatedAt = ? WHERE id = ?",
      [new Date(), jobId]
    );

    // Immediately respond
    res.json({ message: "Job started successfully" });

    // Background
    setTimeout(async () => {
      try {
        const completedAt = new Date();
        const job = results[0];

        // SQL - Updating the status of job to completed
        db.query(
          "UPDATE jobs SET status = 'completed', updatedAt = ? WHERE id = ?",
          [completedAt, jobId]
        );

        // Parse payload safely
        let parsedPayload = {};
        try {
          parsedPayload = JSON.parse(job.payload);
        } catch {
          parsedPayload = job.payload;
        }

        // Trigger webhook
        const webhookUrl = "https://webhook.site/YOUR-ID-HERE";

        await axios.post(webhookUrl, {
          jobId: job.id,
          taskName: job.taskName,
          priority: job.priority,
          payload: parsedPayload,
          completedAt
        });

        console.log("Webhook sent successfully");
      } catch (error) {
        console.error("Webhook/background job error:", error.message);
      }
    }, 3000);
  });
};

exports.getJobById = (req, res) => {
    const jobId = req.params.id;
  
    // SQL - Selecting single job
    db.query(
      "SELECT * FROM jobs WHERE id = ?",
      [jobId],
      (err, results) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
  
        if (results.length === 0) {
          return res.status(404).json({ message: "Job not found" });
        }
  
        res.json(results[0]);
      }
    );
  };  