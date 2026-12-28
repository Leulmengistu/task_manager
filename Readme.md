# Task Manager

A full-stack task management application built with React, Spring Boot, and PostgreSQL.

## Technologies
- React + Vite
- Spring Boot
- PostgreSQL
- Docker & Docker Compose

## Configuration

Create a `.env` file in the project root:

```env
POSTGRES_DB=task_manager
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
```

## Run with Docker

```bash
docker compose up --build
```

## Run Manually

**1. Start PostgreSQL**

Create a database named `integration_practice` and configure the database credentials in `backend/src/main/resources/application.properties`.

**2. Start the backend**

```bash
cd backend
./mvnw spring-boot:run
```

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

**3. Start the frontend**

```bash
cd frontend
npm install
npm run dev
```

## Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:8080/api/tasks

## Stop Docker Containers

```bash
docker compose down
```