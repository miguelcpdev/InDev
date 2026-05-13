package com.example.indev.service;

import com.example.indev.api.model.projects.ProjectRequest;
import com.example.indev.api.model.users.ProfileProjects;
import com.example.indev.domain.Project;

import java.util.List;

public interface ProjectService {
    List<ProfileProjects> findProfileProjectsByUserId(Long userId);
    Project createProject(ProjectRequest project);
}
