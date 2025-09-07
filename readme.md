# Data Pusher API 🚀

A Node.js + Express REST API for managing **users, authentication, accounts, and destinations**, built with **Sequelize (MySQL)**, **JWT authentication**, and **Mocha/Chai/Supertest** for testing.

---

## 📦 Features
- User signup & login with JWT authentication
- Account & role assignment
- Destination management (CRUD)
- Sequelize ORM with MySQL
- Centralized logging
- Unit & integration tests with Mocha, Chai, and Supertest
- Environment-based configuration via `.env`

---

## 🛠 Tech Stack
- **Backend**: Node.js, Express
- **Database**: MySQL + Sequelize
- **Auth**: JWT (JSON Web Token)
- **Testing**: Mocha, Chai, Supertest
- **Cache/Queue (optional)**: Node Worker Threads
- **Logging**: Custom logger

---

## ⚙️ Setup

### 1️⃣ Clone Repository

git clone https://github.com/your-username/data-pusher.git
cd data-pusher


2️⃣ Install Dependencies

npm install
3️⃣ Configure Environment
Create a .env file in the root:

PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=data_pusher
DB_DIALECT=mysql

JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d

REDIS_HOST=127.0.0.1
REDIS_PORT=6379

📖 API Documentation

Swagger UI is available at:

👉 http://localhost:5000/api-docs/#/

It includes:

Authentication endpoints

Destination management

Example request/response schemas