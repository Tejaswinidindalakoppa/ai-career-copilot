package com.careercopilot.repository;

import com.careercopilot.entity.Roadmap;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RoadmapRepository extends JpaRepository<Roadmap, Long> {
    List<Roadmap> findByUserIdOrderByCreatedAtDesc(Long userId);
    Optional<Roadmap> findTopByUserIdOrderByCreatedAtDesc(Long userId);
    Optional<Roadmap> findTopByUserIdAndRoleIdOrderByCreatedAtDesc(Long userId, Long roleId);
}
