package com.example.indev.repository;

import com.example.indev.domain.Project;
import com.example.indev.domain.ProjectStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    @Query("SELECT DISTINCT p FROM Project p LEFT JOIN FETCH p.members WHERE p.owner.id = :userId " +
            "OR EXISTS (SELECT m FROM p.members m WHERE m.id = :userId) ORDER BY p.createdAt DESC")
    List<Project> findByMemberId(Long userId);
    @Query("SELECT p FROM Project p LEFT JOIN FETCH p.members WHERE p.id = :projectId")
    Optional<Project> findByIdWithMembers(Long projectId);
    List<Project> findTop20ByOrderByPointsDesc();
    Page<Project> findAllByProjectStatus(ProjectStatus status, Pageable pageable);
    @Query("SELECT p FROM Project p WHERE LOWER(p.projectName) LIKE LOWER(CONCAT('%', :userInput, '%')) OR " +
            "LOWER(p.projectDescription) LIKE LOWER(CONCAT('%', :userInput, '%')) ORDER BY CASE WHEN LOWER(p.projectName) " +
            "LIKE LOWER(CONCAT('%', :userInput, '%')) THEN 0 ELSE 1 END")
    Page<Project> findAllByUserInput(@Param("userInput") String userInput, Pageable pageable);
}
