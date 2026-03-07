package com.firelink.backend.exception;

public class CommentNotFoundException extends RuntimeException {
     public CommentNotFoundException(){
        super("Couldn't find the comment in the DDBB");
    }
}
