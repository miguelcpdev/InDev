package com.example.indev.exceptions;

public class MemberNotFoundException extends RuntimeException{
    public MemberNotFoundException(String user){
        super("Member " + user + " not associated to this project");
    }
    public MemberNotFoundException(){
        super("Member not associated to this project");
    }
}
