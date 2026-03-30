# Smart Energy Door

A full-stack web application for smart energy-saving doors with custom orders, electrician services, and energy monitoring.

## Tech Stack
- Frontend: React + Tailwind CSS
- Backend: Node.js + Express.js
- Database: MongoDB Atlas
- Hosting: Render

## Local Setup

### Backend
1. cd backend
2. npm install
3. Update .env with your MongoDB URI, JWT secret, etc.
4. npm run dev

### Frontend
1. cd frontend
2. npm install
3. npm run dev

## Deployment to Render

### Prerequisites
- GitHub account with this repository
- Render account (free tier available)
- MongoDB Atlas account for database

### Backend Deployment
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New" > "Web Service"
3. Connect your GitHub repo: `anish903tech/anish`
4. Set build settings:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add Environment Variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A secure random string
   - `CLOUDINARY_CLOUD_NAME`: (optional)
   - `CLOUDINARY_API_KEY`: (optional)
   - `CLOUDINARY_API_SECRET`: (optional)
   - `EMAIL_USER`: (optional)
   - `EMAIL_PASS`: (optional)
6. Click "Create Web Service"
7. Note the deployed URL (e.g., `https://your-backend.onrender.com`)

### Frontend Deployment
1. In Render Dashboard, click "New" > "Static Site"
2. Connect your GitHub repo: `anish903tech/anish`
3. Set build settings:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
4. Add Environment Variable:
   - `VITE_API_URL`: Your backend URL from step 7 (e.g., `https://your-backend.onrender.com`)
5. Click "Create Static Site"
6. Your frontend will be live at the provided URL

### Post-Deployment
- Update the frontend's `VITE_API_URL` if the backend URL changes
- Test all features: registration, login, orders, etc.
- For production, ensure MongoDB Atlas allows connections from Render IPs
