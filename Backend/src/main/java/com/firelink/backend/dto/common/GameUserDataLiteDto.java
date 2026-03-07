package com.firelink.backend.dto.common;

import com.firelink.backend.enumerated.GameState;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GameUserDataLiteDto {
    private String userName;
    private Integer myRating;
    private GameDto game;
    private GameState state;
    private CommentDto myComment;
}
