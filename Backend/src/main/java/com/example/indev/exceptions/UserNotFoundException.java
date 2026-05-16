package com.example.indev.exceptions;

public class UserNotFoundException extends RuntimeException{
    public UserNotFoundException(String message){
        super("User " + message + " not found in the Database");
    }
    public UserNotFoundException(){
        super("User not found in the Database");
    }
}
