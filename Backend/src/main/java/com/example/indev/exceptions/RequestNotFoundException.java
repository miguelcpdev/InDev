package com.example.indev.exceptions;

public class RequestNotFoundException extends RuntimeException {
    public RequestNotFoundException(String requestId) {
        super("Request " + requestId + " not found in the database");
    }
    public RequestNotFoundException() {
        super("Request not found in the database");
    }

}
