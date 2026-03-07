package com.firelink.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CommentRequestDto {
    @NotBlank(message = "Pleas send userName")
    private String userName;
    @NotBlank
    @Size(max = 200, message = "The comment can't exceed 200 characters")
    private String text;
    private Long parentId;
}
