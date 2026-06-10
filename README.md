# io Social

A full-stack social media platform built with the MERN stack. Users can create posts, upload images, follow other users, chat in real-time, receive notifications, and interact through likes and comments.

## 🚀 Live Demo

Frontend: https://io-social-app-frontend.vercel.app

Backend: https://io-social-app.onrender.com

---

## 📸 Screenshots



## ✨ Features

### Authentication
- JWT Authentication
- Secure Login & Registration
- Protected Routes
- Persistent User Sessions

### Social Features
- Create Posts
- Upload Images
- Like Posts
- Comment on Posts
- Follow Users
- Unfollow Users
- Suggested Users

### User Features
- User Profiles
- Edit Profile
- View Followers & Following
- Search Users

### Communication
- Real-Time Messaging
- Online User Status
- Socket.IO Integration

### Other Features
- Notifications
- Saved Posts
- Responsive Design
- Cloud Image Storage

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router
- Axios
- Context API
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Socket.IO

### Cloud & Deployment
- Cloudinary
- Vercel
- Render

---

## 📂 Project Structure

```
io-social/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── socket/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/io-social.git
cd io-social
```

### Backend Setup

```bash
cd backend
npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

CLIENT_URL=http://localhost:5173
```

Run Backend

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend
npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

Run Frontend

```bash
npm run dev
```

---

## 🔄 Real-Time Features

Implemented using Socket.IO:

- Instant Messaging
- Online User Tracking
- Real-Time Updates
- Efficient Client-Server Communication

---

## 📚 What I Learned

Through building io Social, I gained hands-on experience with:

- REST API Development
- Authentication & Authorization
- MongoDB Database Design
- Socket.IO Real-Time Communication
- Cloudinary Media Storage
- Frontend & Backend Integration
- Production Deployment
- Debugging Real-World Issues

---

## 🎯 Future Improvements

- Group Chats
- Video Calling
- Story Feature
- Post Sharing
- Dark/Light Theme Toggle
- Better Notification System

---

## 👨‍💻 Author

Sonu Sharma

LinkedIn: www.linkedin.com/in/sonu-sharma-955740371

GitHub: https://github.com/sharma8910

---

## ⭐ Support

If you like this project, consider giving it a star on GitHub!
