package com.example.indev.controller.transformer.mapper;

import com.example.indev.api.model.NewGamesResponse;
import com.example.indev.external.dto.GameODTO;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface GameMapper {
    NewGamesResponse toNewGamesResponse(GameODTO gameODTO);
}
