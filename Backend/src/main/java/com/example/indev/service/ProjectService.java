package com.example.indev.service;

import com.example.indev.api.model.ProjectRequest;
import com.example.indev.api.model.ProjectResponse;
import com.example.indev.domain.Project;

import java.util.List;

public interface ProjectService {
    List<Project> findProjectByUserId(Long userId);
    List<ProjectResponse> findProjectsResponseByUserId(Long userId);
    ProjectResponse createProject(ProjectRequest project);
    Project findByProjectId(Long projectId);
    ProjectResponse editProject(ProjectRequest project);
    void deleteProject(Long projectId, Long userId);
    void addPoints(Project project, Long quantity);
    List<ProjectResponse> findMostRatedProjects();
}
