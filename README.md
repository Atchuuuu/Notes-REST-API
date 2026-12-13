# Notes REST API

A simple REST API built using Node.js and Express.js to manage notes. It supports creating, viewing, updating, and deleting notes with JSON file storage.

## Project Overview

The Notes REST API provides basic CRUD (Create, Read, Update, Delete) operations. Notes are stored in a local JSON file without requiring a database.

## Features

- Create a new note
- View all notes
- View a specific note by ID
- Update an existing note
- Delete a note
- JSON file-based data storage
- Input validation
- Error handling
- Unique ID generation for each note

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- PowerShell for API testing

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/:id` | Get a note by ID |
| POST | `/api/notes` | Create a new note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Project Structure

```text
Notes-REST-API/
│
├── data/
│   └── notes.json
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Atchuuuu/Notes-REST-API.git
```

2. Navigate to the project folder:

```bash
cd Notes-REST-API
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

5. Open the API:

```text
http://localhost:3000
```

## Example API Requests

### Create a Note (POST)

Endpoint:

```text
POST /api/notes
```

Request Body:

```json
{
    "title": "Learn Java",
    "content": "Practice Java programming exercises."
}
```

### Get All Notes (GET)

```text
GET /api/notes
```

### Get a Note by ID (GET)

```text
GET /api/notes/:id
```

### Update a Note (PUT)

```json
{
    "title": "Learn Java - Updated",
    "content": "Complete Java exercises every day."
}
```

### Delete a Note (DELETE)

```text
DELETE /api/notes/:id
```

## Data Storage

Notes are stored in `data/notes.json`. The API reads and writes this JSON file to maintain note data without a database.

## API Testing

The API endpoints were tested using PowerShell HTTP requests, including POST, GET, PUT, and DELETE operations.

## Author

**Atchaya R**

GitHub: [Atchuuuu](https://github.com/Atchuuuu)