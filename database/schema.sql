-- Job Application Portal: MySQL 8 schema
-- Run as an admin user. Hibernate (ddl-auto=update) would also create these tables automatically.

CREATE DATABASE IF NOT EXISTS jobportal;

CREATE USER IF NOT EXISTS 'appuser'@'localhost' IDENTIFIED BY 'StrongPassword123!';
GRANT ALL PRIVILEGES ON jobportal.* TO 'appuser'@'localhost';
FLUSH PRIVILEGES;

USE jobportal;

CREATE TABLE IF NOT EXISTS jobs (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    title       VARCHAR(255),
    company     VARCHAR(255),
    location    VARCHAR(255),
    category    VARCHAR(255),
    type        VARCHAR(255),
    description TEXT,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS applications (
    id               BIGINT       NOT NULL AUTO_INCREMENT,
    job_id           BIGINT       NOT NULL,
    applicant_name   VARCHAR(255),
    email            VARCHAR(255),
    resume_file_name VARCHAR(255),
    resume_path      VARCHAR(255),
    status           ENUM('Applied','Interview','Rejected','Hired') DEFAULT 'Applied',
    PRIMARY KEY (id),
    CONSTRAINT fk_applications_job FOREIGN KEY (job_id) REFERENCES jobs (id)
);