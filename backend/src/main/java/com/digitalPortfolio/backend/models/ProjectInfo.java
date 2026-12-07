package com.digitalPortfolio.backend.models;

import java.util.List;
import java.util.Map;
import java.util.UUID;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * JSON-backed project record. The visibility switches control presentation only;
 * disabling a section never clears its saved content.
 */
@Data
@NoArgsConstructor
public class ProjectInfo {
    private String id;
    private String workFor;
    private String category;
    private String name;
    private String role;
    private String status = "Live"; // Live, In Dev, Archived
    // Controls whether the project is published. Independent from status/section flags.
    // Default true for legacy JSON records missing this property.
    private boolean projectEn = true;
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
    private Map<String, String> sectionTitles;

    // Default ON: older JSON records do not contain these keys.
    private boolean longDescriptionEn = true;
    private boolean problemStatmentEn = true;
    private boolean responsibilitiesEn = true;
    private boolean skillsEn = true;
    private boolean featuresEn = true;
    private boolean challengesEn = true;
    private boolean decisionsEn = true;
    private boolean codeSnippetsEn = true;
    private boolean logUpdatesEn = true;
    private boolean futureUpdatesEn = true;

    private ResourceInfo imageFileInfo;
    private ResourceInfo videoFileInfo;
    private ResourceInfo sysFlowDiagramFileInfo;
    private List<ResourceInfo> galleryImagesInfo;

    // Legacy media paths, kept for compatibility with existing JSON data.
    private String liveDemoPath;
    private String imageUrl;
    private String liveDemoUrl;
    private String githubUrl;
    private String videoURL;
    private String sysFlowDiagramPath;
    private List<String> galleryImages;

    public ResourceInfo getImageFileInfo() {
        return imageFileInfo != null
            ? imageFileInfo
            : new ResourceInfo("", imageUrl == null ? "" : imageUrl);
    }

    public ResourceInfo getVideoFileInfo() {
        return videoFileInfo != null
            ? videoFileInfo
            : new ResourceInfo("", videoURL == null ? "" : videoURL);
    }

    public ResourceInfo getSysFlowDiagramFileInfo() {
        return sysFlowDiagramFileInfo != null
            ? sysFlowDiagramFileInfo
            : new ResourceInfo("", sysFlowDiagramPath == null ? "" : sysFlowDiagramPath);
    }

    public List<ResourceInfo> getGalleryImagesInfo() {
        if (galleryImagesInfo != null) return galleryImagesInfo;
        return galleryImages == null
            ? List.of()
            : galleryImages.stream().map(path -> new ResourceInfo("", path)).toList();
    }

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
        boolean longDescriptionEn,
        boolean problemStatmentEn,
        boolean responsibilitiesEn,
        boolean skillsEn,
        boolean featuresEn,
        boolean challengesEn,
        boolean decisionsEn,
        boolean codeSnippetsEn,
        boolean logUpdatesEn,
        boolean futureUpdatesEn,
        String liveDemoPath,
        String imageUrl,
        String liveDemoUrl,
        String githubUrl,
        String videoURL,
        String sysFlowDiagramPath,
        List<String> galleryImages
    ) {
        this.id = id == null || id.isBlank() ? UUID.randomUUID().toString() : id;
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
        this.longDescriptionEn = longDescriptionEn;
        this.problemStatmentEn = problemStatmentEn;
        this.responsibilitiesEn = responsibilitiesEn;
        this.skillsEn = skillsEn;
        this.featuresEn = featuresEn;
        this.challengesEn = challengesEn;
        this.decisionsEn = decisionsEn;
        this.codeSnippetsEn = codeSnippetsEn;
        this.logUpdatesEn = logUpdatesEn;
        this.futureUpdatesEn = futureUpdatesEn;
        this.liveDemoPath = liveDemoPath;
        this.imageUrl = imageUrl;
        this.liveDemoUrl = liveDemoUrl;
        this.githubUrl = githubUrl;
        this.videoURL = videoURL;
        this.sysFlowDiagramPath = sysFlowDiagramPath;
        this.galleryImages = galleryImages;
    }
    // Preserve older constructor call sites that do not pass visibility flags.
    public ProjectInfo(
        String id, String workFor, String category, String name, String role,
        String start, String end, String shortDescription, String longDescription,
        String problemStatment, List<String> responsibilities, List<String> skills,
        List<String> features, List<String> challenges, List<String> decisions,
        List<codeSchema> codeSnippets, List<String> logUpdates, List<String> futureUpdates,
        String liveDemoPath, String imageUrl, String liveDemoUrl, String githubUrl,
        String videoURL, String sysFlowDiagramPath, List<String> galleryImages
    ) {
        this(id, workFor, category, name, role, start, end, shortDescription, longDescription, problemStatment, responsibilities, skills, features, challenges, decisions, codeSnippets, logUpdates, futureUpdates, true, true, true, true, true, true, true, true, true, true, liveDemoPath, imageUrl, liveDemoUrl, githubUrl, videoURL, sysFlowDiagramPath, galleryImages);
    }

}
