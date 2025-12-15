📝 React Todo App

A simple and clean React Todo application built as a frontend trial task.
The app allows users to create, view, edit, update, and delete todos with image upload support, using localStorage as a mock backend and an async API-style service layer.

🚀 Live Demo

https://todolist-hazel-psi.vercel.app/todos

📦 Tech Stack

React (Functional Components & Hooks)

React Router DOM (Routing)

Tailwind CSS (Styling)

JavaScript (ES6+)

localStorage (Mock backend)

Async service layer (fetch/axios-style pattern)

📁 Project Structure
src/
│
├── components/
│   ├── TodoCard.jsx
│   └── TodoForm.jsx
│
├── pages/
│   ├── TodoList.jsx
│   ├── CreateTodo.jsx
│   └── EditTodo.jsx
│
├── services/
│   └── todoService.js
│
├── App.js
└── main.jsx

⚙️ Setup Instructions
1️⃣ Clone the repository
git clone <your-github-repo-url>
cd react-todo-app

2️⃣ Install dependencies
npm install

3️⃣ Run the development server
npm run dev


The app will run on:

http://localhost:3000

✨ Features

✅ Create a new todo

✏️ Edit an existing todo

🗑 Delete a todo (with confirmation)

📌 Mark todo as pending or completed

🖼 Upload image (stored as base64)

🔄 Replace image while editing

⏳ Loading state while fetching data

⚠️ Basic error handling

💾 Data persistence using localStorage

📄 Todo Fields
Field	Type
id	string
title	string (required)
description	string (optional)
image	string (base64)
status	pending / completed
🧭 Routes
Route	Description
/todos	View all todos
/todos/create	Create new todo
/todos/:id/edit	Edit existing todo
🧠 Data Handling Approach

No backend is used (as per task requirement)

Data is stored in localStorage

A mock API service layer is implemented using async functions

Artificial delay is added to simulate real API behavior

All data operations (getTodos, saveTodos, getTodoById) are asynchronous

Example (Service Layer)
export const getTodos = async () => {
  await delay(500);
  const data = localStorage.getItem("todos");
  return data ? JSON.parse(data) : [];
};


This approach ensures:

Clean separation of UI and data logic

Easy replacement with a real backend later

Compliance with the requirement to use fetch or axios-style async logic

🖼 Image Upload Handling

Images are uploaded using file input

Converted to base64 data URL

Stored directly in localStorage

Existing image can be replaced during edit

🎨 UI / UX

Responsive layout using Tailwind CSS

Card-based todo layout

Visual status indicator

Smooth hover effects

Centered loading indicator

📸 Screenshots

## 📸 Screenshots

### 📝 Todo List Page
![Todo List](src/assets/todolist.png)

### ➕ Create Todo Page
![Create Todo](src/assets/createtodopage.png)

### ✏️ Edit Todo Page
![Edit Todo](src/assets/editPage.png)



✅ Task Requirements Checklist

✔ React + React Router
✔ Functional components & hooks
✔ Create / Read / Update / Delete todos
✔ Image upload support
✔ Pending / completed toggle
✔ localStorage mock backend
✔ Async API-style service layer
✔ Loading & error handling
✔ Clean project structure

📌 Notes

This project is intentionally backend-free

Architecture is designed to be backend-ready

Ideal for intern or frontend trial submissions

👨‍💻 Author
Sudhan Kandel
Frontend / React Developer