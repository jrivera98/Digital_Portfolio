package com.digitalPortfolio.backend.models;

import java.util.List;

import jakarta.persistence.Entity;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class AboutInfo 
{
    private String id;
    private String name;
    private String firstName;
    private String lastName;
    private String greeting;
    private String role;
    private String yearsOfExperience;
    private String startWorkingDate;
    private String desiredRole;
    private String tagline;
    private String shortTagline;
    private String introImgPath;
    private String email;
    private String aboutDescription;
    private List<FeatureInfo> aboutMeFeatures;
    private List<FeatureInfo> metrics;
    private List<SkillInfo> skills;
    private List<ProcessSchema> engineeringProcess;
    private List<String> funFacts;
}  

