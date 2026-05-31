package com.example.indev.service;

import com.example.indev.api.model.ProjectRequest;
import com.example.indev.api.model.ProjectResponse;
import com.example.indev.domain.Project;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ProjectService {
    List<Project> findProjectByUserId(Long userId);
    List<ProjectResponse> findProjectsResponseByUserId(Long userId);
    ProjectResponse createProject(ProjectRequest project, MultipartFile file);
    Project findByProjectId(Long projectId);
    ProjectResponse editProject(ProjectRequest project);
    ProjectResponse getProjectById(Long projectId);
    void deleteProject(Long projectId, Long userId);
    void addPoints(Project project, Long quantity);
    List<ProjectResponse> findMostRatedProjects();
    List<ProjectResponse> getProjects(Integer page, Integer limit, String projectStatus);
    List<ProjectResponse> getProjectsByUserInput(Integer page, Integer limit, String userInput);
    ProjectResponse updateProjectImage(Long projectId, Long userId, MultipartFile file);
}
