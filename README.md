# Muscle Memory

Muscle Memory is a workout tracking application that allows users to record exercises, sets, repetitions, and weight, review their workout history, and view workout statistics.

Developed as a working prototype for CS 2450: Software Engineering.

## Live Application

https://muscle-memory-production.up.railway.app/

## Technologies

- React
- Vite
- JavaScript
- Node.js
- Express
- MySQL
- Railway

## Implemented Features

- Workout recording
- Exercise and set management
- Automatic weight and rep autofill for new sets
- Input validation and error handling
- Persistent MySQL storage
- Workout history
- Workout statistics and personal records

## Local Setup

### Prerequisites

- Node.js 22 or newer
- npm
- MySQL Server
- Git

### 1. Clone the repository

```bash
git clone https://github.com/gavinbot32/muscle-memory.git
cd muscle-memory
```

### 2. Install dependencies

```bash
npm install
npm install --prefix client
npm install --prefix server
```

### 3. Configure MySQL

Start your MySQL server and execute the following SQL using an administrative account:

```sql
CREATE DATABASE muscle_memory;

CREATE USER 'muscle_memory_app'@'localhost'
IDENTIFIED BY 'your_password';

GRANT ALL PRIVILEGES ON muscle_memory.*
TO 'muscle_memory_app'@'localhost';
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory using `server/.env.example` as a template.

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=muscle_memory_app
DB_PASSWORD=your_password
DB_NAME=muscle_memory
```

### 5. Initialize the database

```bash
npm run db:init --prefix server
```

This creates the required database tables and initializes the demo user.

### 6. Start the application

From the root directory:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Architecture

Muscle Memory uses a client-server and layered architecture. The application separates the user interface, business logic, and database access into the following:

- **WorkoutUI:** React user interface.
- **WorkoutService:** Workout creation, exercise management, and validation.
- **WorkoutRepository:** Database persistence and retrieval.
- **UserService:** User-related functionality.
- **ProgressService:** Workout statistics and personal records.

## Prototype Limitations

This prototype focuses on the Record Workout use case.

The following features have not yet been implemented:

- Account registration and authentication
- Progress graphs
- Personal trainer functionality
- Offline storage and synchronization
- Exercise library and custom exercise selection
- Editing and deleting completed workouts

The application currently uses a shared demo account.

## Documentation

Assignments 1–3, including the Software Requirements Specification, UML models, and system design, are located in the `docs` directory.

## Author

Gavin Murdock
