package com.example.indev.exceptions;

public class RequestsLimitException extends RuntimeException {
    public RequestsLimitException() {
        super("Too many requests sent to the server");
    }
}
