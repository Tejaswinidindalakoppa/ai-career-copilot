package com.careercopilot.dto;

import java.util.List;

public class AnalysisDto {

    public static class ExtractSkillsResponse {
        private Long resumeId;
        private String fileName;
        private List<String> extractedSkills;

        public ExtractSkillsResponse() {}

        public ExtractSkillsResponse(Long resumeId, String fileName, List<String> extractedSkills) {
            this.resumeId = resumeId;
            this.fileName = fileName;
            this.extractedSkills = extractedSkills;
        }

        public Long getResumeId() { return resumeId; }
        public void setResumeId(Long resumeId) { this.resumeId = resumeId; }
        public String getFileName() { return fileName; }
        public void setFileName(String fileName) { this.fileName = fileName; }
        public List<String> getExtractedSkills() { return extractedSkills; }
        public void setExtractedSkills(List<String> extractedSkills) { this.extractedSkills = extractedSkills; }
    }

    public static class GapReportResponse {
        private List<String> matchedSkills;
        private List<String> missingSkills;
        private double matchPercentage;

        public GapReportResponse() {}

        public GapReportResponse(List<String> matchedSkills, List<String> missingSkills, double matchPercentage) {
            this.matchedSkills = matchedSkills;
            this.missingSkills = missingSkills;
            this.matchPercentage = matchPercentage;
        }

        public List<String> getMatchedSkills() { return matchedSkills; }
        public void setMatchedSkills(List<String> matchedSkills) { this.matchedSkills = matchedSkills; }
        public List<String> getMissingSkills() { return missingSkills; }
        public void setMissingSkills(List<String> missingSkills) { this.missingSkills = missingSkills; }
        public double getMatchPercentage() { return matchPercentage; }
        public void setMatchPercentage(double matchPercentage) { this.matchPercentage = matchPercentage; }
    }

    public static class GapReportRequest {
        private Long resumeId;
        private Long roleId;

        public GapReportRequest() {}

        public GapReportRequest(Long resumeId, Long roleId) {
            this.resumeId = resumeId;
            this.roleId = roleId;
        }

        public Long getResumeId() { return resumeId; }
        public void setResumeId(Long resumeId) { this.resumeId = resumeId; }
        public Long getRoleId() { return roleId; }
        public void setRoleId(Long roleId) { this.roleId = roleId; }
    }
}
