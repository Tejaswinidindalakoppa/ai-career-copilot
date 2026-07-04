package com.careercopilot.controller;

import com.careercopilot.dto.ReadinessDto.*;
import com.careercopilot.entity.ReadinessScore;
import com.careercopilot.entity.Resume;
import com.careercopilot.entity.Role;
import com.careercopilot.entity.User;
import com.careercopilot.repository.RoleRepository;
import com.careercopilot.service.ReadinessService;
import com.careercopilot.service.ResumeService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/readiness")
public class ReadinessController {

    private final ReadinessService readinessService;
    private final ResumeService resumeService;
    private final RoleRepository roleRepository;

    public ReadinessController(ReadinessService readinessService, ResumeService resumeService, RoleRepository roleRepository) {
        this.readinessService = readinessService;
        this.resumeService = resumeService;
        this.roleRepository = roleRepository;
    }

    @PostMapping("/calculate")
    public ResponseEntity<?> calculateScore(
            @AuthenticationPrincipal User user,
            @RequestBody ReadinessRequest request) {

        Resume resume;
        if (request.getResumeId() == null) {
            resume = resumeService.getLatestResumeForUser(user.getId())
                    .orElseThrow(() -> new IllegalArgumentException("No resume found. Please upload a resume first."));
        } else {
            resume = resumeService.getResume(request.getResumeId())
                    .orElseThrow(() -> new IllegalArgumentException("Resume not found with ID: " + request.getResumeId()));
            if (!resume.getUser().getId().equals(user.getId())) {
                return ResponseEntity.status(403).body("Access denied to this resume.");
            }
        }

        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new IllegalArgumentException("Role not found with ID: " + request.getRoleId()));

        ReadinessScore savedScore = readinessService.calculateAndSaveScore(user, resume, role);
        ReadinessResponse response = mapToResponse(savedScore);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{userId}/history")
    public ResponseEntity<?> getHistory(
            @AuthenticationPrincipal User user,
            @PathVariable Long userId) {

        if (!user.getId().equals(userId)) {
            return ResponseEntity.status(403).body("Access denied to view this history.");
        }

        List<ReadinessScore> history = readinessService.getScoreHistory(userId);
        List<ReadinessResponse> responseList = history.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(responseList);
    }

    private ReadinessResponse mapToResponse(ReadinessScore score) {
        return new ReadinessResponse(
                score.getId(),
                score.getUser().getId(),
                score.getRole().getId(),
                score.getRole().getRoleName(),
                score.getResumeScore(),
                score.getSkillsScore(),
                score.getProjectsScore(),
                score.getInterviewScore(),
                score.getConsistencyScore(),
                score.getOverallScore(),
                score.getCreatedAt()
        );
    }
}
