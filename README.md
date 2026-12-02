# EduSync

An academic collaboration demo built with React, Express and SQLite. It includes role-based accounts, sample campus data, resource uploads, bookmarks, an HTML/CSS/JavaScript playground, scored quizzes, a study assistant in free demo mode, announcements, discussions, a planner, profile settings and an admin console.

## Run locally

Requires Node.js 22 or newer (the app uses Node's built-in `node:sqlite`). In this folder:

```sh
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The Express API listens on port 3001. For a production build, run `npm run build` then `npm start` and open [http://localhost:3001](http://localhost:3001).

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Student | `student@edusync.edu` | `demo1234` |
| Faculty | `faculty@edusync.edu` | `demo1234` |
| Admin | `admin@edusync.edu` | `admin1234` |

New students and faculty can register from the sign-in page. Passwords are hashed with bcrypt. Uploaded files are limited to supported document/image types and 10 MB. SQLite data is stored in `server/data/edusync.sqlite`; uploaded files are in `server/uploads/`.

## Notes

EduBot answers from a built-in study guide and requires no API key. The coding playground runs its preview in a sandboxed iframe. Sample resources are seeded as library entries; upload an attachment to provide a real download. This is a local demo app: sessions are kept in memory and reset when the server restarts. For public deployment, configure HTTPS, persistent session storage, rate limits, and backups.
