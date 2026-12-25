# SQL Backend Learning

A backend project built using Node.js, Express.js and PostgreSQL to practice SQL queries and backend development.

## Technologies

- Node.js
- Express.js
- PostgreSQL
- pg
- Postman

## Features

- Create students
- Get all students
- Get student by ID
- Update student details
- Delete students
- PostgreSQL database integration
- Parameterized SQL queries

## Project Structure

- `config/` – Database connection
- `database/` – SQL schema
- `models/` – Database queries
- `controllers/` – Request handling
- `routes/` – API routes
- `server.js` – Express server

## Installation

```bash
npm install
npm run dev
```

Configure your PostgreSQL credentials in `.env` before running the server.

## API Base URL

`http://localhost:5000/api/students`

## Author

Kartik Parab