# LifeLine Connect - Ambulance Management System

LifeLine Connect is a modern, responsive web application designed to reduce emergency response times by connecting patients, ambulance drivers, and hospital administrators in real-time.

## Project Overview
- **Tagline**: Every Second Matters
- **Objective**: Solve delays in ambulance dispatch and provide real-time tracking for medical emergencies.

## Tech Stack
- **Frontend**: React.js with Tailwind CSS v4, Lucide-React for icons, and Framer Motion for animations.
- **Backend**: Node.js with Express.js.
- **Database**: MongoDB (using Mongoose).
- **Real-time**: Socket.io for live location updates.
- **Maps**: Google Maps API.

## Core Features
- **User Module**: Signup/Login, Emergency booking form, and Live tracking map.
- **Driver Module**: Availability toggle (Online/Offline) and navigation readiness.
- **Admin Dashboard**: Real-time fleet monitoring and booking management.

## API Documentation

### Authentication
- `POST /api/auth/signup`: Register a new user or driver.
- `POST /api/auth/login`: Authenticate user and receive JWT.

### Bookings
- `POST /api/bookings`: Create a new ambulance request (Requires Auth).
- `GET /api/bookings/my-bookings`: Retrieve user's booking history (Requires Auth).
- `PATCH /api/bookings/:id/status`: Update booking status (Requires Driver/Admin Auth).

### Drivers
- `PATCH /api/drivers/status`: Update availability status (Requires Driver Auth).
- `PATCH /api/drivers/location`: Update current GPS coordinates (Requires Driver Auth).

## Setup Instructions

### Backend
1. Navigate to `server/`
2. Install dependencies: `npm install`
3. Start the server: `node index.js` (Defaults to port 5000)

### Frontend
1. Navigate to `client/`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev` (Defaults to port 3000)

## Product Definition
- **Problem Statement**: Emergency services often suffer from delayed dispatch and lack of visibility.
- **Target Users**: Patients (Public), Drivers, Hospital Admins.
- **Success Metrics**: Ambulance assignment within 30s, high booking success rate.
