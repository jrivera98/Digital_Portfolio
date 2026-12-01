package com.digitalPortfolio.backend.models;

import jakarta.persistence.Entity;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class codeSchema 
{
    private String id;
    private String title;
    private String language;
    private String code;
}
