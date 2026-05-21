package com.example.indev.exceptions;

public class FileSizeLimitException extends RuntimeException {
    public FileSizeLimitException(long fileSize, long limit) {
        super("File size limit exceeded: File size: " + fileSize + " File limit: " + limit);
    }
}
