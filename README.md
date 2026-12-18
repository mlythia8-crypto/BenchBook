# BenchBook – Electronics Laboratory Equipment Booking and Maintenance Management System

## 1. Project Overview

## Live Demo

- **Frontend:** https://bench-book-ashen.vercel.app
- **Backend API:** https://benchbook-api.onrender.com

The application is deployed using Vercel (frontend), Render (backend), and MongoDB Atlas (database).

BenchBook is a MERN stack web application designed to simplify laboratory equipment booking and maintenance management in educational institutions.

It provides a centralized platform where students can request laboratory equipment for practical sessions, while administrators can manage equipment, approve or reject bookings, and track maintenance activities.

## 2. Key Features

### Student Module
- Student registration and login.
- View laboratory equipment.
- Submit equipment booking requests.
- View personal booking history.
- Track booking status.
- View rejection reasons.
- Report equipment maintenance issues.

### Admin Module
- Admin login and dashboard.
- View equipment and booking statistics.
- Add, update, and delete equipment.
- View student booking requests.
- Approve or reject booking requests.
- View maintenance reports.
- Update maintenance status.
- Track maintenance activity history.

### Additional Features
- JWT-based authentication.
- Role-based access control.
- Booking date and time validation.
- Equipment quantity validation.
- Prevention of overlapping approved bookings.

## 3. Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js |
| Backend | Node.js |
| Server Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| API Communication | Axios |
| Routing | React Router |
| Icons | Lucide React |
| Tools | VS Code, Git, GitHub |

## 4. System Architecture

BenchBook follows a client-server architecture.

1. React provides the frontend interface.
2. Axios sends API requests to the backend.
3. Express handles API routes.
4. Controllers process application logic.
5. Mongoose communicates with MongoDB.
6. The backend returns responses to the frontend.

## 5. Project Structure
```text
BenchBook/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── README.md
```

## 6. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB database
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/mlythia8-crypto/BenchBook.git
cd BenchBook
```

### Step 2: Install backend dependencies

```bash
cd server
npm install
```

### Step 3: Configure environment variables

Create a `.env` file inside the `server` folder.

Add your own configuration:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Never upload your `.env` file or share its secret values.

### Step 4: Start the backend

```bash
node server.js
```

Backend URL: `http://localhost:5000`

### Step 5: Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 6: Start the frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually `http://localhost:5173`.

## 7. Application Modules

- Authentication and Authorization
- Equipment Management
- Booking Management
- Maintenance Management
- Student Dashboard
- Admin Dashboard

## 8. Testing

The following application workflows were tested:

- Student and admin login.
- Equipment creation and management.
- Student booking submission.
- Booking approval and rejection.
- Booking date and quantity validation.
- Maintenance issue reporting.
- Maintenance status updates.
- Student booking history.

## 9. AI-Assisted Development Experience

The Code0 extension and GitHub Copilot CLI were configured and tested during development. However, GitHub Copilot CLI encountered an access-policy authorization error, preventing successful model access.

No AI-assisted code changes are claimed in this documentation.

## 10. Future Enhancements

- Email notifications for booking updates.
- Equipment availability calendar.
- Cloud deployment.
- Improved booking concurrency handling.
- Advanced reporting and analytics.

## 11. GitHub Repository

https://github.com/mlythia8-crypto/BenchBook

---

**Project:** BenchBook  
**Domain:** Electronics Laboratory Management  
**Technology:** MERN Stack
## 12. Application Screenshots

### Student Login
![Student Login](screenshots/student-login.png)

### Student Dashboard
![Student Dashboard](screenshots/student-dashboard.png)

### Equipment Booking
![Equipment Booking](screenshots/equipment-booking.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### Admin Equipment Management
![Admin Equipment Management](screenshots/admin-equipment.png)

### Admin Maintenance Management
![Admin Maintenance Management](screenshots/admin-maintenance.png)