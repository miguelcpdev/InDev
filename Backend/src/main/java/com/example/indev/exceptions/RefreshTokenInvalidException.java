package com.example.indev.exceptions;

public class RefreshTokenInvalidException extends RuntimeException {
    public RefreshTokenInvalidException(){
        super("Invalid refresh token");
    }
}
