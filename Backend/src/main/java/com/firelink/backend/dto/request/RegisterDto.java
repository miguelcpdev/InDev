package com.firelink.backend.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RegisterDto {
    @NotBlank(message = "Field name has to be filled")
    @Size(min = 3, max = 25, message = "Name field has to be in between 3 and 5 characters")
    private String name;
    @Email(message = "Field Email has to follow an Email valid pattern")
    private String email;
    @NotBlank(message = "Field password has to be filled")
    @Size(min = 6)
    private String password;
    @NotBlank(message = "Field repeat password has to be filled")
    private String repeatedPassword;
}
