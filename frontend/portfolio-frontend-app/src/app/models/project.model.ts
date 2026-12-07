import { ResourceInfo } from "./resource";

export const DEFAULT_PROJECT_SECTION_TITLES = {
    problemStatment: 'Issue this fixes',
    responsibilities: 'My Role',
    features: 'Features',
    challenges: 'Challenges',
    decisions: 'Technical Decisions',
    logUpdates: 'Update Logs',
    futureUpdates: 'Future Plans',
};

export type ProjectSectionTitles = typeof DEFAULT_PROJECT_SECTION_TITLES;

// Public project lifecycle status. Optional on Project for legacy JSON records.
export type ProjectStatus = 'Live' | 'In Dev' | 'Archived';

export function projectSectionTitles(project: Project): ProjectSectionTitles {
    const titles = { ...DEFAULT_PROJECT_SECTION_TITLES };
    for (const key of Object.keys(titles) as (keyof ProjectSectionTitles)[]) {
        titles[key] = project.sectionTitles?.[key]?.trim() || titles[key];
    }
    return titles;
}

// Backend stores each switch as an individual boolean on the project record.
export const DEFAULT_PROJECT_SECTION_VISIBILITY = {
    longDescriptionEn: true,
    problemStatmentEn: true,
    responsibilitiesEn: true,
    skillsEn: true,
    featuresEn: true,
    challengesEn: true,
    decisionsEn: true,
    codeSnippetsEn: true,
    logUpdatesEn: true,
    futureUpdatesEn: true,
};

export type ProjectSectionVisibility = {
    longDescriptionEn: boolean;
    problemStatmentEn: boolean;
    responsibilitiesEn: boolean;
    skillsEn: boolean;
    featuresEn: boolean;
    challengesEn: boolean;
    decisionsEn: boolean;
    codeSnippetsEn: boolean;
    logUpdatesEn: boolean;
    futureUpdatesEn: boolean;
};

/** Missing fields in older JSON projects are visible by default. */
export function projectSectionVisibility(project: Partial<Project>): ProjectSectionVisibility {
    return {
        longDescriptionEn: project.longDescriptionEn !== false,
        problemStatmentEn: project.problemStatmentEn !== false,
        responsibilitiesEn: project.responsibilitiesEn !== false,
        skillsEn: project.skillsEn !== false,
        featuresEn: project.featuresEn !== false,
        challengesEn: project.challengesEn !== false,
        decisionsEn: project.decisionsEn !== false,
        codeSnippetsEn: project.codeSnippetsEn !== false,
        logUpdatesEn: project.logUpdatesEn !== false,
        futureUpdatesEn: project.futureUpdatesEn !== false,
    };
}

/** A missing value on legacy JSON projects is treated as visible. */
export function isProjectVisible(project: Pick<Project, 'projectEn'>): boolean {
    return project.projectEn !== false;
}

export interface Project 
{
    sectionTitles?: Partial<ProjectSectionTitles>;
    "id":string;
    "workFor":string;
    "category":string;
    "name":string;
    "role":string;
    "status"?:ProjectStatus; // Legacy records may not have this field yet
    "projectEn"?: boolean; // Show this project publicly; defaults to true for legacy records
    "start":string;
    "end":string;
    "shortDescription":string; //tagline
    "longDescription":string; //overview
    "problemStatment":string;
    "responsibilities":Array<string>; //my role
    "skills":Array<string>; //tech stack
    "features":Array<string>;
    "challenges":Array<string>;
    "decisions":Array<string>;
    "codeSnippets":Array<{title: string;
                          language: string;
                          code: string;}>;
    "logUpdates":Array<string>;
    "futureUpdates":Array<string>;

    // Visibility flags are optional for compatibility with older JSON records.
    longDescriptionEn?: boolean;
    problemStatmentEn?: boolean;
    responsibilitiesEn?: boolean;
    skillsEn?: boolean;
    featuresEn?: boolean;
    challengesEn?: boolean;
    decisionsEn?: boolean;
    codeSnippetsEn?: boolean;
    logUpdatesEn?: boolean;
    futureUpdatesEn?: boolean;


    //resource paths
    "liveDemoPath":string;
    "liveDemoUrl":string;
    "githubUrl":string;
    "imageFileInfo":ResourceInfo;
    "videoFileInfo":ResourceInfo;
    "sysFlowDiagramFileInfo":ResourceInfo;
    "galleryImagesInfo":Array<ResourceInfo>;
}