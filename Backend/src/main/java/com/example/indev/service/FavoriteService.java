package com.example.indev.service;

import com.example.indev.api.model.projects.ProjectResponse;

import java.util.List;

public interface FavoriteService {
    void addToFavorites(Long userId, Long projectId);
    void removeFromFavorites(Long userId, Long projectId);
    List<ProjectResponse> getFavoritesToProjectResponse(Long userId);
}
