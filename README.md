# Project Management Tool – Kanban & Timeline (MERN)

**Author:** [Shaik Hanifa](https://github.com/hanifa2006)

A full-stack project management tool built with the MERN stack, featuring a Kanban board, multi-project support, basic analytics, and an upcoming deadlines timeline view.

## Features

- Multi-project support with project selector in the header.
- Kanban board with three columns: To Do, In Progress, Done.
- Create tasks with title, description, priority, and due date.
- Move tasks between statuses with quick action buttons.
- Analytics strip showing task counts and percentages per status.
- Timeline view of upcoming deadlines with color-coded urgency bars.
- Dark, modern UI optimized for dashboard-style layouts.

## Tech Stack

- **Frontend:** React, Axios, CSS (custom styling)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Architecture:** REST API + React SPA

## Screenshots

> All images are stored in the `screenshots` folder in the project root.

### Dashboard (empty / overview)

![Dashboard](screenshots/dashboard-empty.png)

### Create task form

![Create Task](screenshots/create-task-form.png)

### Kanban board with tasks

![Kanban Board](screenshots/kanban-board.png)

### Upcoming deadlines (Timeline view)

![Timeline](screenshots/timeline-deadlines.png)

### Multi-project example

![Multi Project](screenshots/multi-project.png)

## Getting Started

### Prerequisites

- Node.js and npm.
- MongoDB running locally or in the cloud.

### Backend setup

```bash
cd server
npm install
npm run dev
```

The backend runs by default on `http://localhost:5000`.

### Frontend setup

```bash
cd client/client
npm install
npm start
```

The React app runs by default on `http://localhost:3000`.

### Environment variables

In the `server` folder, create a `.env` file with:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Adjust the `MONGODB_URI` to point to your MongoDB instance.

## API Overview

- `GET /api/tasks?project=PROJECT_NAME`  
  Fetch all tasks for a given project.

- `POST /api/tasks`  
  Create a new task.

  Body example:

  ```json
  {
    "title": "Setup MongoDB connection",
    "description": "Configure Mongoose and environment variables.",
    "status": "todo",
    "priority": "high",
    "dueDate": "2026-05-15T00:00:00.000Z",
    "project": "Default Project"
  }
  ```

- `PATCH /api/tasks/:id`  
  Update fields like `status` or `dueDate` for a task.

## How it works (High level)

- The React app fetches tasks for the currently selected project and groups them by status for the Kanban columns.
- A status analytics strip calculates counts and percentages for To Do / In Progress / Done.
- The timeline view filters tasks with a due date, sorts them by date, and displays a compact bar indicating urgency (soon / medium / far).
- All operations (create, update status) are persisted in MongoDB via the Node/Express API.

## Future Improvements

- Authentication and role-based access.
- Drag-and-drop task movement between columns.
- Comments or activity log per task.
- More advanced reporting and filters.