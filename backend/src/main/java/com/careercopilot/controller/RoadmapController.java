package com.careercopilot.controller;

import com.careercopilot.dto.RoadmapDto.*;
import com.careercopilot.entity.Resume;
import com.careercopilot.entity.Role;
import com.careercopilot.entity.User;
import com.careercopilot.repository.RoleRepository;
import com.careercopilot.service.ResumeService;
import com.careercopilot.service.RoadmapService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/roadmap")
public class RoadmapController {

    private final RoadmapService roadmapService;
    private final ResumeService resumeService;
    private final RoleRepository roleRepository;

    public RoadmapController(RoadmapService roadmapService, ResumeService resumeService, RoleRepository roleRepository) {
        this.roadmapService = roadmapService;
        this.resumeService = resumeService;
        this.roleRepository = roleRepository;
    }

    @PostMapping("/generate")
    public ResponseEntity<?> generateRoadmap(
            @AuthenticationPrincipal User user,
            @RequestBody RoadmapRequest request) {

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

        RoadmapResponse response = roadmapService.generateAndSaveRoadmap(user, resume, role);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getRoadmap(
            @AuthenticationPrincipal User user,
            @PathVariable Long userId) {

        if (!user.getId().equals(userId)) {
            return ResponseEntity.status(403).body("Access denied to view this roadmap.");
        }

        return roadmapService.getLatestRoadmap(userId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
