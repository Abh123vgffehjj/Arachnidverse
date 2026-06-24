# 🔐 ArachnidVerse — Environment Setup Guide

This guide walks through every environment variable required to run
ArachnidVerse, explaining exactly where to get each value.

---

## 1. Backend (`server/.env`)

Copy the template first:

```bash
cd server
cp .env.example .env
```

Then fill in each variable:

| Variable | Required | How to get it | Example |
|---|---|---|---|
| `PORT` | No (defaults to 5000) | Any free local port | `5000` |
| `NODE_ENV` | Yes | `development` locally, `production` when deployed | `development` |
| `MONGO_URI` | Yes | From MongoDB Atlas (see steps below) | `mongodb+srv://user:pass@cluster0.mongodb.net/arachnidverse` |
| `JWT_SECRET` | Yes | A long random string you generate yourself | see step 3 below |
| `JWT_EXPIRES_IN` | No (defaults to `30d`) | Any valid JWT duration string | `30d`, `7d`, `12h` |
| `CLIENT_URL` | Yes | The URL of your deployed (or local) frontend, used for CORS | `http://localhost:5173` |

### Step 1 — Create a MongoDB Atlas cluster and get `MONGO_URI`

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and sign up or log in.
2. Click **"Build a Database"** → choose the **Free (M0)** tier.
3. Pick any cloud provider/region close to you → click **Create**.
4. Under **Security → Database Access**, click **Add New Database User**:
   - Username: e.g. `arachnidverse_admin`
   - Password: click **Autogenerate Secure Password** and **save it somewhere safe**.
   - Built-in role: `Read and write to any database`.
5. Under **Security → Network Access**, click **Add IP Address**:
   - For local development, click **Add Current IP Address**.
   - For Render deployment, also add `0.0.0.0/0` ("Allow access from anywhere") — Render's IPs are dynamic, so this is required unless you use Atlas's private networking feature.
6. Go to **Database → Connect** on your cluster → choose **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
7. Replace `<username>` and `<password>` with the credentials from step 4, and add your database name right after `.net/`:
   ```
   mongodb+srv://arachnidverse_admin:YourPassword@cluster0.xxxxx.mongodb.net/arachnidverse?retryWrites=true&w=majority
   ```
8. Paste this as your `MONGO_URI`.

> ⚠️ If your password contains special characters (`@`, `#`, `%`, etc.), URL-encode them, or regenerate a password using only letters and numbers to avoid connection string parsing errors.

### Step 2 — Set `CLIENT_URL`

- Local development: `http://localhost:5173` (Vite's default dev server port).
- Production: the exact Vercel URL of your deployed frontend, e.g. `https://arachnidverse.vercel.app` (no trailing slash).

### Step 3 — Generate a strong `JWT_SECRET`

Run this in any terminal with Node.js installed:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the long hex string it prints and paste it as `JWT_SECRET`. Never reuse
a secret across projects, and never commit it to version control.

### Final `server/.env` example

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://arachnidverse_admin:YourPassword@cluster0.xxxxx.mongodb.net/arachnidverse?retryWrites=true&w=majority
JWT_SECRET=9f3e1b9c8a2d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f
JWT_EXPIRES_IN=30d
CLIENT_URL=http://localhost:5173
```

---

## 2. Frontend (`client/.env`)

Copy the template first:

```bash
cd client
cp .env.example .env
```

| Variable | Required | Description | Example |
|---|---|---|---|
| `VITE_API_URL` | Yes | Base URL of your backend API (no trailing slash, includes `/api`) | `http://localhost:5000/api` |

### Local development
```env
VITE_API_URL=http://localhost:5000/api
```

### Production (after deploying the backend to Render)
```env
VITE_API_URL=https://arachnidverse-api.onrender.com/api
```

> Vite only exposes variables prefixed with `VITE_` to client-side code, and
> they are baked in at **build time** — if you change `VITE_API_URL` after
> deploying, you must trigger a new Vercel build for it to take effect.

---

## 3. Quick checklist

- [ ] MongoDB Atlas cluster created, user created, IP access configured
- [ ] `server/.env` created from `.env.example` and filled in
- [ ] `JWT_SECRET` generated with the Node.js one-liner above
- [ ] `client/.env` created from `.env.example` and filled in
- [ ] `.env` files are **not** committed to Git (already covered by `.gitignore`)
