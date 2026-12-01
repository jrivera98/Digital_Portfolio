import { ResourceInfo } from "./resource";

export interface LearningExperienceItem 
{
    "id":string;
    "workFor":string;
    "courseName":string;
    "courseDescription":string;
    "category":string;
    "skills":Array<string>; //tech stack
    "start":string;
    "end":string;
    "certInfo":ResourceInfo;
}