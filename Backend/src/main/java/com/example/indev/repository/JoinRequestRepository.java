package com.example.indev.repository;

import com.example.indev.domain.Project;
import com.example.indev.domain.ProjectJoinRequest;
import com.example.indev.domain.RequestStatus;
import com.example.indev.domain.userAuth.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface JoinRequestRepository extends JpaRepository<ProjectJoinRequest, Long> {
    boolean existsByRequesterAndProjectAndStatus(User user, Project project, RequestStatus status);
    List<ProjectJoinRequest> findByProjectAndStatus(Project project, RequestStatus status);
    Optional<ProjectJoinRequest> findByIdAndStatus(Long id, RequestStatus status);
    List<ProjectJoinRequest> findAllByRequester(User user);
}
