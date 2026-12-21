# Expense Tracker

A simple app to record daily expenses by category and see where the money goes.

## Features

- Add an expense with a name, amount and category
- List all expenses with a running total
- Delete an expense
- Server-side validation with clear error messages
- Data stored in MySQL, so it survives a page refresh

## Tech Stack

| Layer    | Technology                                   |
|----------|----------------------------------------------|
| Frontend | HTML, CSS, JavaScript (fetch API), nginx     |
| Backend  | Java 25, Spring Boot 4, Spring Data JPA      |
| Database | MySQL 8                                      |
| DevOps   | Docker, Docker Compose, Jenkins              |

## Project Structure

```
expense-tracker/
├── compose.yaml
├── Jenkinsfile              CI pipeline that builds both images
├── jenkins/                 Jenkins running in Docker
├── backend/Spring-boot/     Spring Boot REST API
└── frontend/javascript/     Plain JavaScript frontend
```

## API

Base URL: `http://localhost:8080/api/expenses`

| Method | Endpoint     | Description         | Success | Errors   |
|--------|--------------|---------------------|---------|----------|
| GET    | `/`          | List all expenses   | 200     |          |
| GET    | `/{id}`      | Get one expense     | 200     | 404      |
| POST   | `/`          | Create an expense   | 201     | 400      |
| PUT    | `/{id}`      | Update an expense   | 200     | 400, 404 |
| DELETE | `/{id}`      | Delete an expense   | 204     | 404      |

Example request body:

```json
{
  "name": "Lunch",
  "amount": 12.50,
  "category": "Food"
}
```

## Running with Docker

Requires Docker Desktop.

```bash
docker compose up --build
```

Then open http://localhost:5500.

| Service  | Port |
|----------|------|
| Frontend | 5500 |
| Backend  | 8080 |
| MySQL    | 3307 |

Stop with `docker compose down`. Data is kept in the `mysql-data` volume.

## Running Locally

Requires Java 25 and MySQL 8 running on port 3306.

1. Start the backend:

   ```bash
   cd backend/Spring-boot
   ./mvnw spring-boot:run
   ```

   The database `expense_tracker` is created automatically. Default credentials are `root` / `root`, which can be changed with the `SPRING_DATASOURCE_USERNAME` and `SPRING_DATASOURCE_PASSWORD` environment variables.

2. Open `frontend/javascript/index.html` with a local server on port 5500 (for example the VS Code Live Server extension).
