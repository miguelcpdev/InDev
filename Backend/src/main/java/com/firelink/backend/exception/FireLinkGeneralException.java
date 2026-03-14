package com.firelink.backend.exception;

public class FireLinkGeneralException extends RuntimeException {
     public FireLinkGeneralException(){
        super("Sorry, our application threw a Generic Exception");
    }
}
