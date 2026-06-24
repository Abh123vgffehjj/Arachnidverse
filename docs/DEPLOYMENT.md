# 🚀 ArachnidVerse — Deployment Guide

This guide deploys ArachnidVerse with:
- **Database** → MongoDB Atlas
- **Backend** → Render
- **Frontend** → Vercel

Follow the steps **in order** — the frontend needs the backend's live URL,
and the backend needs to know the frontend's live URL for CORS.

---

## Step 0 — Push your code to GitHub

1. Create a new repository on [github.com/new](https://github.com/new), e.g. `arachnidverse`.
2. From the project root:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ArachnidVerse"
   git branch -M main
   git remote add origin https://github.com/<your-username>/arachnidverse.git
   git push -u origin main
   ```

---

## Step 1 — Database: MongoDB Atlas

Already covered in detail in [`ENV_SETUP.md`](./ENV_SETUP.md). At the end of
that process you should have a working `MONGO_URI` connection string. Keep it
handy for Step 2.

Make sure **Network Access** includes `0.0.0.0/0` so Render can connect.

---

## Step 2 — Backend: Render

1. Go to [render.com](https://render.com) and sign in (GitHub login is easiest).
2. Click **New +** → **Web Service**.
3. Connect your GitHub account and select the `arachnidverse` repository.
4. Configure the service:
   | Setting | Value |
   |---|---|
   | Name | `arachnidverse-api` (or any name) |
   | Region | Closest to your users |
   | Branch | `main` |
   | Root Directory | `server` |
   | Runtime | `Node` |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Instance Type | `Free` (or any paid tier) |
5. Under **Environment Variables**, click **Add Environment Variable** and add each of the following (values from your `.env`):
   - `NODE_ENV` = `production`
   - `MONGO_URI` = `<your Atlas connection string>`
   - `JWT_SECRET` = `<your generated secret>`
   - `JWT_EXPIRES_IN` = `30d`
   - `CLIENT_URL` = `http://localhost:5173` (you'll update this in Step 4 once you know your real Vercel URL)
   - `PORT` is set automatically by Render — you don't need to add it.
6. Click **Create Web Service**. Render will install dependencies and start the server.
7. Once deployed, Render gives you a URL like:
   ```
   https://arachnidverse-api.onrender.com
   ```
8. Test it by visiting `https://arachnidverse-api.onrender.com/api/health` in your browser — you should see `{ "status": "ok", ... }`.

> 💡 Free Render web services spin down after periods of inactivity and take
> ~30–60 seconds to "wake up" on the next request. This is normal for the
> free tier and not a bug in the app.

### (Optional) Seed initial data on Render

You can run the seed script once via Render's **Shell** tab (under your
service) by running:
```bash
npm run seed
```
This creates an admin account (`admin@arachnidverse.com` / `Admin@12345`) and
two sample posts. **Change the admin password immediately after first login.**

---

## Step 3 — Frontend: Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (GitHub login is easiest).
2. Click **Add New...** → **Project**.
3. Import the same `arachnidverse` GitHub repository.
4. Configure the project:
   | Setting | Value |
   |---|---|
   | Framework Preset | `Vite` |
   | Root Directory | `client` |
   | Build Command | `npm run build` (auto-filled) |
   | Output Directory | `dist` (auto-filled) |
5. Under **Environment Variables**, add:
   - `VITE_API_URL` = `https://arachnidverse-api.onrender.com/api` (use **your** Render URL from Step 2, with `/api` appended)
6. Click **Deploy**.
7. Once finished, Vercel gives you a URL like:
   ```
   https://arachnidverse.vercel.app
   ```

---

## Step 4 — Connect the two: update CORS

Now that you know your real Vercel URL, go back to Render:

1. Open your `arachnidverse-api` service → **Environment**.
2. Edit `CLIENT_URL` and set it to your actual Vercel URL, e.g.
   `https://arachnidverse.vercel.app` (no trailing slash).
3. Save — Render will automatically redeploy with the new value.

---

## Step 5 — Final verification checklist

- [ ] Visit your Vercel URL — the Home page loads with hero section and styling
- [ ] Register a new account — should redirect to home and show your name in the navbar
- [ ] Create a post via **New Post** — should appear in **Blogs** and on **Home → Latest Posts**
- [ ] Like and bookmark a post — counts update instantly
- [ ] Comment and reply on a post — nested threads render correctly
- [ ] Open the notification bell after liking your own test scenario between two accounts
- [ ] Log in as the seeded admin (or promote a user to `admin` directly in MongoDB Atlas's collection browser) and visit `/admin` — dashboard, users, posts, and comments tables load

### Promoting a user to admin manually (if you didn't use the seed script)

1. In MongoDB Atlas, go to **Database → Browse Collections**.
2. Open the `arachnidverse.users` collection.
3. Find your user document and edit the `role` field from `"user"` to `"admin"`.
4. Log out and log back in on the site so a fresh token/profile is fetched.

---

## Redeploying after code changes

Both Render and Vercel are connected to your GitHub repo with auto-deploy
enabled by default — simply `git push` to `main` and both platforms will
rebuild and redeploy automatically.

```bash
git add .
git commit -m "Update: describe your change"
git push
```

---

## Custom domains (optional)

- **Vercel:** Project → Settings → Domains → add your domain and follow the DNS instructions shown.
- **Render:** Service → Settings → Custom Domain → add your domain and follow the DNS instructions shown.

If you use a custom domain for the frontend, remember to update `CLIENT_URL`
on Render to match it exactly (including `https://`).
