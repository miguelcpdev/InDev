package com.example.indev.exceptions;

public class InvalidProfileTagException extends  RuntimeException{
    public InvalidProfileTagException(String value){
        super("Invalid profile tag: " + value);
    }
}
