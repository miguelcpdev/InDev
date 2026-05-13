package com.example.indev.exceptions;

public class InvalidPostTypeException extends  RuntimeException{
    public  InvalidPostTypeException(String value){
        super("Post Type: " + value + " doesn´t exist");
    }
}
