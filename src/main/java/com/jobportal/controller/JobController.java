package com.jobportal.controller;

import com.jobportal.entity.Job;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.ApplicationRepository;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = {
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "http://localhost:8080"
})
public class JobController {

    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    public JobController(
            JobRepository jobRepository,
            ApplicationRepository applicationRepository) {
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    @GetMapping
    public List<Job> getJobs(
            @RequestParam(required = false) String search) {

        if (search == null || search.isBlank()) {
            return jobRepository.findAll();
        }

        return jobRepository
                .findByTitleContainingIgnoreCaseOrLocationContainingIgnoreCaseOrCategoryContainingIgnoreCase(
                        search, search, search
                );
    }

    @PostMapping
    public Job createJob(@RequestBody Job job) {
        job.setId(null);
        return jobRepository.save(job);
    }

    @PutMapping("/{id}")
    public Job updateJob(
            @PathVariable Long id,
            @RequestBody Job updatedJob) {

        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Job not found"
                ));

        job.setTitle(updatedJob.getTitle());
        job.setCompany(updatedJob.getCompany());
        job.setLocation(updatedJob.getLocation());
        job.setCategory(updatedJob.getCategory());
        job.setType(updatedJob.getType());
        job.setDescription(updatedJob.getDescription());

        return jobRepository.save(job);
    }

    @DeleteMapping("/{id}")
    public void deleteJob(@PathVariable Long id) {

        if (!jobRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Job not found"
            );
        }

        if (applicationRepository.existsByJob_Id(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cannot delete a job with existing applications"
            );
        }

        jobRepository.deleteById(id);
    }
}
