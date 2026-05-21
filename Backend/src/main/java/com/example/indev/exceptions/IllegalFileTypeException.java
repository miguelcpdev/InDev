package com.example.indev.exceptions;

public class IllegalFileTypeException extends RuntimeException {
    public IllegalFileTypeException(String fileType) {
        super("File type " + fileType + " not supported");
    }
    public IllegalFileTypeException() {
        super("File type not supported");
    }

}
