import { ResourceInfo } from "./resource";

export interface Project 
{
    "id":string;
    "workFor":string;
    "category":string;
    "name":string;
    "role":string;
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

    //resource paths
    "liveDemoPath":string;
    "liveDemoUrl":string;
    "githubUrl":string;
    "imageFileInfo":ResourceInfo;
    "videoFileInfo":ResourceInfo;
    "sysFlowDiagramFileInfo":ResourceInfo;
    "galleryImagesInfo":Array<ResourceInfo>;
}
