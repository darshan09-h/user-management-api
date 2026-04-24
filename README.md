# User Management API

A simple API built with Express.js to manage users.  
Includes CRUD endpoints, validation, logging, and authentication middleware.

## 🚀 Setup
1. Clone the repo
2. Run `npm install`
3. Start server: `node index.js`

## 🔑 Authentication
Include header:  
`Authorization: secret-token`

## 📌 Endpoints
- `GET /users` → Fetch all users
- `POST /users` → Add new user (requires `{ "name": "...", "email": "..." }`)
- `PUT /users/:id` → Update user
- `DELETE /users/:id` → Delete user

## 🧪 Example
```bash
curl -H "Authorization: secret-token" http://localhost:3000/users
