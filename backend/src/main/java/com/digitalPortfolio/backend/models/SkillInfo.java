package com.digitalPortfolio.backend.models;

import java.util.List;

import jakarta.persistence.Entity;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Data
@NoArgsConstructor
public class SkillInfo
{
    private String id;
    private String categoryTitle;
    private String categoryIcon;
    private List<String> skills;
}
