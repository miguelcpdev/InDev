package com.example.indev.exceptions;

public class ProjectNotFoundException extends RuntimeException{
    public ProjectNotFoundException(String projectName){
        super("Project " + projectName + " not found in the database");
    }
    public ProjectNotFoundException(){
        super("Project not found in the database");
    }
}
