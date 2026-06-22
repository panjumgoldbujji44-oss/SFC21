# Deployment Guide

This guide outlines the steps to deploy the SFC Family Restaurant Platform to Vercel (Frontend) and Render (Backend).

## 1. Database Setup (MongoDB Atlas)
1. Create an account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new Cluster (Free tier is fine).
3. Under "Database Access", create a new database user and password. Note these down.
4. Under "Network Access", add IP address `0.0.0.0/0` to allow access from anywhere (since Render IPs are dynamic).
5. Click "Connect" on your cluster, choose "Connect your application", and copy the connection string. Replace `<password>` with your user's password.

## 2. Backend Deployment (Render)
1. Push the entire codebase to a GitHub repository.
2. Go to [Render](https://render.com) and create an account/login.
3. Click "New" -> "Web Service".
4. Connect your GitHub repository.
5. In the settings:
   - **Root Directory**: `02-BACKEND`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
6. Add Environment Variables:
   - `PORT`: 5000
   - `NODE_ENV`: production
   - `MONGO_URI`: Your MongoDB connection string.
   - `JWT_SECRET`: A secure random string.
   - `JWT_EXPIRE`: 30d
   - `CLIENT_URL`: The URL of your future Vercel frontend (you can add this later once Vercel is deployed).
7. Click "Create Web Service".

## 3. Frontend Deployment (Vercel)
1. Go to [Vercel](https://vercel.com) and login with GitHub.
2. Click "Add New" -> "Project" and select your repository.
3. In the project configuration:
   - **Root Directory**: `01-FRONTEND`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add Environment Variables:
   - `VITE_API_URL`: The URL of your deployed Render backend (e.g., `https://your-backend.onrender.com/api`).
   - `VITE_APP_NAME`: SFC Family Restaurant
5. Click "Deploy".

## 4. Finalizing
1. Once Vercel is deployed, copy the Vercel app URL.
2. Go back to Render -> Dashboard -> Your Web Service -> Environment.
3. Update `CLIENT_URL` with your Vercel URL to allow CORS.
4. The deployment is now complete and production-ready.
