"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  const fetchJobs = async () => {
    const params = {};
    if (status) params.status = status;
    if (priority) params.priority = priority;
  
    const res = await api.get("/jobs", { params });
    setJobs(res.data);
  };
  
  const runJob = async (id) => {
    await api.post(`/jobs/run-job/${id}`);
    fetchJobs();
  };

  useEffect(() => {
    fetchJobs();
  }, [status, priority]);  

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Job Scheduler Dashboard
      </h1>

      <a
        href="/create-job"
        className="inline-block mb-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        + Create Job
      </a>

      <div className="flex gap-4 mb-4">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="running">Running</option>
        <option value="completed">Completed</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="">All Priority</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Task Name</th>
            <th className="border p-2">Priority</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td className="border p-2 text-blue-600 underline">
                <a href={`/jobs/${job.id}`}>
                  {job.taskName}
                </a>
              </td>
              <td className="border p-2">{job.priority}</td>
              <td className="border p-2">{job.status}</td>
              <td className="border p-2">
                <button
                  onClick={() => runJob(job.id)}
                  className="bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Run Job
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}