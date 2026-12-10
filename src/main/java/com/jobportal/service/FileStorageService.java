package com.jobportal.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path uploadDirectory =
        Paths.get("uploads").toAbsolutePath().normalize();

    public FileStorageService() throws IOException {
        Files.createDirectories(uploadDirectory);
    }

    public String saveFile(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Resume is required");
        }

        String originalName = file.getOriginalFilename();

        if (originalName == null || !originalName.contains(".")) {
            throw new IllegalArgumentException("Invalid filename");
        }

        String extension = originalName
            .substring(originalName.lastIndexOf("."))
            .toLowerCase();

        if (!extension.matches("\\.(pdf|doc|docx)")) {
            throw new IllegalArgumentException(
                "Only PDF, DOC and DOCX files are allowed"
            );
        }

        String storedName = UUID.randomUUID() + extension;

        Path target = uploadDirectory.resolve(storedName).normalize();

        if (!target.startsWith(uploadDirectory)) {
            throw new IllegalArgumentException("Invalid file path");
        }

        Files.copy(file.getInputStream(), target);

        return target.toString();
    }
}