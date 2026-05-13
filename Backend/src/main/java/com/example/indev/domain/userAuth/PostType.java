package com.example.indev.domain.userAuth;

import com.example.indev.exceptions.InvalidPostTypeException;

public enum PostType {
    SEARCHING_TALENT, SEARCHING_TESTERS, RELEASE, NEWS;


    public static PostType fromString(String value) {
        if (value == null) {
            throw new InvalidPostTypeException(value);
        }
        try {
            return PostType.valueOf(value.toUpperCase());
        } catch (InvalidPostTypeException ex) {
            throw new InvalidPostTypeException(value);
        }

    }
}
