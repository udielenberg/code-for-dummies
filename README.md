# Payment Splitter Application

A full-stack application for managing shared expenses efficiently. Users can create split payments, view all their payments, and mark their share as paid.

## Project Structure

```
/workspace
├── backend/          # Node.js + Express + TypeScript backend
└── frontend/         # React + TypeScript frontend
```

## Features

- User authentication with predefined participants
- Create split payments with custom or equal shares
- View all payments for a user
- View detailed payment information
- Mark payments as paid
- Real-time payment status tracking

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Quick Start

### Option 1: Install and Run Separately

**Backend:**
```bash
cd backend
npm install
npm run build
npm start
# Or for development with auto-reload:
npm run dev
```

**Frontend (in a new terminal):**
```bash
cd frontend
npm install
npm run dev
```

### Option 2: Install All Dependencies at Once

From the root directory:
```bash
npm run install:all
```

Then start the servers separately:
- Backend: `npm run dev:backend` (or `npm run start:backend` for production)
- Frontend: `npm run dev:frontend`

## Server URLs

- Backend API: `http://localhost:3001`
- Frontend App: `http://localhost:3000`

## Demo Credentials

The application comes with 4 predefined users:

1. **John Doe**
   - Email: `john.doe@example.com`
   - Password: `password123`

2. **Jane Smith**
   - Email: `jane.smith@example.com`
   - Password: `password456`

3. **Alice Johnson**
   - Email: `alice.johnson@example.com`
   - Password: `password789`

4. **Bob Brown**
   - Email: `bob.brown@example.com`
   - Password: `password321`

## API Endpoints

### Authentication
- `POST /login` - Authenticate a user and receive a token

### Payments
- `POST /payments` - Create a new split payment
- `GET /payments?participantId=:participantId` - Get all payments for a participant
- `GET /payments/:paymentId` - Get details of a specific payment
- `PUT /payments/:paymentId/pay` - Mark a participant's share as paid

## Usage

1. Start both the backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Login with one of the demo credentials
4. Create a new payment by clicking "Create Payment"
5. Select participants and optionally set custom shares
6. View your payments and mark them as paid when ready

## Technologies Used

### Backend
- Node.js
- Express.js
- TypeScript
- UUID for token generation

### Frontend
- React 18
- TypeScript
- React Router
- Axios for API calls
- Vite for build tooling
- CSS for styling

## Data Storage

The application uses in-memory storage for simplicity. All data is stored in memory and will be lost when the server restarts. For production use, consider implementing MongoDB or another persistent storage solution.
