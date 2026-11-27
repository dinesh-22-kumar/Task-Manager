# TaskFlow — Full Stack Task Manager

A full-stack CRUD Task Manager built with **React.js (Vite)**, **Spring Boot (Java)**, and **MySQL**.

## Tech Stack
- **Frontend:** React.js, Axios, CSS3
- **Backend:** Java, Spring Boot, Spring Data JPA, Jakarta Validation
- **Database:** MySQL 8

## REST API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Fetch all tasks |
| `GET` | `/api/tasks/{id}` | Fetch a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/{id}` | Update title, description, or status |
| `DELETE` | `/api/tasks/{id}` | Delete a task |

## How to Run Locally
1. **Database:** Create database `taskdb` in MySQL (`CREATE DATABASE taskdb;`).
2. **Backend:**
   ```bash
   cd backend
   ./mvnw spring-boot:run