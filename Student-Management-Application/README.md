# Student Management Application

A full-stack Student Management System built using React, Spring Boot, and MySQL. It supports creating, viewing, updating, and deleting student records.

## Features
- Display all student records
- Add a student
- Update student details
- Delete a student
- React frontend connected to Spring Boot REST APIs using Axios
- MySQL database persistence
- Basic server-side input validation and duplicate-email handling

## Technologies
- Frontend: React 18, Vite, Axios, CSS
- Backend: Java 21, Spring Boot 3.5.7, Spring Web, Spring Data JPA, Bean Validation
- Database: MySQL
- Tools: VS Code / IntelliJ IDEA, Postman, Git, GitHub

## Project structure
```text
Student-Management-Application/
├── student-backend/
└── student-frontend/
```

## Database setup
1. Start your MySQL server.
2. Open `student-backend/src/main/resources/application.properties`.
3. Set `spring.datasource.username` and `spring.datasource.password` to your local MySQL credentials.
4. The application is configured to create the `student_db` database if it does not exist. Hibernate creates/updates the `students` table.

Do not commit real database passwords to a public GitHub repository.

## Run the backend
Requirements: JDK 21 and Maven (or import the project as an existing Maven project in your IDE).

From the `student-backend` folder:
```bash
mvn spring-boot:run
```
The backend runs at `http://localhost:8080`.

## Run the frontend
Requirements: Node.js and npm.

Open a second terminal and run:
```bash
cd student-frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

Start MySQL and the backend before using the frontend.

## REST API endpoints
Base URL: `http://localhost:8080/api/students`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/{id}` | Update a student |
| DELETE | `/api/students/{id}` | Delete a student |

### Example POST/PUT JSON
```json
{
  "name": "Asha Patil",
  "email": "asha@example.com",
  "course": "MSc Computer Science"
}
```

## Test with Postman
1. Start MySQL and the backend.
2. Send `GET http://localhost:8080/api/students`.
3. Send a `POST` request to the same URL with Body > raw > JSON and the example above.
4. Copy the returned `id`, then test `PUT http://localhost:8080/api/students/{id}`.
5. Test `DELETE http://localhost:8080/api/students/{id}`.
6. Try a missing name or invalid email to verify validation.

Expected successful status codes: GET `200`, POST `201`, PUT `200`, DELETE `204`. Missing student returns `404`; invalid input returns `400`; duplicate email returns `409`.

## GitHub upload
Create an empty GitHub repository, then run these commands from the project root:
```bash
git init
git add .
git commit -m "Create Student Management Application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/Student-Management-Application.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username and use your actual repository URL.

## Notes
- The frontend expects the backend at `http://localhost:8080`.
- CORS is configured for the Vite development URL `http://localhost:5173`.
- The database password in `application.properties` is a placeholder and must be changed locally.
