# 📒 Contact Management API

A RESTful API built with **Node.js, Express.js, MongoDB & JWT Authentication**.

---

## 🛠️ Tech Stack
- **Node.js** — Runtime environment
- **Express.js** — Web framework
- **MongoDB + Mongoose** — Database & ODM
- **bcryptjs** — Password hashing
- **jsonwebtoken (JWT)** — Authentication
- **dotenv** — Environment variables

---

## 📁 Project Structure
```
contact-api/
├── config/
│   └── db.js              → MongoDB connection
├── controllers/
│   ├── authController.js  → Register & Login logic
│   └── contactController.js → CRUD logic
├── middleware/
│   └── authMiddleware.js  → JWT token verification
├── models/
│   ├── User.js            → User schema
│   └── Contact.js         → Contact schema
├── routes/
│   ├── authRoutes.js      → /api/auth
│   └── contactRoutes.js   → /api/contacts
├── .env                   → Environment variables
└── server.js              → Main entry point
```

---

## 🚀 How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Update `.env` with your MongoDB URI:
   ```
   MONGO_URI=mongodb://localhost:27017/contactsdb
   JWT_SECRET=your_secret_key
   PORT=5000
   ```

3. Start the server:
   ```bash
   node server.js
   ```

---

## 📌 API Endpoints

### 🔐 Auth Routes
| Method | Endpoint             | Description        |
|--------|----------------------|--------------------|
| POST   | /api/auth/register   | Register new user  |
| POST   | /api/auth/login      | Login & get token  |

### 📒 Contact Routes (Protected — send JWT token)
| Method | Endpoint              | Description            |
|--------|-----------------------|------------------------|
| GET    | /api/contacts         | Get all my contacts    |
| POST   | /api/contacts         | Create new contact     |
| GET    | /api/contacts/:id     | Get single contact     |
| PUT    | /api/contacts/:id     | Update contact         |
| DELETE | /api/contacts/:id     | Delete contact         |

---

## 🧪 Test with Postman

**Register:**
```json
POST /api/auth/register
{
  "username": "Smita",
  "email": "smita@gmail.com",
  "password": "123456"
}
```

**Login → Copy the token from response**
```json
POST /api/auth/login
{
  "email": "smita@gmail.com",
  "password": "123456"
}
```

**Create Contact (add token in Headers):**
```
Headers: Authorization: Bearer <your_token>
```
```json
POST /api/contacts
{
  "name": "Rahul Sharma",
  "email": "rahul@gmail.com",
  "phone": "9876543210"
}
```

---

## 💬 Interview Explanation (Simple)

> "I built a Contact Management REST API using Node.js and Express.js as the backend framework, MongoDB as the NoSQL database with Mongoose for schema modeling. I implemented JWT-based authentication — users register and login to get a token, which is required for all contact operations. The project follows a clean MVC architecture with separate layers for Models, Controllers, and Routes. Each user can only access their own contacts, ensuring data security."
