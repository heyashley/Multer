# 📌 Multer TODO App

A simple **Node.js + Express + Multer** based TODO application that allows users to create tasks with image uploads.

---

## 🚀 Features

* ✅ Create Todo with image upload
* 📂 Store uploaded files using Multer
* 📋 Get all Todos
* ❌ Delete Todo
* ⚡ Fast and simple REST API
* 🧱 MVC project structure

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* Multer
* UUID
* CORS

---

## 📁 Project Structure

```
Multer/
│── config/
│   └── multerConfig.js
│── controllers/
│── models/
│── routes/
│── uploads/
│── server.js
│── package.json
```

---

## ⚙️ Installation

### 1️⃣ Clone the repository

```
git clone https://github.com/heyashley/Multer.git
cd Multer
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Create uploads folder (if not exists)

```
mkdir uploads
```

---

### 4️⃣ Run the server

```
node server.js
```

Server will run on:

```
http://localhost:5000
```

---

## 📡 API Endpoints

### 🔹 Get all todos

```
GET /api/todos
```

---

### 🔹 Create todo (with file upload)

```
POST /api/todos
```

**Body (form-data):**

* `title` → string
* `file` → image file

---

### 🔹 Delete todo

```
DELETE /api/todos/:id
```

---

## 🧪 Testing

Use tools like:

* Postman
* Thunder Client

---

## 📸 File Upload Info

* Files are stored in `/uploads` folder
* Only image uploads supported (based on config)

---

## ⚠️ Notes

* `node_modules` and `uploads` are ignored using `.gitignore`
* This project uses in-memory storage (no database)

---

