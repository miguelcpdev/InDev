package com.example.indev.exceptions;

public class IllegalFileExtensionException extends RuntimeException {
    public IllegalFileExtensionException(String extension) {
        super("Extension " + extension + " not supported");
    }
    public IllegalFileExtensionException( ) {
        super("Extension not supported");
    }

}
