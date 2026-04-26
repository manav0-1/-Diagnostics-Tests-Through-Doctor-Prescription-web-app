# Medixa - Diagnostic Test Order System

![Medixa Header](https://img.shields.io/badge/Medixa-Diagnostic_Tests-0ea5e9?style=for-the-badge)
![MERN Stack](https://img.shields.io/badge/MERN-Stack-10b981?style=for-the-badge)

Medixa is a full-stack web application designed to bridge the gap between patients and diagnostic labs. Patients can securely upload their doctor's prescriptions, and administrators can review them to assign required tests, set pricing, and process orders efficiently.

## 🌟 Key Features

* **Patient Dashboard**: Secure login to upload prescriptions (drag-and-drop) and view order statuses in real-time.
* **Admin Control Panel**: Centralized dashboard for administrators to review prescriptions, update order statuses (Pending, Approved, Completed, Rejected), assign tests, and leave notes.
* **Premium UI/UX**: Built with Vanilla CSS featuring glassmorphism, fluid micro-animations, and a modern, responsive design.
* **Cloud Storage Integration**: Seamlessly uploads prescription images and PDFs directly to Cloudinary.
* **Robust Security**: Protected API routes using JSON Web Tokens (JWT) and encrypted passwords.

## 🛠️ Technologies Used

### Frontend
* React (Vite)
* React Router DOM
* Context API (State Management)
* Axios (API Client)
* Lucide React (Icons)
* Premium Vanilla CSS

### Backend
* Node.js & Express.js
* MongoDB & Mongoose ORM
* JWT (Authentication)
* bcryptjs (Password Hashing)
* Multer & Cloudinary (File Uploads)

## 🚀 Quick Start Guide

### Prerequisites
Make sure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v16+)
* [MongoDB Compass](https://www.mongodb.com/products/compass) (or MongoDB Atlas)
* A [Cloudinary](https://cloudinary.com/) Account

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/medixa.git
cd medixa
```

### 2. Backend Setup
Navigate to the backend directory, install dependencies, and configure your environment variables.

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory (if not already present) and add the following:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/medixa
JWT_SECRET=your_super_secret_jwt_key

# Cloudinary Credentials
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:
```bash
# For development with auto-restart
npm run dev

# Or standard start
npm start
```

### 3. Frontend Setup
Open a new terminal window, navigate to the frontend directory, and start the Vite development server.

```bash
cd frontend
npm install
npm run dev
```

The frontend will typically be available at `http://localhost:5173`.

## 📸 Usage & Workflows
1. **Register/Login**: Start by creating a patient account. 
2. **Upload**: Use the drag-and-drop interface to submit a prescription.
3. **Admin Access**: (To test Admin features, manually change a user's `role` from `'patient'` to `'admin'` in your MongoDB Compass database). Once logged in as an admin, navigate to the Admin Dashboard to review the uploaded prescription and assign tests.

## 📄 License
This project is open-source and available under the MIT License.
