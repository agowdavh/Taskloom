# Taskloom — MERN Task Manager

A full-stack task management app: role-based tasks (ADMIN/MANAGER/MEMBER), assignment, comments, and an activity log.

## Structure
```
Backend/    Express + MongoDB (Mongoose) API
Frontend/   React (Vite) + Tailwind CSS
```

## Backend setup
```bash
cd Backend
npm install
cp .env.example .env   # then fill in MONGODB_URL and a real JWT_SECRET
npm run dev             # starts on http://localhost:3000 (or your PORT)
```

## Frontend setup
```bash
cd Frontend
npm install
cp .env.example .env   # set VITE_API_BASE_URL to your backend URL
npm run dev             # starts on http://localhost:5173
```

## Roles & permissions
- **ADMIN** — full access to all tasks
- **MANAGER** — create tasks, manage tasks/assignments they created
- **MEMBER** — view and update status on tasks assigned to them, comment

## API overview
| Method | Route | Notes |
|---|---|---|
| POST | /users/register | |
| POST | /users/login | |
| GET  | /users/profile | auth required |
| GET  | /users | list users (for assignment picker) |
| POST | /tasks | ADMIN/MANAGER only |
| GET  | /tasks/my-tasks | supports `?status=&priority=&page=&limit=` |
| GET  | /tasks/created | supports `?status=&priority=&page=&limit=` |
| GET  | /tasks/:taskId | |
| PUT  | /tasks/:taskId | |
| DELETE | /tasks/:taskId | |
| POST | /tasks/:taskId/assign | ADMIN/MANAGER only |
| DELETE | /tasks/:taskId/assign/:userId | ADMIN/MANAGER only |
| GET/POST | /tasks/:taskId/comments | |
| PUT/DELETE | /comments/:commentId | comment owner only |
| GET | /tasks/:taskId/activities | |

## Notes
- First user you register with role `ADMIN` (via the register form) can manage everything; consider registering one ADMIN account first.
- The frontend expects the backend's JSON envelope shape (`{ success, message, data }`) used throughout the controllers.
