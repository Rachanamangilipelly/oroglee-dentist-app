# 🦷 OroGlee — Dentist Appointment Booking Platform

A full-stack MERN (MongoDB, Express, React, Node.js) application for booking dental appointments online.

---

## 🚀 Tech Stack

| Layer     | Technology                             |
|-----------|----------------------------------------|
| Frontend  | React 18, React Router v6, Axios       |
| Backend   | Node.js, Express.js                    |
| Database  | MongoDB (Mongoose ODM)                 |
| Auth      | JWT (JSON Web Tokens), bcryptjs        |
| Styling   | Custom CSS with Google Fonts           |

---

## 📁 Project Structure

```
dentist-appointment/
├── backend/
│   ├── models/
│   │   ├── Dentist.js          # Dentist schema
│   │   ├── Appointment.js      # Appointment schema
│   │   └── User.js             # Admin user schema
│   ├── routes/
│   │   ├── dentistRoutes.js    # /api/dentists
│   │   ├── appointmentRoutes.js# /api/appointments
│   │   └── authRoutes.js       # /api/auth
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT protect middleware
│   ├── server.js               # Express app entry point
│   ├── seed.js                 # DB seed script (6 dentists + admin)
│   ├── .env.example            # Environment variable template
│   └── package.json
├── src/
│   ├── components/
│   │   ├── Navbar.js / .css
│   │   ├── DentistList.js / .css   # Browse dentists
│   │   ├── BookAppointment.js / .css # Book flow
│   │   └── AdminPanel.js / .css    # Admin dashboard
│   ├── pages/
│   │   ├── Home.js / .css          # Landing page
│   │   ├── AdminLogin.js / .css    # Admin login
│   │   └── TrackAppointment.js / .css # Track by code
│   ├── context/
│   │   └── AuthContext.js          # Global auth state
│   ├── utils/
│   │   └── api.js                  # Axios API calls
│   ├── App.js                      # Routes
│   └── index.js
├── public/
│   └── index.html
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB running locally (or MongoDB Atlas)

### 1. Clone and navigate
```bash
git clone <your-repo-url>
cd dentist-appointment
```

### 2. Backend Setup
```bash
cd backend
npm install

# Copy environment file
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Seed the database (6 dentists + admin user)
npm run seed

# Start the backend server
npm run dev   # development (nodemon)
# or
npm start     # production
```

Backend runs on: `http://localhost:5000`

### 3. Frontend Setup
```bash
# From the project root
npm install
npm start
```

Frontend runs on: `http://localhost:3000`

---

## 🔐 Admin Credentials (after seeding)

| Field    | Value              |
|----------|--------------------|
| Email    | admin@oroglee.com  |
| Password | admin123           |
| URL      | /admin/login       |

---

## 🔌 API Endpoints

### Dentists
| Method | Endpoint             | Auth | Description        |
|--------|----------------------|------|--------------------|
| GET    | /api/dentists        | No   | List all dentists  |
| GET    | /api/dentists/:id    | No   | Get one dentist    |
| POST   | /api/dentists        | Yes  | Create dentist     |
| PUT    | /api/dentists/:id    | Yes  | Update dentist     |
| DELETE | /api/dentists/:id    | Yes  | Delete dentist     |

### Appointments
| Method | Endpoint                      | Auth | Description               |
|--------|-------------------------------|------|---------------------------|
| POST   | /api/appointments             | No   | Book appointment          |
| GET    | /api/appointments             | Yes  | List all appointments     |
| GET    | /api/appointments/track/:code | No   | Track by confirmation code|
| GET    | /api/appointments/admin/stats | Yes  | Get dashboard stats       |
| PUT    | /api/appointments/:id         | Yes  | Update appointment status |
| DELETE | /api/appointments/:id         | Yes  | Delete appointment        |

### Auth
| Method | Endpoint        | Auth | Description    |
|--------|-----------------|------|----------------|
| POST   | /api/auth/login | No   | Admin login    |
| POST   | /api/auth/register | No | Register admin |
| GET    | /api/auth/me    | Yes  | Current user   |

---

## ✨ Features

### Public
- 🏠 Landing page with specialization browser
- 🔍 Search dentists by name, specialization, or location
- 📋 Dentist cards with photo, qualification, experience, fee, rating
- 📅 Book appointment with time slot selection
- ✅ Confirmation code generated on booking
- 🔎 Track appointment status by confirmation code

### Admin Panel
- 🔐 JWT-secured login
- 📊 Dashboard stats (total, today, by status)
- 📋 Full appointments table with filters
- ✏️ Update appointment status inline
- 🗑️ Delete appointments
- 🦷 View all dentists

---

## 🌐 Deployment

### Backend (Render / Railway / Heroku)
1. Set environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`
2. Set start command: `node server.js`

### Frontend (Netlify / Vercel)
1. Set `REACT_APP_API_URL` to your deployed backend URL
2. Build command: `npm run build`
3. Publish directory: `build`

---

## 📸 Pages Overview

| Page               | Route           | Description                        |
|--------------------|-----------------|------------------------------------|
| Home               | /               | Landing page with hero & features  |
| Find Dentists      | /dentists       | Searchable dentist listing         |
| Book Appointment   | /book/:id       | Booking form with dentist summary  |
| Track Appointment  | /track          | Status tracker by confirmation code|
| Admin Login        | /admin/login    | Secure admin authentication        |
| Admin Panel        | /admin          | Full management dashboard          |
