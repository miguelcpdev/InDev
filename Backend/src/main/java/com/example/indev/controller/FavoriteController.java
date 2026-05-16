package com.example.indev.controller;

import com.example.indev.api.model.projects.ProjectResponse;
import com.example.indev.api.projects.FavoritesApi;
import com.example.indev.service.FavoriteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class FavoriteController implements FavoritesApi {
    @Autowired
    FavoriteService favoriteService;

    @Override
    public ResponseEntity<Void> addFavoriteProjects(Long userId, Long projectId) {
        favoriteService.addToFavorites(userId, projectId);
        return  ResponseEntity.noContent().build();
    }

    @Override
    public ResponseEntity<List<ProjectResponse>> getFavoriteProjects(Long userId) {
        List<ProjectResponse> response = favoriteService.getFavoritesToProjectResponse(userId);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<Void> removeFavoriteProjects(Long userId, Long projectId) {
        favoriteService.removeFromFavorites(userId, projectId);
        return  ResponseEntity.noContent().build();
    }
}
