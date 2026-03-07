package com.firelink.backend.dto.response;

import java.util.List;

import com.firelink.backend.dto.common.CommentDto;
import com.firelink.backend.dto.common.GameStatsDto;
import com.firelink.backend.dto.common.GameUserDataLiteDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GameWithUserDataDto {
    private GameUserDataLiteDto game;
    private GameStatsDto gameStats;
    private List<CommentDto> globalComments;
}
