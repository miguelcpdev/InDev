package com.example.indev.exceptions;

public class PostNotFoundException extends RuntimeException{
    public PostNotFoundException(Long postId){
        super("Post " + postId + " not found in the database");
        }
    public PostNotFoundException(){
        super("Post not found in the database");
    }
}
