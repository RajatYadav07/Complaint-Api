# 🚨 Complaint / Issue Tracker API

## 📌 Project Overview
This project is a backend REST API built using **Node.js** and **Express.js** for managing complaints.  
The main goal of this project is to demonstrate **Express Routing**, **Middleware Usage**, and **Clean Backend Architecture**.  
❌ No database is used.  
✅ All data is stored in memory using JavaScript arrays.

---

## ✨ Features
✅ Fetch all complaints  
✅ Create new complaint  
✅ Resolve complaint  
✅ Delete complaint  
✅ Logger Middleware (App Level) 🧾  
✅ Auth Middleware (Route Level) 🔐  

---

## 🛠 Tech Stack
🟢 Node.js  
⚡ Express.js  
📦 ES Modules  
🧠 In-Memory Data Storage (JavaScript Array)  

---

## 📂 Folder Structure

complaint-api/
│
├── controllers/
│   └── complaint.controller.js
│
├── middleware/
│   ├── logger.middleware.js
│   └── auth.middleware.js
│
├── routes/
│   └── complaint.routes.js
│
├── app.js
├── server.js
├── package.json
└── package-lock.json


---

## 📡 API Endpoints

### 📥 GET /complaints  
📖 Description: Fetch all complaints (Public)

---

### 📝 POST /complaints  
📖 Description: Create new complaint (Public)

📦 Request Body:
```json
{
 "title": "Issue title",
 "description": "Issue description"
}
```

---

### ✅ PUT /complaints/:id/resolve  
📖 Description: Resolve complaint (Protected)

---

### 🗑 DELETE /complaints/:id  
📖 Description: Delete complaint (Protected)

---

## ▶ 🚀 How To Run Project

### 📦 Step 1: Install Dependencies
```
npm install
```

### ▶ Step 2: Start Server
```
npm start
```

🌐 Server runs on:
```
http://localhost:3000
```

---

## 🧩 Middleware Used

### 🧾 Logger Middleware
- Logs HTTP method and request URL for every request.

### 🔐 Auth Middleware
- Protects resolve and delete routes.  
- Logs **"Auth checked"** before protected routes.

---

## 📌 Important Notes
⚠ No database is used.  
🧠 Data is stored temporarily using JavaScript arrays.  
🏗 Clean architecture followed using Routes, Controllers, and Middleware separation.

---

## 👨‍💻 Author
🎓 Backend Assignment – Complaint / Issue Tracker API
