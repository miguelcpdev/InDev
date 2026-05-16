package com.example.indev.exceptions;

public class FavoriteNotFoundException extends RuntimeException {
    public FavoriteNotFoundException(String userId, String projectId) {
        super("Favorite not found for userId: " + userId + " and projectId: " + projectId);
    }
    public FavoriteNotFoundException() {
        super("Favorite not found");
    }
}
