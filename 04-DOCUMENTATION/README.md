# SFC Family Restaurant Platform

A modern, enterprise-grade full-stack restaurant management and online food ordering platform.

## Features

- **Customer System**: Authentication, Menu Browsing, Cart Management, Checkout, Order History, Table Reservation.
- **Admin Dashboard**: Revenue Analytics, Order Management, Menu Management, Customer Management, Reservations, Offers.
- **Tech Stack**:
  - Frontend: React (Vite), Tailwind CSS, Redux Toolkit, React Router DOM.
  - Backend: Node.js, Express, MongoDB Atlas, JWT Authentication.

## Project Structure

- `01-FRONTEND/`: React Vite application.
- `02-BACKEND/`: Node.js Express API.
- `03-MODULES/`: Shared utilities or constants.
- `04-DOCUMENTATION/`: Project documentation and deployment guides.

## Local Setup

### Backend
1. Navigate to `02-BACKEND`
2. `npm install`
3. Create a `.env` file based on `04-DOCUMENTATION/.env.example` with your MongoDB URI.
4. Uncomment `connectDB()` in `server.js`.
5. Run `npm run dev`

### Frontend
1. Navigate to `01-FRONTEND`
2. `npm install`
3. Run `npm run dev`
4. The app will open at `http://localhost:5173`
