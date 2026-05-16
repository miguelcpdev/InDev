package com.example.indev.exceptions;

import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(RefreshTokenInvalidException.class)
    public ResponseEntity<ErrorBody> handleRefreshTokenInvalidException(RefreshTokenInvalidException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.UNAUTHORIZED.value(),"Token Expired","Refresh token expired or invalid",request.getRequestURI());
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
    }
    
    @ExceptionHandler(UserAlreadyExistsException.class)
    public ResponseEntity<ErrorBody> handleUserAlreadyExistsException(UserAlreadyExistsException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.BAD_REQUEST.value(),"User Already Exists","An user with those credentials already exists",request.getRequestURI());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }

    @ExceptionHandler(InvalidPostTypeException.class)
    public ResponseEntity<ErrorBody> handleInvalidPostTypeException(InvalidPostTypeException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.BAD_REQUEST.value(),"Ilegal Post Type",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
    @ExceptionHandler(InvalidProfileTagException.class)
    public ResponseEntity<ErrorBody> handleInvalidProfileTagException(InvalidProfileTagException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.BAD_REQUEST.value(),"Ilegal Profile tag",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ErrorBody> handleUserNotFoundException(UserNotFoundException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.NOT_FOUND.value(),"User Not Found",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
    @ExceptionHandler(ProjectNotFoundException.class)
    public ResponseEntity<ErrorBody> handleProjectNotFoundException(ProjectNotFoundException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.NOT_FOUND.value(),"Project Not Found",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
    @ExceptionHandler(PostNotFoundException.class)
    public ResponseEntity<ErrorBody> handlePostNotFoundException(PostNotFoundException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.NOT_FOUND.value(),"Post Not Found",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
    @ExceptionHandler(MemberNotFoundException.class)
    public ResponseEntity<ErrorBody> handleMemberNotFoundException(MemberNotFoundException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.NOT_FOUND.value(),"Member Not Found",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
    @ExceptionHandler(UserNotOwnerException.class)
    public ResponseEntity<ErrorBody> handleUserNotOwnerException(UserNotOwnerException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.BAD_REQUEST.value(),"User Not Owner",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
    @ExceptionHandler(UserMismatchException.class)
    public ResponseEntity<ErrorBody> handleUserMismatchException(UserMismatchException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.BAD_REQUEST.value(),"User Mismatch",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
    @ExceptionHandler(FavoriteNotFoundException.class)
    public ResponseEntity<ErrorBody> handleFavoriteNotFoundException(FavoriteNotFoundException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.NOT_FOUND.value(),"Favorite Not Found",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorBody> handleHttpMessageNotReadableException(HttpMessageNotReadableException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.BAD_REQUEST.value(),"Malformed Petition",exception.getMessage(), request.getRequestURI());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
    @ExceptionHandler(IllegalOperationException.class)
    public ResponseEntity<ErrorBody> handleIllegalOperationException(IllegalOperationException exception, HttpServletRequest request){
        ErrorBody error = new ErrorBody(null, HttpStatus.BAD_REQUEST.value(),"Illegal Operation",exception.getMessage(), request.getRequestURI());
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