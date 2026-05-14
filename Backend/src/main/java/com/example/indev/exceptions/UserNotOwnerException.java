package com.example.indev.exceptions;

public class UserNotOwnerException extends RuntimeException {
    public UserNotOwnerException(String userId) {
        super("User " + userId +" is not the owner");
    }
    public UserNotOwnerException() {
        super("User is not the owner");
    }
}
