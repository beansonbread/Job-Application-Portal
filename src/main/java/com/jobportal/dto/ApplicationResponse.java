package com.jobportal.dto;

import com.jobportal.entity.Application;

public record ApplicationResponse(
    Long id,
    Long jobId,
    String applicantName,
    String email,
    String resumeFileName,
    String status
) {
    public static ApplicationResponse from(Application app) {
        return new ApplicationResponse(
            app.getId(),
            app.getJob().getId(),
            app.getApplicantName(),
            app.getEmail(),
            app.getResumeFileName(),
            app.getStatus().name()
        );
    }
}