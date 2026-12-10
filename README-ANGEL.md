# Job Application Portal – Angel's frontend
Group 6 | Frontend Developer / UI/UX

## What I worked on
I created the layout and frontend functionality of the job application portal using HTML, CSS and JavaScript. The design uses a simple pink and white colour scheme, clear navigation and responsive layouts. The frontend has four sections: Find Jobs, Applications, Post a Job and Admin.

## How to open the frontend
1. Extract the ZIP file.
2. Open the folder in VS Code.
3. Open `src/main/resources/static/index.html` with the Live Server extension, or open a terminal in the extracted folder and run:
   ```
   python -m http.server 5500 --directory src/main/resources/static
   ```
   On Windows, use `py` instead of `python` if needed.
4. Go to `http://localhost:5500` in your browser. No MySQL or Java is required for this demo.

Demo mode uses fictional sample jobs and browser local storage. Selecting a resume validates the filename extension and size and records the filename, not the file itself. Actual file transfer and database storage require Ashley's backend. Use fake applicant information only. The admin tab and email filter are not authentication. To clear the sample changes, clear the website's local storage in browser settings or developer tools.

## Connecting to Ashley's Spring Boot project
Copy these three files into the existing project's `src/main/resources/static/` folder (preserve the rest of Ashley's project). Confirm the following proposed API contract with Ashley before changing `DEMO_MODE` to `false` at the top of `app.js`. Start Spring Boot with its MySQL configuration, then visit `http://localhost:8080/` (or the configured port). This is a proposed integration, not a verified backend implementation. If her URLs or Java entity fields differ, update the API calls and the corresponding frontend field names.

| Method | Endpoint | Expected data |
|---|---|---|
| GET | /api/jobs | JSON array of jobs |
| POST | /api/jobs | JSON job (without id) |
| PUT | /api/jobs/{id} | JSON job (without id) |
| DELETE | /api/jobs/{id} | Empty or JSON response |
| GET | /api/applications | JSON array of applications |
| POST | /api/applications | Multipart form: jobId, applicantName, email, resume |
| PATCH | /api/applications/{id}/status | JSON object, e.g. `{"status":"Interview"}` |

Job object example:
```json
{"id":1,"title":"Junior Web Developer","company":"North Tech","location":"Toronto, ON","category":"Technology","type":"Full-time","description":"Help maintain websites."}
```
Application object example:
```json
{"id":1,"jobId":1,"applicantName":"Jamie Lee","email":"jamie@example.com","resumeFileName":"sample-resume.pdf","status":"Applied"}
```
Valid status strings: Applied, Interview, Rejected, Hired. If Ashley uses uppercase Java enum values, map those values in app.js or the backend DTO. Return JSON arrays for both GET endpoints and JSON or an empty response for mutations. The backend must validate fields, enforce file upload limits, store resumes, enforce authorization and handle foreign keys. The demo prevents deleting jobs with existing applications.

## Screenshot and testing checklist
Take actual browser screenshots once the team has connected and tested the backend. The assignment requires screenshots of all implemented functionalities. Use fictional data.

- [ ] Find Jobs: show all available jobs.
- [ ] Search: enter a job title, location or category and show matching results.
- [ ] Apply Now: enter a sample applicant name/email, select a small PDF, and submit.
- [ ] Applications: confirm the new entry shows Applied and the resume filename.
- [ ] Post a Job: enter a new job and publish; verify it appears in Find Jobs.
- [ ] Admin: edit a job and save; delete a job without any applications.
- [ ] Admin: change a submitted application to Interview, Rejected or Hired.
- [ ] Applications: verify the updated status appears.
- [ ] Refresh and verify persistence (local storage in demo; MySQL in final version).
- [ ] Resize the browser to a mobile width and check the layout.

Validation performed while preparing this ZIP: JavaScript syntax check passed. Browser navigation was blocked by the execution environment, so interactive testing and screenshots could not be completed here. No screenshots are included. Verify all steps above before submission.

## Short presentation notes (Angel)
For my part, I was responsible for the frontend and UI/UX design. I used HTML for the structure of the website, CSS for the layout and styling, and JavaScript for the interactive features. I wanted the website to be simple to navigate, so I separated it into four sections. Users can browse jobs, filter them by title, location or category, and fill out an application form with a resume. Companies can post job openings, and the admin section provides options to manage listings and update application statuses. I also made the layout responsive so it can be used on different screen sizes. The frontend is designed to communicate with the Spring Boot backend using REST API requests.

Once Ashley connects and tests the backend, you can explain that the API sends and retrieves data from MySQL. Until then, describe the frontend as a standalone demo only.
