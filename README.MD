# Jakarta Fair Ticketing Website

A full-stack web application for Jakarta Fair ticket management and purchasing. This project provides a web-based platform where visitors can explore available tickets, register, log in, and manage their ticket transactions, while administrators can manage ticket data and monitor transactions through a dashboard.

## Features

### Customer

- User registration and login.
- Browse available Jakarta Fair tickets.
- View ticket information and pricing.
- Add tickets to the shopping cart.
- Manage ticket purchases and transactions.
- User authentication using JWT.

### Administrator

- Admin authentication.
- Dashboard for managing ticketing operations.
- Manage ticket data.
- Manage customer data.
- Monitor and manage transactions.
- View ticketing information through an administrative interface.

## Tech Stack

### Frontend

- React.js 19
- Vite 6
- Tailwind CSS 4
- React Router
- Axios
- Framer Motion
- React Icons

### Backend

- Node.js
- Express.js 4
- Sequelize ORM
- MySQL
- JSON Web Token (JWT)
- Bcrypt
- CORS
- Dotenv

## Project Structure

```text
jakarta-fair-ticketing/
├── diy_fe/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── landingPage/
│   │   ├── layout/
│   │   └── template/
│   └── package.json
│
├── diy_be/                 # Express backend
│   ├── controller/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── package.json
│
└── .gitignore
```

## Requirements

Make sure the following tools are installed:

- Node.js and npm
- MySQL or MariaDB
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/stevenkl666/jakarta-fair-ticketing.git
cd jakarta-fair-ticketing
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd diy_be
npm install
```

Create a `.env` file in the `diy_be` directory:

```env
DB_HOST=127.0.0.1
DB_PORT=3307
DB_NAME=beli_ticket
DB_USER=root
DB_PASSWORD=
ACCESS_TOKEN_SECRET=your_secret_key
```

Create the MySQL database named `beli_ticket` before running the backend.

Start the backend using the development script configured in `package.json`.

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd diy_fe
npm install
npm run dev
```

The frontend uses the backend API at:

```text
http://localhost:3100
```

Make sure the backend is running before using features that require API access.

## Environment Variables

The backend requires environment variables for database connectivity and JWT authentication.

| Variable              | Description        |
| --------------------- | ------------------ |
| `DB_HOST`             | MySQL host         |
| `DB_PORT`             | MySQL port         |
| `DB_NAME`             | Database name      |
| `DB_USER`             | Database username  |
| `DB_PASSWORD`         | Database password  |
| `ACCESS_TOKEN_SECRET` | JWT signing secret |

## Notes

- The backend requires a running MySQL or MariaDB server.
- Database credentials and JWT secrets should be stored in `.env`.
- Never commit `.env` files or private credentials to the repository.
- The frontend and backend must both be running for the application to work properly.

## Author

**Steven Kurnia Lesmana**

GitHub: [@stevenkl666](https://github.com/stevenkl666)

---

_Developed as a full-stack web development project using React.js, Express.js, Sequelize, and MySQL._
