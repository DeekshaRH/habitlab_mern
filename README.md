# 📌 HabitLab – MERN Stack Habit Tracker

HabitLab is a **full-stack habit tracking application** built with the MERN stack (MongoDB, Express.js, React, Node.js).  
It allows users to **register, log in, and manage daily habits** with a simple and intuitive UI.

---

## 🚀 Features
- 🔐 **User Authentication** – Secure login and signup using JWT.
- 📊 **Habit Management** – Add, view, update, and delete daily habits.
- 🖥 **React Frontend** – Responsive UI with React Router and Tailwind CSS.
- ⚡ **REST API Backend** – Node.js + Express server with MongoDB Atlas.
- 🔒 **Password Security** – Password hashing using bcrypt.
- 📂 **Clean Folder Structure** – Organized backend and frontend separation.

---

## 🛠 Tech Stack
- **Frontend:** React, Tailwind CSS, Axios, React Router  
- **Backend:** Node.js, Express.js, Mongoose  
- **Database:** MongoDB (Atlas)  
- **Authentication:** JWT + bcrypt  
- **Package Manager:** npm  

---

## 📂 Project Structure
habitlab/
├── client/ # React frontend
│ ├── src/
│ │ ├── components/ # Navbar, UI components
│ │ ├── pages/ # Home, Login, Register, Dashboard
│ │ ├── App.js
│ │ └── index.js
│ └── package.json
│
├── server/ # Node.js backend
│ ├── controllers/ # authController.js, habitController.js
│ ├── models/ # User.js, Habit.js
│ ├── routes/ # auth.js, habit.js
│ ├── middleware/ # authMiddleware.js
│ ├── server.js
│ └── .env
│
└── README.md


## ⚙️ Setup Instructions

### 1. Clone the Repository

git clone https://github.com/your-username/habitlab.git
cd habitlab

### 2. Setup Backend
cd server
npm install

### Create a .env file inside server/:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
### Run the backend:
npx nodemon server.js

### 3. Setup Frontend
cd ../client
npm install
npm start

### 🌐 API Endpoints
### Authentication
POST /api/auth/register → Register a new user
POST /api/auth/login → Login user and return JWT

### Habits
GET /api/habits → Get all habits (Protected)
POST /api/habits → Add a new habit (Protected)
PUT /api/habits/:id → Update a habit (Protected)
DELETE /api/habits/:id → Delete a habit (Protected)


### 👩‍💻 Author
Deeksha R H


### 📄 License
This project is licensed under the MIT License
