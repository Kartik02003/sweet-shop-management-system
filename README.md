# 🍬 Sweet Shop Management System

A **full-stack MERN application** to manage a sweet shop with **role-based access**, **orders**, **inventory**, and **admin analytics**.

This project is built using **MongoDB, Express.js, React, Node.js**, and **Tailwind CSS**, following clean architecture and industry best practices.

---

## 🚀 Features

### 👤 Authentication

* User Registration & Login
* JWT-based Authentication
* Role-based Access (Admin / User)

### 🧑‍💼 Admin Features

* Dashboard with:

  * Today’s Total Income
  * This Month’s Total Income
  * Most Purchased Sweets (Today)
* Add, Update, Delete Sweets
* View All Orders with User Details
* Search & Filter Sweets
* Inventory Management

### 🧑‍🍳 User Features

* Browse Available Sweets
* Search & Filter Menu
* Purchase Sweets (with quantity & total price)
* View Own Orders
* Clean & Responsive UI

---

## 🛠 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Framer Motion
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* MongoDB (Atlas)
* Mongoose
* JWT Authentication
* Bcrypt

---

## 📂 Project Structure

```
sweet-shop-management-system/
│
├── client/        # Frontend (React + Tailwind)
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/        # Backend (Node + Express)
│   ├── src/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the **server** folder:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
```

⚠️ **Do not commit `.env` to GitHub**

---

## ▶️ Run the Project Locally

### 1️⃣ Backend

```bash
cd server
npm install
npm run dev
```

Server runs at:

```
http://localhost:5000
```

---

### 2️⃣ Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🔐 Default Roles

* **Admin**: Can manage sweets & view analytics
* **User**: Can browse menu & place orders

(Admin role can be assigned directly in the database.)

---

## 📊 Admin Dashboard Preview

* Revenue Analytics
* Orders Table
* Inventory Control
* Clean, modern UI

---

## 🧪 Testing

* Backend APIs tested using Jest & Supertest
* Authentication & order flows validated

---

## 📌 Future Enhancements

* Excel / PDF Reports
* Charts & Graphs
* Payment Gateway Integration
* Deployment (Render / Vercel)

---

## 👨‍💻 Author

**Kartik**
MERN Stack Developer

---

## ⭐️ Acknowledgements

This project was built as part of an academic / skill-building assignment to demonstrate full-stack development and system design.

---

⭐ If you like this project, feel free to star the repository!
