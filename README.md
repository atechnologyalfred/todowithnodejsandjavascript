# Todo App

A simple todo application built with Node.js, Express, and vanilla HTML/CSS/JavaScript. It supports creating, viewing, updating, and deleting todos through a clean responsive interface.

## Features

- Add a new todo
- View all todos
- Edit an existing todo
- Delete a todo
- Responsive UI for desktop and mobile screens

## Project Structure

- backend/ - Express server and API endpoints
- frontend/ - HTML, CSS, and JavaScript for the UI

## Prerequisites

Make sure you have the following installed:

- Node.js (version 18 or later recommended)
- npm

## Installation

1. Open the backend folder:

   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Start the backend server

From the backend folder, run:

```bash
npm run dev
```

The server will start on:

```bash
http://localhost:5000
```

### Open the frontend

Open the frontend page in your browser:

```bash
frontend/index.html
```

If you are using a live server extension, you can open the frontend folder with it.

## API Endpoints

The backend exposes the following endpoints:

- GET /documentation - View the API documentation page
- POST /post-todo - Create a new todo
- GET /get-all-todos - Fetch all todos
- DELETE /delete-todo/:id - Delete a todo by id
- PUT /update-todo/:id - Update a todo by id

### Example request body for creating a todo

```json
{
  "title": "Buy groceries",
  "description": "Milk, bread, and eggs",
  "status": "pending"
}
```

## Notes

- Todos are stored in memory on the server, so they will be reset when the server restarts.
- The frontend currently communicates with the backend at http://localhost:5000.
