package com.jobportal.controller;

import com.jobportal.entity.*;
import com.jobportal.repository.*;
import com.jobportal.service.FileStorageService;
import com.jobportal.dto.ApplicationResponse;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final FileStorageService fileStorageService;

    public ApplicationController(
            ApplicationRepository applicationRepository,
            JobRepository jobRepository,
            FileStorageService fileStorageService) {

        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
        this.fileStorageService = fileStorageService;
    }

    @GetMapping
    public List<ApplicationResponse> getApplications() {
        return applicationRepository
            .findAllByOrderByIdDesc()
            .stream()
            .map(ApplicationResponse::from)
            .toList();
    }

    @PostMapping(consumes = "multipart/form-data")
    public ApplicationResponse applyForJob(
            @RequestParam("jobId") Long jobId,
            @RequestParam("applicantName") String applicantName,
            @RequestParam("email") String email,
            @RequestParam("resume") MultipartFile resume) {

        if (applicantName.isBlank() || email.isBlank()
                || !email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Valid applicant name and email are required"
            );
        }

        Job job = jobRepository.findById(jobId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Job not found"
            ));

        try {
            String savedPath = fileStorageService.saveFile(resume);

            Application application = new Application();

            application.setJob(job);
            application.setApplicantName(applicantName.trim());
            application.setEmail(email.trim());
            application.setResumeFileName(resume.getOriginalFilename());
            application.setResumePath(savedPath);
            application.setStatus(ApplicationStatus.Applied);

            return ApplicationResponse.from(
                applicationRepository.save(application)
            );

        } catch (IOException | IllegalArgumentException e) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Resume upload failed: " + e.getMessage()
            );
        }
    }

    @PatchMapping("/{id}/status")
    public ApplicationResponse updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        Application application = applicationRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Application not found"
            ));

        try {
            ApplicationStatus status =
                ApplicationStatus.valueOf(request.get("status"));

            application.setStatus(status);

            return ApplicationResponse.from(
                applicationRepository.save(application)
            );

        } catch (IllegalArgumentException | NullPointerException e) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Invalid application status"
            );
        }
    }
}