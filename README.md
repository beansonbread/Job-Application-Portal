# Job Application Portal

## Prerequisites

- Java 25
- MySQL 8 or later
- No separate Maven installation is required because the project includes the Maven wrapper

## Create the database

Start MySQL, then run the scripts in the `database/` folder from the project root:
 
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample-data.sql   # optional: demo jobs and applications (run once)
```
 
- `schema.sql` creates the `jobportal` database, the `appuser` account and the `jobs` and `applications` tables.
- `sample-data.sql` adds 5 sample jobs and 3 sample applications for demos.
 
The credentials match `src/main/resources/application.properties`. Hibernate also creates any missing tables automatically when the app starts.

## Run the application

From the project root:

### Windows Command Prompt

```bat
mvnw.cmd spring-boot:run
```

### Windows PowerShell or macOS/Linux

```bash
./mvnw spring-boot:run
```

Wait until Spring Boot reports that the application has started, then open:

<http://localhost:8080/>

The server uses port `8080` by default.

To stop the application, press `Ctrl+C` in the terminal.

## Build and run the JAR

```bash
./mvnw clean package
java -jar target/job-application-portal-0.0.1-SNAPSHOT.jar
```

On Windows Command Prompt, use `mvnw.cmd` instead of `./mvnw`.

## Using the application

- **Find Jobs**: browse and search available jobs.
- **Applications**: view submitted applications and their statuses.
- **Post a Job**: create a new job listing.
- **Admin**: edit or delete jobs and update application statuses.

Resume uploads are saved in the `uploads/` directory. PDF, DOC, and DOCX files are accepted, with a 5 MB maximum file size.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/jobs` | List jobs |
| POST | `/api/jobs` | Create a job |
| PUT | `/api/jobs/{id}` | Update a job |
| DELETE | `/api/jobs/{id}` | Delete a job |
| GET | `/api/applications` | List applications |
| POST | `/api/applications` | Submit an application as multipart form data |
| PATCH | `/api/applications/{id}/status` | Update an application status |

## Team contributions
 
| Team member | What they worked on |
|---|---|
| Ashley | Backend: Spring Boot API, MySQL database |
| Angel | Frontend: web pages, styling and user interface |

## Screenshots
 
**Find Jobs**
 
![alt text](screenshots/image.png)
 
**Apply for a job**
 
![alt text](screenshots/image-1.png)
 
**Applications and status**
 
![alt text](screenshots/image-2.png)
 
**Post a Job**
 
![alt text](screenshots/image-3.png)
 
**Admin**
 
![alt text](screenshots/image-4.png)