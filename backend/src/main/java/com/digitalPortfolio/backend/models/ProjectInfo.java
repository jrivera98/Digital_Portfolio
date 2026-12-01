package com.digitalPortfolio.backend.models;

import java.util.List;

import jakarta.persistence.Entity;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class ProjectInfo 
{
    private String id;
    private String workFor;
    private String category;
    private String name;
    private String role;
    private String start;
    private String end;
    private String shortDescription;
    private String longDescription;
    private String problemStatment;
    private List<String> responsibilities;
    private List<String> skills;
    private List<String> features;
    private List<String> challenges;
    private List<String> decisions;
    private List<codeSchema> codeSnippets;
    private List<String> logUpdates;
    private List<String> futureUpdates;

    private String liveDemoPath;
    private String imageUrl;
    private String liveDemoUrl;
    private String githubUrl;
    private String videoURL;
    private String sysFlowDiagramPath;
    private List<String> galleryImages;

    public ProjectInfo(
        String id,
        String workFor,
        String category,
        String name,
        String role,
        String start,
        String end,
        String shortDescription,
        String longDescription,
        String problemStatment,
        List<String> responsibilities,
        List<String> skills,
        List<String> features,
        List<String> challenges,
        List<String> decisions,
        List<codeSchema> codeSnippets,
        List<String> logUpdates,
        List<String> futureUpdates,
        String liveDemoPath,
        String imageUrl,
        String liveDemoUrl,
        String githubUrl,
        String videoURL,
        String sysFlowDiagramPath,
        List<String> galleryImages
    ) 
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
        this.category = category;
        this.name = name;
        this.role = role;
        this.start = start;
        this.end = end;
        this.shortDescription = shortDescription;
        this.longDescription = longDescription;
        this.problemStatment = problemStatment;
        this.responsibilities = responsibilities;
        this.skills = skills;
        this.features = features;
        this.challenges = challenges;
        this.decisions = decisions;
        this.codeSnippets = codeSnippets;
        this.logUpdates = logUpdates;
        this.futureUpdates = futureUpdates;
        this.liveDemoPath = liveDemoPath;
        this.imageUrl = imageUrl;
        this.liveDemoUrl = liveDemoUrl;
        this.githubUrl = githubUrl;
        this.videoURL = videoURL;
        this.sysFlowDiagramPath = sysFlowDiagramPath;
        this.galleryImages = galleryImages;
    }







}
