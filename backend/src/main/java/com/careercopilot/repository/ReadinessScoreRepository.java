package com.careercopilot.repository;

import com.careercopilot.entity.ReadinessScore;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReadinessScoreRepository extends JpaRepository<ReadinessScore, Long> {
    List<ReadinessScore> findByUserIdOrderByCreatedAtDesc(Long userId);
    Optional<ReadinessScore> findTopByUserIdOrderByCreatedAtDesc(Long userId);
}
