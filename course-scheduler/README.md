# Aurora CS Course Scheduler

**Version 3.0.0 – M3 JWT Authentication and Multi-User Support**

## Project Overview

Aurora CS Course Scheduler is a web application that helps students manage their computer science course schedules and track academic progress.

This project builds upon M1 and M2 by introducing user registration, secure login, JWT authentication, and individual student completion records.

The application uses React and Vite for the frontend, Node.js and Express for the backend APIs, and MySQL for persistent data storage.

## Technologies Used

- React
- Vite
- JavaScript
- Bootstrap
- Node.js
- Express
- MySQL
- mysql2
- bcrypt
- JSON Web Tokens (JWT)
- WebStorm

## Features

- User registration and login.
- Secure password hashing with bcrypt.
- JWT-based authentication.
- Protected application routes.
- Protected API endpoints.
- Individual student accounts and completion records.
- View and filter available courses.
- View course prerequisites.
- Track completed courses.
- Save completed courses to MySQL.
- Display academic progress.
- Create, update, and delete courses.
- Logout functionality.

## Project Structure

The project contains three main applications:

- **Frontend:** React and Vite application.
- **AuthServer:** Express API responsible for registration and login.
- **NodeServer:** Express API responsible for courses and student completions.

## Setup Instructions

### 1. Clone the Repository

Clone the repository and navigate into the project folder.


git clone YOUR_REPOSITORY_URL
cd course-scheduler


### 2. Install Dependencies

Install the frontend dependencies in the course-scheduler:

npm install

Install the NodeServer dependencies:

cd server
npm install
cd ..

Install the AuthServer dependencies:

cd auth-server
npm install
cd ..


### 3. Configure Environment Variables

Create the following environment files using their corresponding `.env.example` templates.

**Root `.env`:**

```env
VITE_API_BASE_URL=http://localhost:3002
VITE_AUTH_URL=http://localhost:3001
```

**`server/.env`:**

```env
PORT=3002
DB_HOST=your_database_host
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
ACCESS_TOKEN_SECRET=your_shared_secret
```

**`auth-server/.env`:**

```env
PORT=3001
DB_HOST=your_database_host
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
ACCESS_TOKEN_SECRET=your_shared_secret
```

Both backend servers must use the same `ACCESS_TOKEN_SECRET`.

Replace the database placeholders with the appropriate MySQL connection information.

**Important:** Never commit actual `.env` files or database credentials to GitHub.

### 4. Database Setup

Make sure the MySQL database and required tables are available.

If the `password_hash` column has not already been added to the users table, run the following migration:

```sql
ALTER TABLE users
ADD COLUMN password_hash VARCHAR(60) NOT NULL AFTER username;
```

Use the provided database seed script if your project setup requires initial student accounts.

### 5. Start the Application

The application requires three running services.

**Terminal 1 – AuthServer**

cd auth-server
npm start

Runs at:

`http://localhost:3001`

**Terminal 2 – NodeServer**

cd server
npm start

Runs at:

`http://localhost:3002`

**Terminal 3 – React Frontend**

From the project root:

npm run dev

Runs at:

`http://localhost:5173`

Open the frontend URL in your browser.

## Authentication

The application uses JSON Web Tokens (JWT) to authenticate users.

1. Users register with a username and password.
2. Passwords are hashed using bcrypt before being stored.
3. Users log in through the AuthServer.
4. The AuthServer verifies credentials and issues an access token.
5. The frontend stores the token and includes it in authenticated API requests.
6. The NodeServer verifies the token before allowing access to protected endpoints.
7. Student completion records are associated with the authenticated user's ID.

## HTTP API Testing

The project includes a `requests.http` file for testing API functionality through WebStorm's HTTP Client.

The tests cover:

1. User registration.
2. User login and JWT generation.
3. Retrieving completions without authentication.
4. Retrieving completions with authentication.
5. Saving completions without authentication.
6. Saving completions with authentication.
7. Creating a course without authentication.
8. Creating a course with authentication.
9. Deleting a course without authentication.
10. Deleting a course with authentication.

Unauthorized requests should be rejected, while valid authenticated requests should succeed.

## Version History

- **1.0.0 – M1:** Initial React course scheduler with JSON Server.
- **2.0.0 – M2:** Replaced JSON Server with Express API and MySQL database integration.
- **3.0.0 – M3:** Added user authentication, JWT authorization, protected routes, and individual student completion records.

## Developers

Aurora CS Course Scheduler – CSC3700 Semester Project.