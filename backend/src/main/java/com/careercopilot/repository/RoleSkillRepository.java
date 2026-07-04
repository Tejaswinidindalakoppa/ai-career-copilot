package com.careercopilot.repository;

import com.careercopilot.entity.RoleSkill;
import com.careercopilot.entity.RoleSkillId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoleSkillRepository extends JpaRepository<RoleSkill, RoleSkillId> {
    List<RoleSkill> findByRoleId(Long roleId);
}
