package com.firelink.backend.exception;

public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException(){
        super("Couldn't find the user in the DDBB");
    }
}
