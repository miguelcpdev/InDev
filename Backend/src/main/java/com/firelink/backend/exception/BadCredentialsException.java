package com.firelink.backend.exception;

public class BadCredentialsException extends RuntimeException {
     public BadCredentialsException(){
        super("User must input VALID credentials");
    }
}
