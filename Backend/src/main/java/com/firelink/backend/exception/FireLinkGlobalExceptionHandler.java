package com.firelink.backend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.ServletWebRequest;

import lombok.AllArgsConstructor;
import lombok.Data;

@RestControllerAdvice
public class FireLinkGlobalExceptionHandler {

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ErrorBody> userNotFundException(UserNotFoundException userNotFoundException, ServletWebRequest request){
        ErrorBody errorBody = new ErrorBody(HttpStatus.NOT_FOUND.value(), userNotFoundException.getMessage(), request.getRequest().getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorBody);
    }

    @ExceptionHandler(CommentNotFoundException.class)
    public ResponseEntity<ErrorBody> commentNotFoundException(CommentNotFoundException commentNotFoundException, ServletWebRequest request){
        ErrorBody errorBody = new ErrorBody(HttpStatus.NOT_FOUND.value(), commentNotFoundException.getMessage(), request.getRequest().getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorBody);
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ErrorBody> badCredentialsException(BadCredentialsException badCredentialsException, ServletWebRequest request){
        ErrorBody errorBody = new ErrorBody(HttpStatus.NOT_FOUND.value(), badCredentialsException.getMessage(), request.getRequest().getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorBody);
    }

    @ExceptionHandler(GameExternalException.class)
    public ResponseEntity<ErrorBody> gameExternalException(GameExternalException gameExternalException, ServletWebRequest request){
        ErrorBody errorBody = new ErrorBody(HttpStatus.NOT_FOUND.value(), gameExternalException.getMessage(), request.getRequest().getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorBody);
    }

    @ExceptionHandler(FireLinkGeneralException.class)
    public ResponseEntity<ErrorBody> FireLinkGeneralException(FireLinkGeneralException fireLinkGeneralException, ServletWebRequest request){
        ErrorBody errorBody = new ErrorBody(HttpStatus.NOT_FOUND.value(), fireLinkGeneralException.getMessage(), request.getRequest().getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorBody);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorBody> generalException(Exception exception, ServletWebRequest request){
        ErrorBody errorBody = new ErrorBody(HttpStatus.NOT_FOUND.value(), exception.getMessage(), request.getRequest().getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorBody);
    }
}

@Data
@AllArgsConstructor
class ErrorBody{
    private int status;
    private String txtError;
    private String path;
}
