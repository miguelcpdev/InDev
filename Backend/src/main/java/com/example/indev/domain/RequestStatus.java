package com.example.indev.domain;

public enum RequestStatus {
    PENDING,
    ACCEPTED,
    REJECTED;

    public static RequestStatus fromString(String value) {
        if (value == null) {
            return PENDING;
        }
        try {
            return RequestStatus.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException ex) {
            return  PENDING;}
    }
}
