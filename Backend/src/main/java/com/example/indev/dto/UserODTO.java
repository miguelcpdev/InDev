package com.example.indev.dto;



import com.example.indev.domain.userAuth.UserType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserODTO {
    private  Long id;
    private String name;
    private String email;
    private Long points;
    private String avatarUrl;
    private UserType userType;
}
