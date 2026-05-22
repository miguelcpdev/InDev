package com.example.indev.domain.userAuth;

import com.example.indev.exceptions.InvalidPostTypeException;

public enum PostType {
    SEARCHING_TALENT, SEARCHING_TESTERS, RELEASE, NEWS, SEARCHING_ARTIST;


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

    public static  PostType fromUserType(UserType userType){
        switch (userType){
            case ARTIST -> {
                return SEARCHING_ARTIST;
            }
            case DEVELOPER -> {
                return  SEARCHING_TALENT;
            }
            case OTHER ->  {
                return SEARCHING_TESTERS;
            }
            default -> {
                return NEWS;
            }
        }
    }
}
