# 🧰 ArachnidVerse — Installation Guide (Local Development)

This guide gets ArachnidVerse running on your own machine from a completely
fresh clone. Follow every step in order.

---

## Prerequisites

Install these before starting:

| Tool | Minimum Version | Check with |
|---|---|---|
| Node.js | 18.x or newer | `node -v` |
| npm | 9.x or newer (ships with Node) | `npm -v` |
| Git | any recent version | `git --version` |
| A MongoDB Atlas account | free tier is enough | — |

---

## Step 1 — Clone the repository

```bash
git clone https://github.com/<your-username>/arachnidverse.git
cd arachnidverse
```

If you received this project as a ZIP instead of a GitHub repo, just extract
it and `cd` into the extracted `arachnidverse` folder.

You should see this top-level structure:

```
arachnidverse/
├── client/      → React frontend (Vite)
├── server/      → Express backend (Node.js + MongoDB)
├── docs/        → Additional documentation
└── README.md
```

---

## Step 2 — Set up the database and environment variables

Follow [`docs/ENV_SETUP.md`](./ENV_SETUP.md) completely before continuing —
you need a working MongoDB Atlas connection string and a JWT secret before
the backend will start successfully.

At minimum, you should end this step with two files created:
- `server/.env`
- `client/.env`

---

## Step 3 — Install and run the backend

Open a terminal:

```bash
cd server
npm install
```

This installs Express, Mongoose, JWT, bcrypt, and all security middleware
listed in `package.json`.

Once installed, start the dev server (auto-restarts on file changes):

```bash
npm run dev
```

You should see in the terminal:

```
✅ MongoDB connected: cluster0-shard-00-00.xxxxx.mongodb.net
🕷️  ArachnidVerse server running in development mode on port 5000
```

Leave this terminal running. Test it by visiting
`http://localhost:5000/api/health` in your browser — you should see:

```json
{ "status": "ok", "timestamp": "2026-06-24T..." }
```

### (Optional) Seed sample data

In a **new** terminal (keep the server running in the first one):

```bash
cd server
npm run seed
```

This creates:
- An admin account: `admin@arachnidverse.com` / `Admin@12345`
- Two sample blog posts

> 🔒 Change the seeded admin password immediately after your first login via
> the Profile page.

---

## Step 4 — Install and run the frontend

Open a **second** terminal (keep the backend running in the first):

```bash
cd client
npm install
npm run dev
```

Vite will print a local URL, typically:

```
  ➜  Local:   http://localhost:5173/
```

Open that URL in your browser. You should see the ArachnidVerse home page
with the hero section "Share Your Stories Across the Multiverse."

---

## Step 5 — Verify everything works end-to-end

1. Click **Join the Web** and register a new account.
2. Click **New Post** and publish a test blog.
3. Open the post and try: liking it, bookmarking it, commenting on it, and
   replying to your own comment to confirm nested threads work.
4. Visit **Profile** to confirm your stats and "My Posts" tab show the new post.
5. If you ran the seed script, log in as the admin account and visit `/admin`
   to confirm the dashboard, users, posts, and comments tables all load.

---

## Common local setup issues

| Symptom | Likely Cause | Fix |
|---|---|---|
| `MongoDB connection error` on backend start | Wrong `MONGO_URI`, wrong password, or your IP isn't whitelisted in Atlas | Re-check `docs/ENV_SETUP.md` Step 1, especially Network Access |
| Frontend shows network errors / "Something went wrong" toasts | Backend isn't running, or `VITE_API_URL` doesn't match the backend port | Confirm backend terminal shows it's running on port 5000, and `client/.env` points to `http://localhost:5000/api` |
| `EADDRINUSE` error on backend start | Port 5000 already used by another process | Change `PORT` in `server/.env`, or stop the other process |
| CORS errors in the browser console | `CLIENT_URL` in `server/.env` doesn't match the frontend's actual URL | Make sure `CLIENT_URL=http://localhost:5173` exactly (no trailing slash) |
| Login works but "Not authorized" errors appear everywhere | JWT secret mismatch after changing `.env` | Restart the backend server after editing `.env` (env vars are only read on boot) |

---

## NPM scripts reference

### `server/package.json`
| Script | Purpose |
|---|---|
| `npm run dev` | Start backend with nodemon (auto-restart on changes) |
| `npm start` | Start backend normally (used in production) |
| `npm run seed` | Seed an admin user + sample posts |

### `client/package.json`
| Script | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server with hot module reload |
| `npm run build` | Build a production-ready bundle into `client/dist` |
| `npm run preview` | Preview the production build locally |

Once local development is working, proceed to
[`docs/DEPLOYMENT.md`](./DEPLOYMENT.md) to ship ArachnidVerse to Vercel,
Render, and MongoDB Atlas.
