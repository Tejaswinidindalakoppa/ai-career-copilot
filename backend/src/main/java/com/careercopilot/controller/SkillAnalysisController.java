package com.careercopilot.controller;

import com.careercopilot.dto.AnalysisDto.*;
import com.careercopilot.entity.Resume;
import com.careercopilot.entity.Role;
import com.careercopilot.entity.User;
import com.careercopilot.repository.RoleRepository;
import com.careercopilot.service.ResumeService;
import com.careercopilot.service.SkillAnalysisService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analysis")
public class SkillAnalysisController {

    private final SkillAnalysisService skillAnalysisService;
    private final ResumeService resumeService;
    private final RoleRepository roleRepository;

    public SkillAnalysisController(SkillAnalysisService skillAnalysisService, ResumeService resumeService, RoleRepository roleRepository) {
        this.skillAnalysisService = skillAnalysisService;
        this.resumeService = resumeService;
        this.roleRepository = roleRepository;
    }

    @PostMapping("/extract-skills")
    public ResponseEntity<?> extractSkills(
            @AuthenticationPrincipal User user,
            @RequestBody Map<String, Long> requestBody) {
        
        Long resumeId = requestBody.get("resumeId");
        Resume resume;
        
        if (resumeId == null) {
            resume = resumeService.getLatestResumeForUser(user.getId())
                    .orElseThrow(() -> new IllegalArgumentException("No resume found. Please upload a resume first."));
        } else {
            resume = resumeService.getResume(resumeId)
                    .orElseThrow(() -> new IllegalArgumentException("Resume not found with ID: " + resumeId));
            if (!resume.getUser().getId().equals(user.getId())) {
                return ResponseEntity.status(403).body("Access denied to this resume.");
            }
        }

        List<String> skills = skillAnalysisService.extractSkills(resume);
        ExtractSkillsResponse response = new ExtractSkillsResponse(resume.getId(), resume.getFileName(), skills);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/gap-report")
    public ResponseEntity<?> getGapReport(
            @AuthenticationPrincipal User user,
            @RequestBody GapReportRequest request) {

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

        GapReportResponse response = skillAnalysisService.calculateGapReport(resume, role);
        return ResponseEntity.ok(response);
    }
}
