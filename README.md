#  Pattern Gallery App

A full-stack web application that allows users to register, log in, and upload textile pattern designs. Users can manage their own designs (create, edit, delete) and view patterns from others. The app includes image upload functionality and secure user authorization.

---

##  Description

This project was developed during the SS2025 Creative Computing Lab. It combines a custom-designed frontend and backend with a database connection, focusing on practical use of RESTful APIs, authentication, and file upload.
- `DevDiary.md` – Daily development progress and milestones
- `Development_Documentation.md` – Overview of the structure of the project
- `Instructions_for_Teacher.md` – How to setup and start you project with all the credentials needed.
---

##  Features

-  User registration and login
-  JWT authentication with cookie handling
-  Upload, view, edit, and delete pattern entries
-  Image upload using Multer
-  Fully connected backend and frontend
- ☁ Hosted on Campus Cloud

---

##  Tools and Services Used

###  Backend
- Node.js
- Express
- MySQL (`mysql2`)

###  Authentication & File Handling
- `bcrypt` – Password hashing
- `jsonwebtoken` – Token handling
- `cookie-parser` – Cookie management
- `cors` – Cross-origin resource sharing
- `dotenv` – Environment variables
- `multer` – File upload (images)

###  Dev Tools
- Postman – API testing
- Figma – Prototyping & design

###  Frontend
- React
- Vite

---

##  Installation

create
.env file in backend

DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
ACCESS_TOKEN_SECRET=your_secret_key



## Backend
```bash
cd backend
npm install
node app.js
```
## Frontend
```bash
cd frontend
npm install
npm run dev
```

## Accessbility
1. 100/100 points on Lighthouse accessibility testing
2. Images have alternative text unless they are posted by users
3. All buttons have descriptive value
4. Website mostly able to be navigated through with a keyboard
5. Website is robust - valid HTML
6. UTF 8 - Language of website is set to english
