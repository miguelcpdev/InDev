package com.firelink.backend.entity;

import java.util.HashSet;
import java.util.Set;

import com.firelink.backend.dto.common.GameUserDataLiteDto;
import com.firelink.backend.enumerated.ListType;
import com.firelink.backend.enumerated.ListVisibility;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Transient;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(of = "id")
public class List {
    @Id
    @GeneratedValue
    private Long id;

    @Column(nullable = false)
    private String listName;

    @ManyToOne
    @JoinColumn(nullable = false)
    private User user;

    private String listImageUrl;

    @Transient
    private Set<GameUserDataLiteDto> gamesUser = new HashSet<>();

    @Enumerated
    @Column(nullable = false)
    private ListType type;

    @Enumerated
    @Column(nullable = false)
    private ListVisibility visibility;
}
