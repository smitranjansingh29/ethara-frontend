# HRMS Lite – Full Stack Application

HRMS Lite is a lightweight **Human Resource Management System** built as a full-stack web application.
It allows an admin to **manage employee records** and **track daily attendance** through a clean, professional, and production-ready interface.

This project was developed as part of a **Full-Stack Coding Assignment** to demonstrate practical end-to-end development skills.

---

## Live Application

* **Frontend URL:** [https://ethara-frontend-rho.vercel.app](https://ethara-frontend.vercel.app)
* **Backend API URL:** [ https://ethara-backend.onrender.com/api](https://ethara-backend.onrender.com)



## Features

### Employee Management

* Add new employees with:

  * Employee ID (unique)
  * Full Name
  * Email Address
  * Department
* View all employees
* Delete employees
* Server-side validation for:

  * Required fields
  * Valid email format
  * Duplicate employee ID or email

### Attendance Management

* Mark attendance for employees

  * Date
  * Status (Present / Absent)
* View attendance history per employee

### UI & UX

* Clean and professional layout
* Consistent spacing and typography
* Intuitive navigation
* Reusable components
* Loading states
* Empty states
* Graceful error handling

---

## Tech Stack

### Frontend

* React (Vite)
* JavaScript
* React Router
* Axios
* Bootstrap

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* Express Validator
* CORS
* dotenv

### Deployment

* Frontend: Vercel
* Backend: Render
* Database: MongoDB Atlas

---

## Project Structure

```
hrms-lite/
│
├── hrms-lite-frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── vite.config.js
│
├── hrms-lite-backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
└── README.md
```

---

## API Endpoints

### Employee APIs

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| GET    | `/api/employees`     | Get all employees  |
| POST   | `/api/employees`     | Add a new employee |
| DELETE | `/api/employees/:id` | Delete an employee |

### Attendance APIs

| Method | Endpoint                       | Description                |
| ------ | ------------------------------ | -------------------------- |
| POST   | `/api/attendance`              | Mark attendance            |
| GET    | `/api/attendance/employee/:id` | Get attendance by employee |

---

## Running the Project Locally

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/hrms-lite.git
cd hrms-lite
```

---

### 2. Backend Setup

```bash
cd hrms-lite-backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run the backend:

```bash
npm run dev
```

Backend will run on:

```
http://localhost:5000
```

---

### 3. Frontend Setup

```bash
cd ../hrms-lite-frontend
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Run the frontend:

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## Validations & Error Handling

* Required field validation
* Email format validation
* Duplicate employee prevention
* Proper HTTP status codes
* Meaningful API error messages
* Graceful frontend error handling

---

## Assumptions & Limitations

* Single admin user (no authentication)
* Leave management and payroll are out of scope
* Attendance can be marked multiple times per day
* Designed as a basic internal HR tool

---

## Future Improvements

* Restrict duplicate attendance for the same date
* Attendance filtering by date range
* Dashboard analytics and summaries
* Authentication and role-based access
* Export attendance reports

---

## Submission Checklist

* Live frontend deployed
* Live backend deployed
* MongoDB connected
* Frontend connected to live backend
* Public GitHub repository
* Clean UI and stable functionality

---

## Author

**Your Name**
Full-Stack Developer

---

Thank you for reviewing this project.
Looking forward to your feedback 🚀

---

If you want, I can also:

* Do a **final submission review**
* Help you **prepare interview answers**
* Suggest **screenshots to add to README**

Just tell me 👍
