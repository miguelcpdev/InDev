package com.example.indev.domain.userAuth;

public enum UserType {
    ARTIST, USER, DEVELOPER, OTHER;


    public static UserType fromString(String value) {
        if (value == null) {
            return USER;
        }
        try {
            return UserType.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException ex) {
           return  USER;}
        }

}
