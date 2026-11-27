# EduConnect – MERN Stack Student Portal

EduConnect is a full-stack Student Portal developed using the MERN Stack. It provides a centralized platform where students can manage their profiles, explore courses, enroll in courses, and access their dashboard. Admins can manage students and courses through a dedicated admin dashboard.

## 🚀 Features

### Student Features
- Secure Student Registration and Login
- JWT-based Authentication
- Student Dashboard
- View Available Courses
- Enroll in Courses
- My Courses Management
- Profile Management
- Change Password
- Forgot Password with Email OTP Verification

### Admin Features
- Admin Dashboard
- Manage Students
- Add, Update and Delete Courses
- View Course Information
- Manage Course Enrollments

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Nodemailer

## 📁 Project Structure

```text
EduConnect/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Dev-Raushan01/EduConnect.git
cd EduConnect
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

The backend runs at:

```text
http://localhost:5000
```

## 🔐 Security

- JWT-based authentication
- Password hashing using bcryptjs
- Protected routes for students and admins
- Environment variables for sensitive credentials
- Email OTP-based password reset

## 👨‍💻 Developer

**Raushan Tiwari**

GitHub: [Dev-Raushan01](https://github.com/Dev-Raushan01)

## 📌 Repository

[EduConnect – GitHub Repository](https://github.com/Dev-Raushan01/EduConnect)
