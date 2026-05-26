package com.example.indev.exceptions;

import jakarta.servlet.http.HttpServletRequest;
import lombok.Builder;
import lombok.Data;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageConversionException;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.multipart.support.MissingServletRequestPartException;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private ResponseEntity<ErrorBody> buildError(HttpStatus status, String error, String message, HttpServletRequest request) {
        ErrorBody errorBody = ErrorBody.builder()
                .status(status.value())
                .error(error)
                .message(message)
                .path(request.getRequestURI())
                .build();

        return ResponseEntity.status(status).body(errorBody);
    }

    @ExceptionHandler(RefreshTokenInvalidException.class)
    public ResponseEntity<ErrorBody> handleRefreshTokenInvalidException(RefreshTokenInvalidException ex, HttpServletRequest request) {
        return buildError(HttpStatus.UNAUTHORIZED, "Token Expired", "Refresh token expired or invalid", request);
    }

    @ExceptionHandler(UserAlreadyExistsException.class)
    public ResponseEntity<ErrorBody> handleUserAlreadyExistsException(UserAlreadyExistsException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "User Already Exists", "An user with those credentials already exists", request);
    }

    @ExceptionHandler(InvalidPostTypeException.class)
    public ResponseEntity<ErrorBody> handleInvalidPostTypeException(InvalidPostTypeException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "Illegal Post Type", ex.getMessage(), request);
    }

    @ExceptionHandler(InvalidProfileTagException.class)
    public ResponseEntity<ErrorBody> handleInvalidProfileTagException(InvalidProfileTagException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "Illegal Profile Tag", ex.getMessage(), request);
    }

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ErrorBody> handleUserNotFoundException(UserNotFoundException ex, HttpServletRequest request) {
        return buildError(HttpStatus.NOT_FOUND, "User Not Found", ex.getMessage(), request);
    }

    @ExceptionHandler(ProjectNotFoundException.class)
    public ResponseEntity<ErrorBody> handleProjectNotFoundException(ProjectNotFoundException ex, HttpServletRequest request) {
        return buildError(HttpStatus.NOT_FOUND, "Project Not Found", ex.getMessage(), request);
    }

    @ExceptionHandler(PostNotFoundException.class)
    public ResponseEntity<ErrorBody> handlePostNotFoundException(PostNotFoundException ex, HttpServletRequest request) {
        return buildError(HttpStatus.NOT_FOUND, "Post Not Found", ex.getMessage(), request);
    }

    @ExceptionHandler(MemberNotFoundException.class)
    public ResponseEntity<ErrorBody> handleMemberNotFoundException(MemberNotFoundException ex, HttpServletRequest request) {
        return buildError(HttpStatus.NOT_FOUND, "Member Not Found", ex.getMessage(), request);
    }

    @ExceptionHandler(UserNotOwnerException.class)
    public ResponseEntity<ErrorBody> handleUserNotOwnerException(UserNotOwnerException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "User Not Owner", ex.getMessage(), request);
    }

    @ExceptionHandler(UserMismatchException.class)
    public ResponseEntity<ErrorBody> handleUserMismatchException(UserMismatchException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "User Mismatch", ex.getMessage(), request);
    }

    @ExceptionHandler(FavoriteNotFoundException.class)
    public ResponseEntity<ErrorBody> handleFavoriteNotFoundException(FavoriteNotFoundException ex, HttpServletRequest request) {
        return buildError(HttpStatus.NOT_FOUND, "Favorite Not Found", ex.getMessage(), request);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorBody> handleHttpMessageNotReadableException(HttpMessageNotReadableException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "Malformed Request", ex.getMessage(), request);
    }

    @ExceptionHandler(IllegalOperationException.class)
    public ResponseEntity<ErrorBody> handleIllegalOperationException(IllegalOperationException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "Illegal Operation", ex.getMessage(), request);
    }

    @ExceptionHandler(IllegalFileTypeException.class)
    public ResponseEntity<ErrorBody> handleIllegalFileTypeException(IllegalFileTypeException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "Illegal File Type", ex.getMessage(), request);
    }

    @ExceptionHandler(IllegalFileExtensionException.class)
    public ResponseEntity<ErrorBody> handleIllegalFileExtensionException(IllegalFileExtensionException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "Illegal File Extension", ex.getMessage(), request);
    }

    @ExceptionHandler(RestClientResponseException.class)
    public ResponseEntity<ErrorBody> handleRestClientException(RestClientResponseException ex, HttpServletRequest request) {
        ex.printStackTrace();
        return buildError(HttpStatus.valueOf(ex.getStatusCode().value()), "Rest Client Exception", ex.getMessage(), request);
    }

    @ExceptionHandler(FileSizeLimitException.class)
    public ResponseEntity<ErrorBody> handleFileSizeLimitException(FileSizeLimitException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "File Size Limit exceeded", ex.getMessage(), request);
    }

    @ExceptionHandler(ResourceAccessException.class)
    public ResponseEntity<ErrorBody> handleResourceAccessException(ResourceAccessException ex, HttpServletRequest request) {
        return buildError(HttpStatus.SERVICE_UNAVAILABLE, "External API not reachable", ex.getMessage(), request);
    }

    @ExceptionHandler(HttpMessageConversionException.class)
    public ResponseEntity<ErrorBody> handleHttpMessageConversionException(HttpMessageConversionException ex, HttpServletRequest request) {
        return buildError(HttpStatus.INTERNAL_SERVER_ERROR, "Error parsing external API response", ex.getMessage(), request);
    }

    @ExceptionHandler(RequestsLimitException.class)
    public ResponseEntity<ErrorBody> handleRequestsLimitException(RequestsLimitException ex, HttpServletRequest request) {
        return buildError(HttpStatus.TOO_MANY_REQUESTS, "Too Many Requests", ex.getMessage(), request);
    }

    @ExceptionHandler(MissingServletRequestPartException.class)
    public ResponseEntity<ErrorBody> handleMissingServletRequestPartException(MissingServletRequestPartException ex, HttpServletRequest request) {
        return buildError(HttpStatus.BAD_REQUEST, "Missing Request Part", ex.getMessage(), request);
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ErrorBody> handleDataIntegrityViolationException(DataIntegrityViolationException ex, HttpServletRequest request) {
        return buildError(HttpStatus.INTERNAL_SERVER_ERROR, "Database Integrity Exception", ex.getMessage(), request);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorBody> handleGlobalExceptions(Exception ex, HttpServletRequest request) {
        ex.printStackTrace();
        return buildError(HttpStatus.INTERNAL_SERVER_ERROR, "GLOBAL EXCEPTION", "Global server exception handler", request);
    }
}

@Data
@Builder
class ErrorBody {
    @Builder.Default
    private LocalDateTime timestamp = LocalDateTime.now();
    private int status;
    private String error;
    private String message;
    private String path;
}
