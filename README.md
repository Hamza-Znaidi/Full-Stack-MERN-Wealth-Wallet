# Full-Stack MERN Wealth Wallet

![Project Banner](https://cdn.wealthwallet.money/wp-content/uploads/2019/05/Wealth-Wallet-logo-strapped-normal-transparent-500px.png?strip=all&quality=92&webp=92&avif=78) <!-- Replace with an actual banner image URL if available -->

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Contact](#contact)
- [Acknowledgements](#acknowledgements)

## Overview
Full-Stack MERN Wealth Wallet is a complete web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js) for managing personal finances and digital wallets. It allows users to track expenses, manage budgets, monitor investments, and perform secure transactions. The app features a responsive frontend for user interaction and a robust backend for data handling and authentication.

This project demonstrates full-stack development principles, including RESTful APIs, state management, and database integration, making it ideal for personal use or as a template for finance-related applications.

## Features
- **User Authentication**: Secure sign-up, login, and JWT-based authorization.
- **Wallet Management**: Create, update, and delete digital wallets with balance tracking.
- **Expense Tracking**: Log expenses, categorize them, and view summaries.
- **Budgeting Tools**: Set budgets, receive alerts, and generate reports.
- **Transaction History**: View detailed logs of deposits, withdrawals, and transfers.
- **Dashboard**: Visual analytics with charts for income, expenses, and net worth.
- **Responsive Design**: Mobile-friendly interface for on-the-go access.
- **Security**: Data encryption, input validation, and secure API endpoints.

## Architecture
The project is structured as a full-stack application:
- **Frontend**: Built with React.js, handling UI components, state management (e.g., Redux/Context), and API calls.
- **Backend**: Node.js with Express.js for server-side logic, routing, and middleware.
- **Database**: MongoDB for storing user data, transactions, and wallet information.
- **Communication**: RESTful APIs for frontend-backend interaction.
- **Deployment**: Suitable for platforms like Heroku, Vercel, or AWS.

## Technologies Used
- **Frontend**:
  - React.js
  - JavaScript (98.0%)
  - CSS (1.6%)
  - HTML (0.4%)
  - Libraries: Axios for API requests, React Router for navigation
- **Backend**:
  - Node.js
  - Express.js
  - MongoDB (with Mongoose ORM)
- **Other Tools**:
  - Git for version control
  - npm/yarn for package management
  - JWT for authentication
  - Chart.js or Recharts for visualizations
  - Testing: Jest/Mocha for unit tests

## Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas cloud instance)
- Git

## Installation
1. Clone the repository:
``` bash
git clone https://github.com/Hamza-Znaidi/Full-Stack-MERN-Wealth-Wallet.git
```

3. Navigate to the project directory:
``` bash
cd Full-Stack-MERN-Wealth-Wallet
```
4. Install backend dependencies:
``` bash
cd backend
npm install  # or yarn install
cd ..
```

5. Install frontend dependencies:
``` bash
cd frontend
npm install  # or yarn install
cd ..
```

6. Configure environment variables:
- Create a `.env` file in the `backend` directory with:
``` bash
MONGO_URI=mongodb://localhost:27017/wealthwallet  # or your MongoDB Atlas URI
JWT_SECRET=your_jwt_secret
PORT=5000
```
6. Start the backend server:
``` bash
cd backend
npm start
```
7. In a separate terminal, start the frontend:
``` bash
cd frontend
npm start
```
## Usage
1. Access the application:
- Frontend runs on `http://localhost:3000`
- Backend API on `http://localhost:5000`
2. Register a new user or login with existing credentials.
3. Use the dashboard to manage wallets, track expenses, and view reports.
4. Example Workflow:
- Create a wallet.
- Add a transaction (e.g., deposit).
- Set a monthly budget.
- View expense charts.

For development, refer to the `package.json` files for scripts like testing or building.

## API Documentation
- APIs are RESTful and exposed via the backend.
- Example Endpoints:
- `/api/auth/register` (POST: User registration)
- `/api/wallets` (GET: Fetch user wallets)
- `/api/transactions` (POST: Add a transaction)
- Use tools like Postman to test.

## Contact
- **Author**: Hamza Znaidi
- **GitHub**: [Hamza-Znaidi](https://github.com/Hamza-Znaidi)
- **Email**: hhznaidii@gmail.com
- For issues, open a GitHub Issue.

## Acknowledgements
- Thanks to the MERN stack community and open-source libraries.
- Inspired by modern fintech applications like budgeting apps.
