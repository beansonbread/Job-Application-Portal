-- Job Application Portal: sample data for demos
USE jobportal;

INSERT INTO jobs (title, company, location, category, type, description) VALUES
('Junior Java Developer', 'North Tech', 'Toronto, ON', 'Technology', 'Full-time', 'Build and maintain Spring Boot services and REST APIs with a friendly team. Experience with Java, SQL and Git is an asset.'),
('Retail Sales Associate', 'Maple Market', 'Mississauga, ON', 'Retail', 'Part-time', 'Help customers, restock shelves and run the till. Evening and weekend shifts, no experience needed.'),
('Business Analyst Intern', 'Lakeshore Consulting', 'Toronto, ON', 'Business', 'Internship', 'Support the team by gathering requirements, building reports and preparing client presentations over a 4-month term.'),
('Registered Nurse', 'Riverside Health', 'Ottawa, ON', 'Healthcare', 'Full-time', 'Provide patient care on a busy medical floor. Current CNO registration required.'),
('UX Design Contractor', 'Pixel Studio', 'Remote', 'Other', 'Contract', 'Design wireframes and prototypes for a new mobile app on a 6-month contract.');

-- Sample applications (resume files are placeholders; new applications saved through the app store real files in uploads/)
INSERT INTO applications (job_id, applicant_name, email, resume_file_name, resume_path, status) VALUES
(1, 'Sam Rivera', 'sam.rivera@example.com', 'sample-resume.pdf', 'uploads/sample-resume.pdf', 'Applied'),
(1, 'Jordan Lee', 'jordan.lee@example.com', 'sample-resume.pdf', 'uploads/sample-resume.pdf', 'Interview'),
(3, 'Priya Patel', 'priya.patel@example.com', 'sample-resume.pdf', 'uploads/sample-resume.pdf', 'Hired');