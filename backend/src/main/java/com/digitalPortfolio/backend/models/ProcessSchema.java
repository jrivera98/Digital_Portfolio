package com.digitalPortfolio.backend.models;

import jakarta.persistence.Entity;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class ProcessSchema 
{
    private String id;
    private String title;
    private String text;
    private String icon;
}
