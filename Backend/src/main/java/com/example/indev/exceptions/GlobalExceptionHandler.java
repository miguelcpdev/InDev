package com.example.indev.exceptions;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@RestControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(RefreshTokenInvalidException.class)
    public ResponseEntity<ErrorBody> handleRefreshTokenInvalidException(RefreshTokenInvalidException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.UNAUTHORIZED.value(),"Token Expired","Refresh token expired or invalid",request.getRequestURI());
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
    }
    
    @ExceptionHandler(UserAlreadyExistsException.class)
    public ResponseEntity<ErrorBody> handleUserAlreadyExistsException(UserAlreadyExistsException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.UNAUTHORIZED.value(),"User Already Exists","An user with those credentials already exists",request.getRequestURI());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }

    @ExceptionHandler(InvalidPostTypeException.class)
    public ResponseEntity<ErrorBody> handleInvalidPostTypeException(InvalidPostTypeException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.UNAUTHORIZED.value(),"Ilegal Post Type",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
    @ExceptionHandler(InvalidProfileTagException.class)
    public ResponseEntity<ErrorBody> handleInvalidProfileTagException(InvalidProfileTagException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.UNAUTHORIZED.value(),"Ilegal Profile tag",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorBody> handleGlobalExceptions(Exception exception, HttpServletRequest request){
        exception.printStackTrace();
        ErrorBody error = new ErrorBody(null, HttpStatus.UNAUTHORIZED.value(),"GLOBAL EXCEPTION","Global server exception handler",request.getRequestURI());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
    }
}
@Data
@AllArgsConstructor
@NoArgsConstructor
class ErrorBody {
    private LocalDateTime timestamp = LocalDateTime.now();
    private int status;
    private String error;
    private String message;
    private String path;
    
}