package com.digitalPortfolio.backend.models;

import java.util.List;

import jakarta.persistence.Entity;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class LearningExperience
{
    private String id;
    private String workFor;
    private String courseName;
    private String courseDescription;
    private String category;
    private String start;
    private String end;
    private ResourceInfo certInfo;
    private List<String> skills;

    public LearningExperience(
        String id,
        String workFor,
        String courseName,
        String courseDescription,
        String category,
        String start,
        String end,
        ResourceInfo certInfo,
        List<String> skills)
    {
        if(id.equals(""))
        {
            this.id = java.util.UUID.randomUUID().toString();
        }
        else
        {
            this.id = id;
        }

        this.workFor = workFor;
        this.courseName = courseName;
        this.courseDescription= courseDescription;
        this.category =category;
        this.start= start;
        this.end = end;
        this.certInfo=certInfo;
        this.skills=skills;
    }
}