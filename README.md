# 📝 Notes App

A simple full-stack Notes app built for learning how to host a Node.js + React app.

**Stack:** Express.js · React (Vite) · MongoDB Atlas

---

## Prerequisites

- Node.js 18+
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account with a cluster

---

## Setup

### 1. Install dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and fill in your MongoDB Atlas connection string:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/notesapp
```

### 3. Build the React app and copy to server

```bash
cd server
npm run build:client
```

This builds the React app and copies the output to `server/public/`.

### 4. Start the server

```bash
cd server
npm start
```

Visit **http://localhost:5000** — you'll see the React app served by Express.

---

## Development (with hot reload)

Run both servers separately:

```bash
# Terminal 1 — Express server
cd server && npm run dev

# Terminal 2 — React dev server (proxies /api to Express)
cd client && npm run dev
```

React dev server runs on http://localhost:5173

---

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/login | Login with phone number |
| GET | /api/notes | Get all notes for user |
| POST | /api/notes | Create a note |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

All note routes require the `x-user-id` header.

---

## Curl Examples

```bash
# Login (replace with your phone)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone": "9876543210"}'
# Returns: { "userId": "...", "phone": "9876543210" }

# Get notes (replace YOUR_USER_ID)
curl http://localhost:5000/api/notes \
  -H "x-user-id: YOUR_USER_ID"

# Create a note
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -H "x-user-id: YOUR_USER_ID" \
  -d '{"title": "My first note", "content": "Hello world"}'

# Update a note
curl -X PUT http://localhost:5000/api/notes/NOTE_ID \
  -H "Content-Type: application/json" \
  -H "x-user-id: YOUR_USER_ID" \
  -d '{"title": "Updated title"}'

# Delete a note
curl -X DELETE http://localhost:5000/api/notes/NOTE_ID \
  -H "x-user-id: YOUR_USER_ID"
```

---

> ⚠️ This is a learning project. Auth is intentionally simple (phone only, no passwords/OTP). Do not use this pattern in production.
