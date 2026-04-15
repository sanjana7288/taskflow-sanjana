# Frontend only - Taskbite – Project & Task Management UI

A modern **React-based task management application** that allows users to manage projects (restaurants) and tasks with a clean, responsive UI. Built with a focus on performance, usability, and real-world frontend architecture.

---

## Features

###  Authentication

* Login / Register UI with client-side validation
* Persistent auth state using `localStorage`
* Protected routes with automatic redirection

### Projects (Restaurants)

* View all projects
* Create new projects
* Navigate to project details

### Tasks

* View tasks per project
* Create / edit tasks
* Delete tasks
* Filter tasks by status / assignee (if implemented)

### UX Enhancements

* Loading & error states handled properly
* Optimistic UI updates using React Query
* Clean and responsive UI

###  Drag & Drop (Bonus)

* Reorder projects using native HTML5 drag-and-drop
* Lightweight and dependency-free implementation

---

##  Tech Stack

* **React + Vite**
* **TypeScript**
* **React Router**
* **React Query (@tanstack/react-query)**
* **Axios**
* **JSON Server (Mock API)**

---

## Project Structure

```
src/
│
├── api/              # Axios instance
├── components/       # Reusable components (Navbar, etc.)
├── pages/            # Pages (Login, Projects, ProjectDetail)
├── hooks/            # Custom hooks (if any)
├── App.tsx           # Routes configuration
└── main.tsx          # Entry point
```

---

##  Setup Instructions

### Clone the Repository

```bash
git clone <your-repo-url>
cd taskbite
```

---

###  Install Dependencies

```bash
npm install
```

---

###  Start Mock API (JSON Server)

Make sure you have this script in `package.json`:

```json
"server": "json-server --watch db.json --port 4000"
```

Run:

```bash
npm run server
```
 API will run on:

```
http://localhost:4000
```

---

### Start Frontend

```bash
npm run dev
```

App runs on:

```
http://localhost:5173
```

---

##  API Endpoints (Mock)

| Endpoint              | Description         |
| --------------------- | ------------------- |
| `/projects`           | Get all projects    |
| `/tasks`              | Get all tasks       |
| `/tasks?project_id=1` | Tasks for a project |

---

##  Key Implementation Details

###  State Management

* Used **React Query** for server state
* Automatic caching & refetching
* Cleaner than Redux for this use case

###  API Layer

* Centralized Axios instance
* Easy to scale for real backend

###  Drag & Drop

* Implemented using native HTML5 drag events
* Avoided heavy libraries for simplicity and performance

###  Error Handling

* No silent failures
* User-friendly error states

---

## Responsiveness

* Works across:

  * Mobile (375px)
  * Tablet
  * Desktop (1280px+)

---

##  Future Improvements

* Real backend integration (Node.js / Spring Boot)
* JWT authentication flow
* WebSocket for real-time updates
* Dark mode support
* Drag-and-drop for tasks

---

##  Author

**Sanjana Bhaskar**
Frontend Developer (React | Angular | JavaScript)

---

## This Project has:

* Clean architecture & scalable structure
* Real-world API handling using React Query
* Thoughtful UX (loading, error, optimistic updates)
* Lightweight drag-and-drop implementation
* Production-ready coding practices

---

## Note

This project uses **JSON Server as a mock backend** for development and demonstration purposes.

---

