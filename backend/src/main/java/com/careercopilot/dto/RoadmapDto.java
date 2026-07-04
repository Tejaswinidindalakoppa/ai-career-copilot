package com.careercopilot.dto;

import java.util.List;

public class RoadmapDto {

    public static class RoadmapRequest {
        private Long roleId;
        private Long resumeId;

        public RoadmapRequest() {}

        public RoadmapRequest(Long roleId, Long resumeId) {
            this.roleId = roleId;
            this.resumeId = resumeId;
        }

        public Long getRoleId() { return roleId; }
        public void setRoleId(Long roleId) { this.roleId = roleId; }
        public Long getResumeId() { return resumeId; }
        public void setResumeId(Long resumeId) { this.resumeId = resumeId; }
    }

    public static class MilestoneDto {
        private String topic;
        private String suggestedResourceType;
        private int estimatedWeeks;

        public MilestoneDto() {}

        public MilestoneDto(String topic, String suggestedResourceType, int estimatedWeeks) {
            this.topic = topic;
            this.suggestedResourceType = suggestedResourceType;
            this.estimatedWeeks = estimatedWeeks;
        }

        public String getTopic() { return topic; }
        public void setTopic(String topic) { this.topic = topic; }
        public String getSuggestedResourceType() { return suggestedResourceType; }
        public void setSuggestedResourceType(String suggestedResourceType) { this.suggestedResourceType = suggestedResourceType; }
        public int getEstimatedWeeks() { return estimatedWeeks; }
        public void setEstimatedWeeks(int estimatedWeeks) { this.estimatedWeeks = estimatedWeeks; }
    }

    public static class RoadmapResponse {
        private Long id;
        private Long userId;
        private Long roleId;
        private String roleName;
        private List<MilestoneDto> milestones;

        public RoadmapResponse() {}

        public RoadmapResponse(Long id, Long userId, Long roleId, String roleName, List<MilestoneDto> milestones) {
            this.id = id;
            this.userId = userId;
            this.roleId = roleId;
            this.roleName = roleName;
            this.milestones = milestones;
        }

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public Long getUserId() { return userId; }
        public void setUserId(Long userId) { this.userId = userId; }
        public Long getRoleId() { return roleId; }
        public void setRoleId(Long roleId) { this.roleId = roleId; }
        public String getRoleName() { return roleName; }
        public void setRoleName(String roleName) { this.roleName = roleName; }
        public List<MilestoneDto> getMilestones() { return milestones; }
        public void setMilestones(List<MilestoneDto> milestones) { this.milestones = milestones; }
    }
}
