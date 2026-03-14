package com.firelink.backend.dto.response;

import java.util.ArrayList;
import java.util.List;

import com.firelink.backend.dto.common.GameDto;
import com.firelink.backend.enumerated.ListVisibility;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CompleteListDto {
    private Long id;
    private String listName;
    private String listImageUrl;
    private String listAuthor;
    private List<GameDto> games = new ArrayList<>();
    private Integer totalGames;
    private ListVisibility visibility;
}
