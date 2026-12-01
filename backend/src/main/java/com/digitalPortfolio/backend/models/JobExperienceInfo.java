package com.digitalPortfolio.backend.models;

import java.util.List;

import jakarta.persistence.Entity;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class JobExperienceInfo 
{
    private String id;
    private String role;
    private String category;
    private String tagLine;
    private String company;
    private String start;
    private String end;
    private String shortDescription;
    private String companyDescription;
    private List<String> fullRoleDescription;
    private List<String> skills;
    private List<String> lessonLearned;

    public JobExperienceInfo(
    String id,
    String role,
    String category,
    String tagLine,
    String company,
    String start,
    String end,
    String shortDescription,
    String companyDescription,
    List<String> fullRoleDescription,
    List<String> skills,
    List<String> lessonLearned)
    {
        if(id.equals(""))
        {
            this.id = java.util.UUID.randomUUID().toString();
        }
        else
        {
            this.id = id;
        }

        this.role = role;
        this.category =category;
        this.tagLine = tagLine;
        this.company= company;
        this.start= start;
        this.end = end;
        this.shortDescription=shortDescription;
        this.companyDescription=companyDescription;
        this.fullRoleDescription=fullRoleDescription;
        this.skills=skills;
        this.lessonLearned=lessonLearned;

    }
}


