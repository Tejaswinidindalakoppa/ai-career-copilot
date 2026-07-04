package com.careercopilot.controller;

import com.careercopilot.service.RecommendationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping("/companies")
    public ResponseEntity<List<RecommendationService.CompanyTier>> getCompanies(@RequestParam String role) {
        List<RecommendationService.CompanyTier> companies = recommendationService.getCompaniesByRole(role);
        return ResponseEntity.ok(companies);
    }

    @GetMapping("/interview-prep")
    public ResponseEntity<List<String>> getInterviewPrep(@RequestParam String role) {
        List<String> topics = recommendationService.getInterviewPrepChecklist(role);
        return ResponseEntity.ok(topics);
    }
}
