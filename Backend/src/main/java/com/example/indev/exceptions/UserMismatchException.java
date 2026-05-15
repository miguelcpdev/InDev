package com.example.indev.exceptions;

public class UserMismatchException extends RuntimeException {
    public UserMismatchException(String user) {
        super("User " + user + " doesn`t match security context one");
    }
    public UserMismatchException() {
        super("User doesn`t match security context one");
    }

}
