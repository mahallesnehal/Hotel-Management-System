Hotel Management System (Spring Boot + React + MySQL)
----------------------------------------------------
Structure:
- backend/ : Spring Boot application (port 8080)
- frontend/: React app (port 3000)
- database.sql : schema + sample data

Quick start:
1. Create MySQL database using database.sql or update application.properties to match your DB.
2. Backend:
   - cd backend
   - mvn spring-boot:run
3. Frontend:
   - cd frontend
   - npm install
   - npm start

Notes:
- Update spring.datasource.* in backend/src/main/resources/application.properties for your DB credentials.
- This is a minimal starter project for CRUD on rooms. You can extend with bookings, users, authentication, UI improvements, etc.
