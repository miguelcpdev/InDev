package com.firelink.backend.dto.common;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CommentDto {
    private Long id;
    private String userName;
    private String text;
    private Integer likes;
    private Long parentId;
    private LocalDateTime createdAt;
}
