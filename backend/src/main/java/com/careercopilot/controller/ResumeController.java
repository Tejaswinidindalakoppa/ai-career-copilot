package com.careercopilot.controller;

import com.careercopilot.entity.Resume;
import com.careercopilot.entity.User;
import com.careercopilot.service.ResumeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/resume")
public class ResumeController {

    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadResume(
            @AuthenticationPrincipal User user,
            @RequestParam("file") MultipartFile file) {
        try {
            Resume resume = resumeService.uploadResume(user, file);

            Map<String, Object> response = new HashMap<>();
            response.put("id", resume.getId());
            response.put("fileName", resume.getFileName());
            response.put("uploadedAt", resume.getUploadedAt());
            // We can also extract the text preview
            String preview = resume.getRawText();
            if (preview.length() > 500) {
                preview = preview.substring(0, 500) + "...";
            }
            response.put("preview", preview);

            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        } catch (IOException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to parse PDF file: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getResume(@PathVariable Long id) {
        return resumeService.getResume(id)
                .map(resume -> {
                    Map<String, Object> response = new HashMap<>();
                    response.put("id", resume.getId());
                    response.put("fileName", resume.getFileName());
                    response.put("rawText", resume.getRawText());
                    response.put("uploadedAt", resume.getUploadedAt());
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/latest")
    public ResponseEntity<?> getLatestResume(@AuthenticationPrincipal User user) {
        return resumeService.getLatestResumeForUser(user.getId())
                .map(resume -> {
                    Map<String, Object> response = new HashMap<>();
                    response.put("id", resume.getId());
                    response.put("fileName", resume.getFileName());
                    response.put("rawText", resume.getRawText());
                    response.put("uploadedAt", resume.getUploadedAt());
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
// Wait, map helper map.put is standard, but map.add is not. Let's fix that!
// Java Map uses put, not add. I will make sure we use put.
