# Task & Productivity Manager

A full-stack MERN school project for organizing personal tasks. Create an account to build a private task list, edit or delete tasks, and track what you have completed.

## Features

- Sign up and log in with a username and password. Both forms have a Show/Hide password toggle.
- Create, view, edit, and delete tasks. Use the checkbox to switch a task between **Pending** and **Done**.
- Filter the dashboard by status and search by title within the selected filter.
- Save users and tasks in MongoDB. Each task belongs to the account that created it.
- Protect task pages with React Router and protect the API with JWT authentication.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React, Vite, React Router, CSS, Fetch API |
| Backend | Node.js, Express, CORS middleware |
| Database | MongoDB Atlas, Mongoose |
| Authentication | bcrypt password hashing, JSON Web Tokens via `jsonwebtoken` |

## Run locally

You need Git, Node.js 22.12 or newer, npm, and a MongoDB deployment. Node.js 24 is recommended. The commands below use Windows PowerShell. On macOS or Linux, use `npm` wherever you see `npm.cmd`.

### 1. Clone the repository

```powershell
git clone https://github.com/Mohammed-Lutfi144/TaskManager-Web.git
cd TaskManager-Web
```

### 2. Configure the backend

In MongoDB Atlas, create or open a cluster. Create a database user with read and write access to `task_manager`, add your current IP address to the project’s IP access list, then choose **Connect → Drivers** to copy the connection string. [MongoDB Atlas connection guide](https://www.mongodb.com/docs/atlas/driver-connection/)

Create a file named `.env` inside `backend`. Use the template below and replace the placeholders with your own values. Keep the query parameters from the Atlas connection string and use `task_manager` as the database name in its path.

```dotenv
MONGODB_URI=mongodb+srv://<db-user>:<url-encoded-password>@<cluster-host>/task_manager?retryWrites=true&w=majority
JWT_SECRET=<your-generated-secret>
```

Generate a signing secret with Node.js and paste the output as the value of `JWT_SECRET`.

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Keep `backend/.env` on your machine. It is covered by the repository’s `.gitignore`.

### 3. Start the backend

In a terminal opened at the repository root, run the following commands and leave the terminal open.

```powershell
cd backend
npm.cmd ci
npm.cmd run dev
```

Express listens at `http://localhost:5000` after connecting to MongoDB. Open that URL in your browser and look for `Server is working`.

### 4. Start the frontend

Open a second terminal at the repository root.

```powershell
cd frontend/vite-project
npm.cmd ci
npm.cmd run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`. Sign up, log in, and create your first task. The frontend sends API requests to `http://localhost:5000`.

## Project structure

| Path | Responsibility |
| --- | --- |
| [`backend/server.js`](backend/server.js) | Connects to MongoDB and defines the auth middleware and REST routes. |
| [`backend/models/User.js`](backend/models/User.js) | Defines users with a unique `userName` and a `passwordHash`. |
| [`backend/models/Task.js`](backend/models/Task.js) | Defines tasks with a `title`, `description`, `state`, and `owner` reference to a user. |
| [`frontend/vite-project/src/App.jsx`](frontend/vite-project/src/App.jsx) | Stores the current token and tasks, guards routes, and handles task API requests. |
| [`frontend/vite-project/src/pages/`](frontend/vite-project/src/pages/) | Contains the login, signup, dashboard, create, and edit pages and their styles. |
| [`frontend/vite-project/src/components/`](frontend/vite-project/src/components/) | Contains the shared auth form, task list, and task page header. |

## How it works

1. **Signup.** Express validates the username and password, hashes the password with bcrypt, and saves the user in MongoDB.
2. **Login.** Express compares the submitted password to the stored hash and returns a JWT valid for one hour. React keeps the token in memory.
3. **Task requests.** The frontend sends the token as a Bearer header. Express verifies it and uses its user ID to scope every task query and mutation. New tasks get that user as their owner and start as `pending`.
4. **Dashboard updates.** React updates its task list after the API confirms a change. The search box matches titles without regard to case, and the status filter limits which tasks appear.
5. **Logout and refresh.** Logout clears the token and task list. Refreshing the app also clears the in-memory token, so sign in again to load your saved tasks.

### Frontend routes

| Route | Page | Requires login |
| --- | --- | --- |
| `/` or `/login` | Log in | No |
| `/signup` | Create an account | No |
| `/tasks` | Task dashboard | Yes |
| `/tasks/new` | Create a task | Yes |
| `/tasks/:taskId/edit` | Edit an existing task | Yes |

## API reference

The local API base URL is `http://localhost:5000`. For JSON requests, set `Content-Type: application/json`.

| Method and path | Input | Success |
| --- | --- | --- |
| `GET /` | None | `200` with the text `Server is working` |
| `POST /api/auth/signup` | `userName`, `password` | `201` with the new user ID and username |
| `POST /api/auth/login` | `userName`, `password` | `200` with a `token` and user ID |
| `GET /api/tasks` | Optional `state` and `search` query parameters | `200` with an array of the current user’s tasks |
| `POST /api/tasks` | `title`, `description` | `201` with the saved `task` |
| `PATCH /api/tasks/:id` | `title` and `description` together, or `state` alone | `200` with the updated `task` |
| `DELETE /api/tasks/:id` | MongoDB task `_id` in the URL | `204` with an empty body |

In Postman, log in and copy the `token` from the response. Choose **Bearer Token** under **Authorization** on each `/api/tasks` request and paste that token. The resulting header has this format.

```http
Authorization: Bearer <token>
```

Use a task’s `_id` from `GET /api/tasks` in its update or delete URL. To mark a task complete, send `{"state":"done"}` in the PATCH body. To reopen it, send `{"state":"pending"}`. To edit its text, send `title` and `description` in the same PATCH body.

For example, `GET /api/tasks?state=done&search=report` returns completed tasks whose title contains `report`.

| Status | Meaning |
| --- | --- |
| `400 Bad Request` | Invalid input, task ID, or status filter |
| `401 Unauthorized` | Invalid login credentials or a missing, invalid, or expired task API token |
| `404 Not Found` | The task ID does not identify a task owned by the signed-in account |
| `409 Conflict` | The signup username is already taken |
| `500 Internal Server Error` | The server encountered an unexpected error |

## Verify the project

1. Sign up and log in with a test account. Attempt the same signup again and check for the duplicate-username message.
2. Create two tasks. Edit one, mark it complete, find it with **Done** and a title search, then delete the other.
3. Log out and visit `/tasks/new` directly. The app should redirect you to `/login`.
4. Sign back in. Confirm the edited task is still done and the deleted task is gone.
5. Sign in with a second test account and confirm its dashboard does not show the first account’s tasks.

To check the frontend, run these commands from `frontend/vite-project`.

```powershell
npm.cmd run lint
npm.cmd run build
```

### Troubleshooting

| Symptom | What to check |
| --- | --- |
| The backend reports that `JWT_SECRET` is missing. | Confirm the file is named `backend/.env`, contains `JWT_SECRET`, and the backend command runs from `backend`. |
| The backend reports `Database is not working`. | Check the Atlas connection string, the database user’s credentials and permissions, and the IP access list. |
| Signup or login cannot reach the server. | Confirm that the backend terminal is still running and that `http://localhost:5000` responds. |
| A task request returns `401`. | Log in again and, in Postman, use the new token in the Bearer header. |
