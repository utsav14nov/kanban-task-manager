# Kanban Task Manager

A full-stack Kanban board application built with React, TypeScript, Express.js, and PostgreSQL. Manage your tasks, columns, and boards with a modern, responsive UI.

## Features

- ✅ Create and manage multiple boards
- ✅ Add columns to boards
- ✅ Create tasks with details (title, description, assignee, dates, status)
- ✅ Edit tasks inline
- ✅ Dark/Light theme support
- ✅ Responsive design for mobile and desktop

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- TailwindCSS

### Backend
- Node.js
- Express.js
- TypeScript
- PostgreSQL
- pg (PostgreSQL client)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v12 or higher)
- **Git**

## Database Setup

1. **Install PostgreSQL** (if not already installed)
   ```bash
   # macOS (using Homebrew)
   brew install postgresql
   brew services start postgresql
   
   # Ubuntu/Debian
   sudo apt-get install postgresql postgresql-contrib
   sudo systemctl start postgresql
   
   # Windows - Download from https://www.postgresql.org/download/windows/
   ```

2. **Create a database**
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create database
   CREATE DATABASE kanban;
   
   # Exit psql
   \q
   ```

   The application will automatically create tables on first run if they don't exist.

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kanban-task-manager
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

## Configuration

### Backend Environment Variables

1. Navigate to the `backend` directory
2. Copy the example environment file:
   ```bash
   cp env.example .env
   ```

3. Edit `.env` and set your database connection:
   ```env
   PORT=4000
   DATABASE_URL=postgres://postgres:postgres@localhost:5432/kanban
   ```
   
   Replace the database credentials with your PostgreSQL username, password, and database name.

### Frontend Environment Variables

1. Navigate to the `frontend` directory
2. Create a `.env.local` file:
   ```bash
   touch .env.local
   ```

3. Add the backend API URL:
   ```env
   VITE_API_BASE_URL=http://localhost:4000
   ```

## Running the Application

### Development Mode

You'll need to run both the backend and frontend servers simultaneously.

#### Terminal 1 - Backend Server

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:4000`

#### Terminal 2 - Frontend Server

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:3000` (or the next available port)

### Production Mode

#### Build Backend

```bash
cd backend
npm run build
npm start
```

#### Build Frontend

```bash
cd frontend
npm run build
npm run preview
```

## Project Structure

```
kanban-task-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── db.ts          # Database connection
│   │   └── index.ts        # Server entry point
│   ├── sql/
│   │   └── init.sql       # SQL schema (optional, auto-created)
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/        # React context providers
│   │   ├── config/        # API configuration
│   │   ├── data/          # Data fetching utilities
│   │   └── types.ts       # TypeScript types
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## API Endpoints

### Boards
- `GET /api/boards` - Get all boards with columns and tasks
- `GET /api/boards/:id` - Get a specific board by ID
- `POST /api/boards` - Create a new board
  ```json
  {
    "name": "Board Name"
  }
  ```

### Columns
- `POST /api/columns` - Create a new column
  ```json
  {
    "name": "Column Name",
    "board_id": 1
  }
  ```

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get a specific task by ID
- `POST /api/tasks` - Create a new task
  ```json
  {
    "name": "Task Title",
    "description": "Task description",
    "assignee_name": "John Doe",
    "start_date": "2024-01-01",
    "end_date": "2024-01-31",
    "status": "Todo",
    "board_id": 1,
    "column_id": 1
  }
  ```
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Troubleshooting

### Database Connection Issues

- Ensure PostgreSQL is running:
  ```bash
  # macOS
  brew services list
  
  # Linux
  sudo systemctl status postgresql
  ```

- Verify database credentials in `backend/.env`
- Check if the database exists:
  ```bash
  psql -U postgres -l
  ```

### Port Already in Use

- Change the backend port in `backend/.env`
- Update `VITE_API_BASE_URL` in `frontend/.env.local` accordingly

### CORS Issues

- Ensure the frontend URL matches the backend CORS configuration
- Check that `VITE_API_BASE_URL` is correctly set

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For issues and questions, please open an issue on the repository.

