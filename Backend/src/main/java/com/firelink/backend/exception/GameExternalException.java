package com.firelink.backend.exception;

public class GameExternalException extends RuntimeException {
     public GameExternalException(){
        super("Couldn't connect to external Api");
    }
}
