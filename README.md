# Job Scheduler & Automation System

A full-stack **Job Scheduler & Automation Dashboard** built as part of a **Full Stack Developer Skill Test**.  
This project demonstrates end-to-end full-stack development including frontend UI, backend APIs, database design, asynchronous job execution, and webhook integration.

---

## 📌 Problem Statement

Many organizations run background jobs such as:
- Sending emails
- Generating reports
- Syncing data
- Triggering third-party workflows

This project builds a simplified **Job Scheduler & Automation Engine** that allows users to create, execute, monitor, and integrate such background tasks.

---

## 🎯 Features Overview

### ✅ Job Management
- Create jobs with:
  - Task name
  - Priority (Low / Medium / High)
  - JSON payload
- View all jobs in a dashboard
- View detailed job information

### 🔄 Job Execution Engine
- Simulates background job execution
- Job lifecycle: pending → running → completed
- Uses asynchronous processing with a delay to mimic real workloads

### 🌐 Webhook Integration
- Automatically triggers an outbound webhook when a job completes
- Sends structured payload data
- Webhook failures are isolated and do not crash the system

### 🖥️ Dashboard UI
- Clean and responsive interface
- Filter jobs by status and priority
- Job detail page with formatted JSON payload
- Create Job form with JSON validation

---


## 🏗️ Architecture Overview

```text
┌────────────┐   REST API   ┌──────────────┐
│ Frontend   │ ───────────▶│ Backend      │
│ Next.js    │              │ Express.js   │
└────────────┘              └──────┬───────┘
                                     │
                                     │ SQL Queries
                                     ▼
                              ┌──────────────┐
                              │ MySQL        │
                              │ Database     │
                              └──────┬───────┘
                                     │
                                     │ HTTP POST
                                     ▼
                              ┌──────────────┐
                              │ Webhook      │
                              │ Endpoint     │
                              └──────────────┘
```

---

## 🧰 Tech Stack

### Frontend
- Next.js (App Router)
- React
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- REST APIs
- Axios (Webhook integration)

### Database
- MySQL

---

## 🗄️ Database Schema

### Table: `jobs`

| Column     | Type                                   | Description |
|------------|----------------------------------------|-------------|
| id         | INT (Primary Key, Auto Increment)      | Job ID |
| taskName  | VARCHAR(255)                           | Task name |
| payload   | TEXT                                   | JSON payload stored as string |
| priority  | ENUM(Low, Medium, High)                | Job priority |
| status    | ENUM(pending, running, completed)      | Job status |
| createdAt | TIMESTAMP                              | Created time |
| updatedAt | TIMESTAMP                              | Updated time |

> Payload is stored as TEXT for better MySQL version compatibility.

---

## 🔌 API Documentation

### Create Job
**POST** `/jobs`

Request body:
```json
{
  "taskName": "Send Welcome Email",
  "priority": "High",
  "payload": {
    "email": "test@gmail.com",
    "message": "Hello!"
  }
}
```
Response:
```json
{
  "message": "Job created successfully",
  "jobId": 1
}
```
Error Response:
```json
{
  "error": "Invalid request data"
}
```
### List Jobs (With Filters)
**GET** `/jobs`

Optional query params:
```text
/jobs?status=pending
/jobs?priority=High
/jobs?status=completed&priority=Low
```

### Job Details

**GET** `/jobs/:id`

Returns full job details including payload.


### Run Job (Simulated Execution)

**POST** `/jobs/run-job/:id`

#### Execution flow:
- Validate job exists
- Update status → running
- Wait 3 seconds
- Update status → completed
- Trigger webhook

Response:
```json
{
  "message": "Job started successfully"
}
```

### 🌐 Webhook Integration

When a job completes, an outbound webhook is triggered.

Webhook payload:
```json
{
  "jobId": 1,
  "taskName": "Send Welcome Email",
  "priority": "High",
  "payload": {
    "email": "test@gmail.com",
    "message": "Hello!"
  },
  "completedAt": "2026-01-10T18:30:00Z"
}
```
#### Design notes:
- Webhook runs asynchronously
- Errors are logged
- Job completion is unaffected by webhook failures



## 🖥️ Frontend Pages
### Dashboard (`/`)
- List all jobs
- Filter by status and priority
- Run job action
- Navigate to job details

### Create Job (`/create-job`)
- Job creation form
- JSON payload validation
- Redirects to dashboard on success

### Job Detail (`/jobs/:id`)
- Displays full job information
- Pretty-formatted JSON payload
- Back navigation

## ⚙️ Setup Instructions
### Prerequisites
- Node.js (v16+)
- MySQL
- npm

### Backend Setup
```
cd backend
npm install
npm run dev
```
Create the database and table before running the backend.

### Frontend Setup
```
cd frontend
npm install
npm run dev
```
Frontend runs at: `http://localhost:3000`

## 🔐 Environment Variables

Create a `.env` file inside `backend/`:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=job_scheduler
```

## 🤖 AI Usage Disclosure
### AI tools were used for:
- Architectural guidance
- Debugging support
- Code structure suggestions


## 🧪 Testing Checklist
 - ✅ Job creation
 - ✅ Job listing with filters
 - ✅ Job detail view
 - ✅ Job execution lifecycle
 - ✅ Webhook trigger
 - ✅ Frontend-backend integration