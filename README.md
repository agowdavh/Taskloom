# Taskloom — MERN Task Manager

A full-stack task management app: role-based tasks (ADMIN/MANAGER/MEMBER), assignment, comments, and an activity log.

**Live app:** https://taskloom-two.vercel.app
**API:** https://task-loom.onrender.com

## Structure
```
Backend/    Express + MongoDB (Mongoose) API
Frontend/   React (Vite) + Tailwind CSS
```

## Tech stack

**Backend:** Node.js, Express 5, MongoDB (Mongoose), JWT auth, bcrypt, Joi validation
**Frontend:** React (Vite), React Router, Tailwind CSS, Axios
**Deployment:** MongoDB Atlas (database), Render (backend), Vercel (frontend)

## Local development

### Backend
```bash
cd Backend
npm install
cp .env.example .env   # fill in MONGODB_URL and a real JWT_SECRET
npm run dev              # starts on http://localhost:3000 (or your PORT), auto-restarts via nodemon
```

### Frontend
```bash
cd Frontend
npm install
cp .env.example .env   # set VITE_API_BASE_URL to your backend URL
npm run dev              # starts on http://localhost:5173
```

## Deployment

This project is deployed fully on free tiers:

| Piece | Service | Notes |
|---|---|---|
| Database | [MongoDB Atlas](https://mongodb.com/atlas) | Free M0 cluster. Network Access must allow `0.0.0.0/0` since Render's IPs are dynamic. |
| Backend | [Render](https://render.com) | Deployed as a **Web Service** (not Static Site) with Root Directory set to `Backend`, Build Command `npm install`, Start Command `npm start`. Free tier spins down after 15 min of inactivity — first request after idle takes 30–60s to wake up. |
| Frontend | [Vercel](https://vercel.com) | Root Directory set to `Frontend`. Vercel auto-detects Vite. |

### Required environment variables

**Backend (set in Render's Environment tab, not committed):**
```
PORT=3000
MONGODB_URL=<your Atlas connection string, including the database name>
JWT_EXPIRES_IN=2d
JWT_SECRET=<a long random string — generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))">
CLIENT_URL=https://taskloom-two.vercel.app
```
> `CLIENT_URL` must match your frontend's origin **exactly** — no trailing slash. A mismatched trailing slash (e.g. `.../vercel.app/` instead of `.../vercel.app`) silently breaks CORS, since browsers never send a trailing slash in the `Origin` header.

**Frontend (set in Vercel's Environment Variables):**
```
VITE_API_BASE_URL=https://task-loom.onrender.com
```
> Changing an env var on Vercel does **not** auto-redeploy — trigger a manual redeploy afterward.

### Redeploy behavior
Both Render and Vercel are connected directly to this GitHub repo. Every `git push` to `main` triggers an automatic rebuild and redeploy on both — no manual step needed for code changes. Environment variable changes, however, are manual and require a redeploy to take effect.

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
- Never commit a real `.env` file — both `Backend/.gitignore` and `Frontend/.gitignore` exclude it. Use `.env.example` as the template.