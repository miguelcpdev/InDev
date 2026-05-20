package com.example.indev.repository;

import com.example.indev.domain.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    @Query("SELECT DISTINCT p FROM Project p LEFT JOIN FETCH p.members WHERE p.owner.id = :userId OR EXISTS (SELECT m FROM p.members m WHERE m.id = :userId)")
    List<Project> findByMemberId(Long userId);
    @Query("SELECT p FROM Project p LEFT JOIN FETCH p.members WHERE p.id = :projectId")
    Optional<Project> findByIdWithMembers(Long projectId);
    List<Project> findTop20ByOrderByPointsDesc();
}
