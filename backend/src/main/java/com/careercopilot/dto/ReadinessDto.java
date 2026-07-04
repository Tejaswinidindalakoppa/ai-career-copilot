package com.careercopilot.dto;

import java.time.LocalDateTime;

public class ReadinessDto {

    public static class ReadinessRequest {
        private Long roleId;
        private Long resumeId;

        public ReadinessRequest() {}

        public ReadinessRequest(Long roleId, Long resumeId) {
            this.roleId = roleId;
            this.resumeId = resumeId;
        }

        public Long getRoleId() { return roleId; }
        public void setRoleId(Long roleId) { this.roleId = roleId; }
        public Long getResumeId() { return resumeId; }
        public void setResumeId(Long resumeId) { this.resumeId = resumeId; }
    }

    public static class ReadinessResponse {
        private Long id;
        private Long userId;
        private Long roleId;
        private String roleName;
        private int resumeScore;
        private int skillsScore;
        private int projectsScore;
        private int interviewScore;
        private int consistencyScore;
        private int overallScore;
        private LocalDateTime createdAt;

        public ReadinessResponse() {}

        public ReadinessResponse(Long id, Long userId, Long roleId, String roleName, int resumeScore, int skillsScore, int projectsScore, int interviewScore, int consistencyScore, int overallScore, LocalDateTime createdAt) {
            this.id = id;
            this.userId = userId;
            this.roleId = roleId;
            this.roleName = roleName;
            this.resumeScore = resumeScore;
            this.skillsScore = skillsScore;
            this.projectsScore = projectsScore;
            this.interviewScore = interviewScore;
            this.consistencyScore = consistencyScore;
            this.overallScore = overallScore;
            this.createdAt = createdAt;
        }

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        public Long getRoleId() { return roleId; }
        public void setRoleId(Long roleId) { this.roleId = roleId; }
        public String getRoleName() { return roleName; }
        public void setRoleName(String roleName) { this.roleName = roleName; }
        public int getResumeScore() { return resumeScore; }
        public void setResumeScore(int resumeScore) { this.resumeScore = resumeScore; }
        public int getSkillsScore() { return skillsScore; }
        public void setSkillsScore(int skillsScore) { this.skillsScore = skillsScore; }
        public int getProjectsScore() { return projectsScore; }
        public void setProjectsScore(int projectsScore) { this.projectsScore = projectsScore; }
        public int getInterviewScore() { return interviewScore; }
        public void setInterviewScore(int interviewScore) { this.interviewScore = interviewScore; }
        public int getConsistencyScore() { return consistencyScore; }
        public void setConsistencyScore(int consistencyScore) { this.consistencyScore = consistencyScore; }
        public int getOverallScore() { return overallScore; }
        public void setOverallScore(int overallScore) { this.overallScore = overallScore; }
        public LocalDateTime getCreatedAt() { return createdAt; }
        public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    }
}
