Full-Stack Task Management Application
This is a full-stack task management application built with the MERN stack (MongoDB, Express.js, React, Node.js). It allows users to register, log in, and perform complete CRUD (Create, Read, Update, Delete) operations on their personal tasks in a secure environment.
The application features a clean, responsive user interface and a robust backend with secure, token-based authentication.
✨ Key Features
Secure User Authentication: Users can create an account and log in. The backend uses JSON Web Tokens (JWT) for secure session management.
Protected Routes: Backend routes are protected using JWT middleware, ensuring that users can only access and manage their own tasks.
Full CRUD for Tasks:
Create: Add new tasks with a title and description.
Read: View a list of all personal tasks.
Update: Edit existing tasks or mark them as 'Completed' or 'Pending'.
Delete: Remove tasks from the list.
Dynamic Status Updates: Easily toggle a task's completion status with the click of a button.
Search Functionality: Instantly search and filter tasks by their name.
Interactive UI: The interface uses modals for updating tasks, viewing details, and confirming deletions, providing a smooth user experience.
User Feedback: Toast notifications provide immediate feedback for actions like adding, updating, or deleting tasks.
Responsive Design: The application is fully responsive and works seamlessly on different screen sizes, thanks to React-Bootstrap.
🛠️ Tech Stack
Frontend: React, React-Bootstrap, Axios, React Router, React Toastify
Backend: Node.js, Express.js
Database: MongoDB with Mongoose
Authentication: JSON Web Tokens (JWT) for stateless authentication, and bcrypt for password hashing.