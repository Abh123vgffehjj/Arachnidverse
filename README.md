<div align="center">

# 🕸️ ArachnidVerse

### Share Your Stories Across the Multiverse

**Create • Publish • Connect**

A full-stack, comic-book-inspired community blogging platform built with the
MERN stack (MongoDB, Express, React, Node.js) — featuring authentication,
threaded comments, likes, bookmarks, real-time-style notifications, a
trending engine, and a full admin dashboard.

*An original creative work. Not affiliated with, derived from, or endorsed by
Marvel, Sony Pictures, or any existing comic/film franchise. All character
names, copy, and visual design are original to this project.*

</div>

---

## 📑 Table of Contents

1. [Overview](#-overview)
2. [Features](#-features)
3. [Tech Stack](#-tech-stack)
4. [Project / Folder Structure](#-project--folder-structure)
5. [Prerequisites](#-prerequisites)
6. [Step-by-Step Setup Guide](#-step-by-step-setup-guide)
   - [Step 1: Clone the repository](#step-1-clone-the-repository)
   - [Step 2: Create a MongoDB Atlas database](#step-2-create-a-mongodb-atlas-database)
   - [Step 3: Configure the backend](#step-3-configure-the-backend)
   - [Step 4: Run the backend server](#step-4-run-the-backend-server)
   - [Step 5: Seed sample data (optional)](#step-5-seed-sample-data-optional)
   - [Step 6: Configure the frontend](#step-6-configure-the-frontend)
   - [Step 7: Run the frontend app](#step-7-run-the-frontend-app)
   - [Step 8: Verify everything works](#step-8-verify-everything-works)
   - [Step 9: Promote yourself to admin (optional)](#step-9-promote-yourself-to-admin-optional)
7. [Environment Variables Reference](#-environment-variables-reference)
8. [The "Spider Sense Trending" Algorithm](#-the-spider-sense-trending-algorithm)
9. [API Overview](#-api-overview)
10. [Deployment (Step-by-Step Summary)](#-deployment-step-by-step-summary)
11. [Security Practices Implemented](#-security-practices-implemented)
12. [NPM Scripts Reference](#-npm-scripts-reference)
13. [Troubleshooting](#-troubleshooting)
14. [Design System](#-design-system)
15. [Roadmap Ideas](#-roadmap-ideas)
16. [Contributing](#-contributing)
17. [License](#-license)

---

## 🌌 Overview

ArachnidVerse is a community blogging platform where users can register,
publish articles across categories like Technology, AI, Programming, and
Career, and engage with each other through likes, bookmarks, and unlimited-depth
threaded comment discussions. It includes a real notification system, a
trending-posts algorithm ("Spider Sense Trending"), and a full admin
dashboard for community moderation.

The entire UI follows an original comic-book-inspired visual language —
glassmorphism cards, comic-panel borders, web-pattern backgrounds, and
Framer Motion animations — built entirely with custom colors and SVG/CSS,
with **no copyrighted characters, logos, or media** used anywhere.

---

## ✨ Features

### Authentication
- Register / Login / Logout
- Update profile (name, bio, avatar)
- Change password
- JWT-based stateless authentication with bcrypt password hashing
- Protected routes (frontend) + protected middleware (backend)
- Role-based authorization (`user` / `admin`)

### Blogging
- Create / Edit / Delete posts
- Rich post fields: title, slug, content, category, cover image, author, read time, likes, views, comment count
- Search posts (MongoDB text index on title + content)
- Filter by category
- Sort by latest, oldest, most liked, most discussed
- Pagination

### Categories
Technology · AI · Programming · Web Development · Mobile Development · Career · Education · General

### Engagement
- Like / Unlike posts and comments
- Bookmark / Unbookmark posts
- Threaded comments with **unlimited nesting depth** (`Comment ↳ Reply ↳ Reply ↳ Reply...`)
- Edit / Delete your own comments (cascades to delete child replies)
- View counts and estimated read time

### Notifications
Real users are notified when someone:
- Likes their blog post
- Comments on their blog post
- Replies to their comment
- Likes their comment

A notification bell with unread badge and dropdown is in the navbar at all times.

### "Spider Sense Trending"
A weighted scoring system surfaces the community's best content (see [formula](#-the-spider-sense-trending-algorithm) below), shown on the homepage and in the admin dashboard.

### Admin Dashboard
- Platform-wide statistics: total users, posts, comments, active users (7-day window)
- View / manage all users — ban or unban any non-admin account
- View / delete any post or comment, regardless of author
- Trending and recent-activity views

### UI/UX
- Fully responsive (mobile, tablet, desktop)
- Comic-panel card borders, glassmorphism panels, animated web-pattern backgrounds
- Framer Motion page/element transitions
- Toast notifications for every action (success and error states)

---

## 🛠️ Tech Stack

**Frontend**
- React 18 (Vite)
- React Router DOM v6
- Tailwind CSS
- Axios
- React Icons
- Framer Motion
- React Hot Toast

**Backend**
- Node.js + Express.js
- MongoDB Atlas + Mongoose
- JWT (`jsonwebtoken`) + `bcryptjs`
- Security middleware: `helmet`, `cors`, `express-rate-limit`, `express-mongo-sanitize`, `xss-clean`

**Deployment**
- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas

**Version Control**
- Git + GitHub

---

## 📂 Project / Folder Structure

```
arachnidverse/
├── client/                      # React (Vite) frontend
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/
│   │   ├── components/          # Reusable UI components
│   │   ├── context/              # AuthContext, NotificationContext
│   │   ├── hooks/                 # useAuth re-export hook
│   │   ├── layouts/               # MainLayout, AdminLayout
│   │   ├── pages/                  # Route-level pages
│   │   ├── services/                # Axios API call modules
│   │   ├── utils/                    # timeAgo, etc.
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                      # Express backend
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/               # Route handler logic
│   ├── middleware/                # auth, role, error handling
│   ├── models/                    # Mongoose schemas
│   ├── routes/                    # Express routers
│   ├── utils/                     # token, slug, trending, seed helpers
│   ├── .env.example
│   ├── package.json
│   └── server.js                  # App entrypoint
│
├── docs/
│   ├── INSTALLATION.md            # Detailed local setup guide
│   ├── ENV_SETUP.md               # Environment variable walkthrough
│   ├── API.md                     # Full API reference
│   └── DEPLOYMENT.md              # Vercel / Render / Atlas deployment guide
│
├── .gitignore
└── README.md                    # ← you are here
```

---

## ✅ Prerequisites

Before you begin, install/obtain the following:

1. **Node.js** v18 or newer — [nodejs.org](https://nodejs.org)
2. **npm** v9+ (comes bundled with Node.js)
3. **Git** — [git-scm.com](https://git-scm.com)
4. A free **MongoDB Atlas** account — [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
5. (For deployment only) Free accounts on **Vercel** and **Render**

Verify your tools are installed correctly:

```bash
node -v     # should print v18.x.x or higher
npm -v      # should print 9.x.x or higher
git --version
```

---

## 🪜 Step-by-Step Setup Guide

Follow these steps **in order**. Each step builds on the previous one.

### Step 1: Clone the repository

```bash
git clone https://github.com/<your-username>/arachnidverse.git
cd arachnidverse
```

You should now see the `client/`, `server/`, and `docs/` folders described above.

---

### Step 2: Create a MongoDB Atlas database

1. Sign up / log in at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
2. Click **Build a Database** → select the **Free (M0)** shared cluster.
3. Choose any cloud provider and the region nearest you → click **Create Deployment**.
4. When prompted to create a database user, set:
   - **Username**: e.g. `arachnidverse_admin`
   - **Password**: click **Autogenerate Secure Password** and copy it somewhere safe immediately.
5. Under **Network Access** (left sidebar), click **Add IP Address**:
   - Click **Add Current IP Address** for local development.
   - You will add `0.0.0.0/0` later when deploying to Render (see [Deployment](#-deployment-step-by-step-summary)).
6. Go to **Database → Connect** on your new cluster, choose the **Drivers** option, and copy the connection string. It will look like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
7. Substitute your real username/password, and insert a database name (e.g. `arachnidverse`) right after `.net/`:
   ```
   mongodb+srv://arachnidverse_admin:YourPassword@cluster0.xxxxx.mongodb.net/arachnidverse?retryWrites=true&w=majority
   ```
8. **Keep this string handy** — you'll paste it into `server/.env` in the next step.

> Full details and troubleshooting for this step live in [`docs/ENV_SETUP.md`](docs/ENV_SETUP.md).

---

### Step 3: Configure the backend

1. Navigate to the server folder and install dependencies:
   ```bash
   cd server
   npm install
   ```
2. Create your environment file from the provided template:
   ```bash
   cp .env.example .env
   ```
3. Generate a strong JWT secret:
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
   Copy the printed string.
4. Open `server/.env` in your editor and fill in every value:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb+srv://arachnidverse_admin:YourPassword@cluster0.xxxxx.mongodb.net/arachnidverse?retryWrites=true&w=majority
   JWT_SECRET=<paste the long random string from step 3>
   JWT_EXPIRES_IN=30d
   CLIENT_URL=http://localhost:5173
   ```
5. Save the file.

---

### Step 4: Run the backend server

From inside the `server/` folder:

```bash
npm run dev
```

Expected output:

```
✅ MongoDB connected: cluster0-shard-00-00.xxxxx.mongodb.net
🕷️  ArachnidVerse server running in development mode on port 5000
```

Leave this terminal window open and running. Confirm it works by opening
`http://localhost:5000/api/health` in your browser — you should see:

```json
{ "status": "ok", "timestamp": "2026-06-24T12:00:00.000Z" }
```

If you see a MongoDB connection error instead, double-check Step 2 — most
issues are an incorrect password or a missing IP allowlist entry in Atlas.

---

### Step 5: Seed sample data (optional)

Open a **second terminal** (keep the backend running in the first one):

```bash
cd server
npm run seed
```

This will print:

```
✅ Admin user created: admin@arachnidverse.com (password: Admin@12345)
✅ Seeded post: Welcome to ArachnidVerse
✅ Seeded post: Getting Started with React and Tailwind CSS
🕸  Seeding complete.
```

> 🔒 **Important:** log in with this account and change the password
> immediately via the Profile page — `Admin@12345` is a placeholder, not a
> secure password for any real deployment.

---

### Step 6: Configure the frontend

Open a **third terminal** (or reuse the second one once seeding finishes):

```bash
cd client
npm install
cp .env.example .env
```

Open `client/.env` and confirm it points at your local backend:

```env
VITE_API_URL=http://localhost:5000/api
```

---

### Step 7: Run the frontend app

From inside the `client/` folder:

```bash
npm run dev
```

Expected output:

```
  VITE v5.x.x  ready in 400 ms

  ➜  Local:   http://localhost:5173/
```

Open `http://localhost:5173` in your browser. You should see the
ArachnidVerse homepage with the animated hero section.

---

### Step 8: Verify everything works

Walk through this checklist in the browser:

1. ✅ Click **Join the Web** → register a new account → you're redirected to the homepage, logged in, with your name in the navbar.
2. ✅ Click **New Post** → fill in a title, category, and content → click **Launch Across Dimensions** → you land on your new post's page.
3. ✅ On the post, click the **like (heart)** button → the count increments and the button turns red.
4. ✅ Click **Save** (bookmark) → a toast confirms it was bookmarked.
5. ✅ Scroll to **🕸 Multiverse Discussions** → post a comment → it appears immediately.
6. ✅ Click **Reply** on your own comment → post a reply → confirm it nests visually under the original comment.
7. ✅ Go to **Profile** → confirm your post appears under **My Posts**, your comment appears under **My Comments**, and stats update.
8. ✅ Go to **Blogs** → try the search box and the category/sort dropdowns.
9. ✅ Go to **Home** → confirm your post appears under **Spider Sense Trending** or **Latest Posts**.

If every step above works, your local environment is fully functional. 🎉

---

### Step 9: Promote yourself to admin (optional)

If you didn't run the seed script (Step 5), you can manually grant admin
access to any account:

1. In MongoDB Atlas, open **Database → Browse Collections**.
2. Expand your database (e.g. `arachnidverse`) → open the `users` collection.
3. Find your user document (search by email) → click **Edit**.
4. Change the `role` field from `"user"` to `"admin"` → click **Update**.
5. Back in the app, log out and log back in (so a fresh profile with the new role is loaded).
6. A new **Admin** link now appears in the navbar → click it to open the dashboard at `/admin`.

---

## 🔑 Environment Variables Reference

### `server/.env`

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the Express server listens on | `5000` |
| `NODE_ENV` | `development` or `production` | `development` |
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster0.../arachnidverse` |
| `JWT_SECRET` | Secret used to sign/verify JWTs | long random hex string |
| `JWT_EXPIRES_IN` | JWT lifetime | `30d` |
| `CLIENT_URL` | Frontend origin, used for CORS | `http://localhost:5173` |

### `client/.env`

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:5000/api` |

Full walkthrough with screenshots-style instructions: [`docs/ENV_SETUP.md`](docs/ENV_SETUP.md)

---

## 🕸️ The "Spider Sense Trending" Algorithm

Posts are ranked using a weighted engagement score:

```
Trending Score = (5 × Blog Likes) + (3 × Comments) + (2 × Comment Likes)
```

This rewards posts that generate genuine back-and-forth conversation (a
comment is worth more than a passive like), while comment likes provide a
secondary signal of discussion quality. The top-scoring posts power the
**Spider Sense Trending** section on the homepage and the trending widget in
the admin dashboard.

---

## 📡 API Overview

The backend exposes a REST API under `/api`. Full request/response examples
for every endpoint are documented in [`docs/API.md`](docs/API.md).

| Resource | Base path | Highlights |
|---|---|---|
| Auth | `/api/auth` | register, login, profile, change-password |
| Posts | `/api/posts` | CRUD, search/filter/sort, trending, like, bookmark |
| Comments | `/api/comments` | CRUD, threaded replies, like, "my comments" |
| Notifications | `/api/notifications` | list, mark-as-read |
| Admin | `/api/admin` | dashboard stats, manage users/posts/comments, ban |

---

## 🚀 Deployment (Step-by-Step Summary)

Full details with screenshots-style click paths: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md). Quick summary:

1. **Push to GitHub** — `git init && git add . && git commit -m "Initial commit" && git push`
2. **Database** — your MongoDB Atlas cluster from Step 2 above; add `0.0.0.0/0` to Network Access so Render can connect.
3. **Backend → Render** — New Web Service → Root Directory `server` → Build `npm install` → Start `npm start` → add all `server/.env` variables under Render's Environment tab.
4. **Frontend → Vercel** — New Project → Root Directory `client` → Framework `Vite` → add `VITE_API_URL` pointing at your Render URL + `/api`.
5. **Reconnect CORS** — once you know your real Vercel URL, update `CLIENT_URL` on Render to match it exactly, then redeploy.
6. **Verify** — repeat the [Step 8 checklist](#step-8-verify-everything-works) above against your live URLs.

---

## 🛡️ Security Practices Implemented

- Passwords hashed with `bcryptjs` (12 salt rounds), never returned in API responses
- Stateless authentication via signed JWTs with configurable expiry
- `helmet` for secure HTTP headers
- `cors` configured to only allow the known frontend origin
- `express-rate-limit` to mitigate brute-force / abuse (300 req / 15 min per IP on `/api`)
- `express-mongo-sanitize` to strip NoSQL injection operators (`$`, `.`) from input
- `xss-clean` to sanitize HTML/JS injection in user-submitted text
- Role-based authorization middleware (`admin`-only routes)
- Ownership checks on every edit/delete action (post author / comment author / admin)
- Ban enforcement at the authentication middleware level (banned users are blocked from all protected routes)
- Environment secrets never committed to Git (`.gitignore` covers all `.env` files)

---

## 📜 NPM Scripts Reference

### Backend (`server/`)
| Command | Description |
|---|---|
| `npm install` | Install backend dependencies |
| `npm run dev` | Start with nodemon (auto-restart on save) |
| `npm start` | Start in production mode |
| `npm run seed` | Create an admin account + sample posts |

### Frontend (`client/`)
| Command | Description |
|---|---|
| `npm install` | Install frontend dependencies |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build production bundle to `client/dist` |
| `npm run preview` | Preview the production build locally |

---

## 🩹 Troubleshooting

| Problem | Solution |
|---|---|
| `MongoDB connection error` | Re-check `MONGO_URI`, password, and Atlas Network Access allowlist |
| CORS errors in browser console | Ensure `CLIENT_URL` (server) exactly matches the frontend origin, no trailing slash |
| `401 Not authorized` after working fine before | Backend restarted with a different `JWT_SECRET` — re-login to get a new token |
| Frontend can't reach backend | Confirm `VITE_API_URL` in `client/.env` matches where the backend is actually running, then restart `npm run dev` |
| Posts/images not loading | Default avatars/cover images use the free DiceBear API — if it's unreachable, swap `coverImage`/`avatar` URLs for your own hosted images |
| Render free instance feels slow on first request | Expected — free instances spin down when idle and take ~30–60s to wake up |

More setup-specific troubleshooting: [`docs/INSTALLATION.md`](docs/INSTALLATION.md)

---

## 🎨 Design System

| Token | Hex | Usage |
|---|---|---|
| Primary | `#C1121F` | CTAs, like-active state, danger actions |
| Secondary | `#003049` | Category badges, panel accents |
| Accent | `#FCA311` | Links, highlights, active tab indicators |
| Background | `#0B132B` | App background |
| Text | `#FFFFFF` | Primary text color |

Visual language: glassmorphism cards (`.glass-card`), comic-panel borders
with offset drop shadows (`.comic-panel`), a custom "Bangers"-style display
font for headings (`.comic-heading`), and a subtle dotted/radial web-pattern
background — all implemented with original CSS/SVG, no external imagery.

---

## 🗺️ Roadmap Ideas

These are natural next steps beyond the current feature set:

- Image upload (e.g. via Cloudinary) instead of cover-image URLs
- Email verification and password-reset flows
- Real-time notifications via WebSockets instead of polling
- Rich text / Markdown editor for post content
- Follow system between users
- Full-text search highlighting and fuzzy matching

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "Add: description of your change"`
4. Push to your fork: `git push origin feature/your-feature-name`
5. Open a Pull Request describing what you changed and why

Please keep new backend logic inside `controllers/`, new routes registered in
`routes/`, and new reusable UI inside `components/` to match the existing
architecture.

---

## 📄 License

This project is provided as an original, open template for educational and
personal use. Replace this section with your preferred license (e.g. MIT)
before publishing publicly.

---

<div align="center">

🕸️ **ArachnidVerse** — Create • Publish • Connect

</div>
