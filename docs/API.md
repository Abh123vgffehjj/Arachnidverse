# 📡 ArachnidVerse — API Documentation

Base URL (local development): `http://localhost:5000/api`
Base URL (production): `https://<your-render-service>.onrender.com/api`

All request/response bodies are JSON. Protected routes require an
`Authorization: Bearer <token>` header containing a valid JWT obtained from
`/auth/login` or `/auth/register`.

---

## Table of Contents

1. [Authentication](#1-authentication)
2. [Posts](#2-posts)
3. [Comments](#3-comments)
4. [Notifications](#4-notifications)
5. [Admin](#5-admin)
6. [Error Format](#6-error-format)
7. [Status Codes Used](#7-status-codes-used)

---

## 1. Authentication

### `POST /auth/register`
Create a new account.

**Access:** Public
**Body:**
```json
{
  "name": "Peter Parker",
  "email": "peter@example.com",
  "password": "minimum6chars"
}
```
**Response `201`:**
```json
{
  "_id": "...",
  "name": "Peter Parker",
  "email": "peter@example.com",
  "avatar": "https://api.dicebear.com/...",
  "role": "user",
  "token": "eyJhbGciOi..."
}
```

### `POST /auth/login`
**Access:** Public
**Body:** `{ "email": "...", "password": "..." }`
**Response `200`:** Same shape as register response.

### `GET /auth/profile`
Get the logged-in user's full profile, including stats.
**Access:** Private
**Response `200`:**
```json
{
  "_id": "...", "name": "...", "email": "...", "bio": "...",
  "avatar": "...", "role": "user", "bookmarks": [...],
  "stats": {
    "totalPosts": 4, "totalComments": 12,
    "totalLikesReceived": 30, "totalBookmarks": 2
  }
}
```

### `PUT /auth/profile`
Update name, bio, and/or avatar.
**Access:** Private
**Body:** `{ "name": "...", "bio": "...", "avatar": "..." }` (all optional)

### `PUT /auth/change-password`
**Access:** Private
**Body:** `{ "currentPassword": "...", "newPassword": "..." }`

---

## 2. Posts

### `GET /posts`
List/search/filter/sort posts (paginated).
**Access:** Public
**Query params:** `search`, `category`, `sort` (`latest|oldest|mostLiked|mostDiscussed`), `page`, `limit`
**Response `200`:** `{ posts: [...], page, pages, total }`

### `GET /posts/trending`
"Spider Sense Trending" feed.
Formula: `Trending Score = (5 × Likes) + (3 × Comments) + (2 × Comment Likes)`
**Access:** Public
**Query params:** `limit` (default 6)

### `GET /posts/:slug`
Get a single post by its slug. Increments the view counter.
**Access:** Public

### `GET /posts/id/:id`
Get a single post by its MongoDB ID — used internally to pre-fill the edit form.
**Access:** Private (post owner or admin)

### `POST /posts`
Create a new post.
**Access:** Private
**Body:**
```json
{
  "title": "My First Post",
  "content": "Full article text...",
  "category": "Technology",
  "coverImage": "https://example.com/cover.jpg"
}
```

### `PUT /posts/:id`
Update a post. Only the author or an admin may edit.
**Access:** Private
**Body:** Any of `title`, `content`, `category`, `coverImage`.

### `DELETE /posts/:id`
Delete a post (and its comments/notifications). Only the author or an admin.
**Access:** Private

### `POST /posts/:id/toggle-like`
Like the post if not already liked; unlike if already liked.
**Access:** Private
**Response `200`:** `{ likesCount: 5, liked: true }`

### `POST /posts/:id/bookmark`
Toggle bookmark/save state for the logged-in user.
**Access:** Private
**Response `200`:** `{ bookmarked: true, bookmarks: [...] }`

---

## 3. Comments

### `GET /comments/post/:postId`
Get all comments for a post as a nested reply tree.
**Access:** Public

### `GET /comments/mine`
Get every comment written by the logged-in user (for the Profile "My Comments" tab).
**Access:** Private

### `POST /comments`
Create a top-level comment.
**Access:** Private
**Body:** `{ "postId": "...", "text": "..." }`

### `POST /comments/reply`
Reply to a comment OR to another reply (unlimited nesting).
**Access:** Private
**Body:** `{ "postId": "...", "parentCommentId": "...", "text": "..." }`

### `PUT /comments/:id`
Edit a comment. Owner only.
**Access:** Private
**Body:** `{ "text": "..." }`

### `DELETE /comments/:id`
Delete a comment and all of its nested replies. Owner or admin.
**Access:** Private

### `POST /comments/:id/toggle-like`
Like/unlike a comment.
**Access:** Private
**Response `200`:** `{ likesCount: 2, liked: true }`

---

## 4. Notifications

### `GET /notifications`
Get the 50 most recent notifications for the logged-in user, plus unread count.
**Access:** Private
**Response `200`:** `{ notifications: [...], unreadCount: 3 }`

### `PUT /notifications/:id/read`
Mark a single notification as read.
**Access:** Private

### `PUT /notifications/read-all`
Mark all notifications as read.
**Access:** Private

---

## 5. Admin

All routes below require the requester to be authenticated **and** have
`role: "admin"`.

### `GET /admin/dashboard`
Returns `{ totalUsers, totalPosts, totalComments, activeUsers, recentPosts, trendingPosts }`.

### `GET /admin/users`
List every user (including banned status).

### `GET /admin/posts`
List every post with full author details.

### `GET /admin/comments`
List every comment with user and post details.

### `DELETE /admin/posts/:id`
Force-delete any post.

### `DELETE /admin/comments/:id`
Force-delete any comment (and its replies).

### `PUT /admin/users/:id/ban`
Toggle a user's banned status. Cannot be used on other admins.

---

## 6. Error Format

All errors follow this shape:
```json
{
  "message": "Human-readable error description",
  "stack": "Only present when NODE_ENV !== production"
}
```

## 7. Status Codes Used

| Code | Meaning |
|------|---------|
| 200  | Success |
| 201  | Resource created |
| 400  | Bad request / validation error |
| 401  | Not authenticated / invalid credentials |
| 403  | Authenticated but not authorized (wrong role/owner) |
| 404  | Resource not found |
| 429  | Rate limit exceeded |
| 500  | Server error |
