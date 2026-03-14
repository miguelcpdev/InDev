package com.firelink.backend.dto.common;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserDto {
    private Long id; //User_id 
    private String avatarUrl;
    private String name;
    private String bio;
}
