package com.example.indev.exceptions;

public class AlreadyFavoriteException extends RuntimeException {
    public AlreadyFavoriteException(String userId, String projectId) {
        super("User " + userId + " already has that project " + projectId + " in favorites");
    }
    public AlreadyFavoriteException() {
        super("User already has that project in favorites");
    }
}
