
# Mini InvoiceCloud – Smart BillPay System

A complete MERN stack web application for managing bills and payments.

## Features

- **Authentication**: JWT, bcrypt, Role-based (Admin/User).
- **User Dashboard**: View bills, pay bills, download PDF receipts.
- **Admin Dashboard**: Manage users, bills, view revenue analytics.
- **Dark Mode**: Fully implemented theme switcher.
- **Responsive UI**: Built with Bootstrap 5.

## Installation Steps

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

### 1. Setup Backend

1. Navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory (already provided):
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/MiniInvoiceCloud
   JWT_SECRET=eXKaPeDfRj1234567890
   NODE_ENV=development
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on http://localhost:5000

### 2. Setup Frontend

1. Navigate to the `client` folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The app will run on http://l![alt text](image.png)ocalhost:5173 (usually)

## Usage

1. Open your browser and go to `http://localhost:5173`.
2. **Register** a new account. By default, it will be a standard user.
3. **Login**.
4. To access **Admin Features**:
   - A default admin account can be created by running:
     ```bash
     node server/create_admin.js
     ```
   - **Default Admin Credentials**:
     - Email: `admin@smartbilling.com`
     - Password: `admin123`
   - Alternatively, you can register a new user and use the script to promote them by editing `server/create_admin.js` with your email.
5. As User:
   - View Dashboard.
   - Go to "My Bills". You won't see any initially.
   - Wait for Admin to create a bill for you, or since this is a demo, you can use Admin account to create bills for users.
6. As Admin:
   - Go to Dashboard to see stats.
   - Go to "Create Bill" to assign a bill to a User ID.
   - View "Manage Bills" to edit/delete bills.

## Tech Stack

- **Frontend**: React (Vite), Bootstrap, Axios, Chart.js, jsPDF
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT

## API Endpoints

- `POST /api/users/login` - Login user
- `POST /api/users` - Register user
- `GET /api/users/profile` - Get user profile
- `GET /api/bills` - Get all bills (filtered for user)
- `POST /api/bills` - Create bill (Admin)
- `PUT /api/bills/:id/pay` - Pay bill
- `GET /api/admin/stats` - Admin stats
