"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        setError("Job not found");
      }
    };

    fetchJob();
  }, [id]);

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  if (!job) {
    return <p className="p-6">Loading...</p>;
  }

  let payloadFormatted = job.payload;
  try {
    payloadFormatted = JSON.stringify(
      JSON.parse(job.payload),
      null,
      2
    );
  } catch {
  }

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">
        Job Details
      </h1>

      <div className="space-y-2">
        <p><strong>ID:</strong> {job.id}</p>
        <p><strong>Task Name:</strong> {job.taskName}</p>
        <p><strong>Priority:</strong> {job.priority}</p>
        <p><strong>Status:</strong> {job.status}</p>
        <p><strong>Created At:</strong> {job.createdAt}</p>
        <p><strong>Updated At:</strong> {job.updatedAt}</p>
      </div>

      <div className="mt-4">
        <h2 className="font-semibold mb-2">
          Payload
        </h2>
        <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">
          {payloadFormatted}
        </pre>
      </div>

      <a
        href="/"
        className="inline-block mt-6 text-blue-600 underline"
      >
        ← Back to Dashboard
      </a>
    </div>
  );
}