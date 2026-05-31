package com.example.indev.controller;

import com.example.indev.api.model.ProjectRequest;
import com.example.indev.api.model.ProjectResponse;
import com.example.indev.api.ProjectsApi;
import com.example.indev.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
public class ProjectController implements ProjectsApi {
    @Autowired
    ProjectService projectService;


    @Override
    public ResponseEntity<ProjectResponse> createProject(ProjectRequest data, MultipartFile file) {
        ProjectResponse createdProject = projectService.createProject(data, file);
        return ResponseEntity.ok(createdProject);
    }

    @Override
    public ResponseEntity<Void> deleteProject(Long userId, Long projectId) {
        projectService.deleteProject(projectId, userId);
        return ResponseEntity.noContent().build();
    }

    @Override
    public ResponseEntity<ProjectResponse> editProject(ProjectRequest projectRequest) {
        ProjectResponse response = projectService.editProject(projectRequest);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<List<ProjectResponse>> getMostRatedProjects() {
        List<ProjectResponse> response = projectService.findMostRatedProjects();
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<List<ProjectResponse>> getProjects(Integer page, Integer limit, String projectStatus) {
        List<ProjectResponse> response = projectService.getProjects(page, limit, projectStatus);
        return  ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<ProjectResponse> getProjectByProjectId(Long projectId) {
        ProjectResponse response = projectService.getProjectById(projectId);
        return  ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<List<ProjectResponse>> getProjectsByUserId(Long userId) {
        List<ProjectResponse> response = projectService.findProjectsResponseByUserId(userId);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<List<ProjectResponse>> getProjectsByUserInput(Integer page, Integer limit, String userInput) {
        List<ProjectResponse> response = projectService.getProjectsByUserInput(page, limit, userInput);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<ProjectResponse> updateProjectImage(Long userId, Long projectId, MultipartFile file) {
        ProjectResponse response = projectService.updateProjectImage(projectId, userId, file);
        return ResponseEntity.ok(response);
    }
}
