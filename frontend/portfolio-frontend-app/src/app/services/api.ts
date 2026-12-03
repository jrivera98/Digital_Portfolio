import { Injectable } from '@angular/core';
import { ENVIRONMENT,ADMIN_API_URLS } from '../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay, tap } from 'rxjs';
import { AboutInfo } from '../models/AboutInfo';
import { JobExperienceItem } from '../models/job-experience-item.model';
import { EmailSchema } from '../models/email-info';
import { LearningExperienceItem } from '../models/learning-experience-item';
import { Project } from '../models/project.model';
import { normalizeProject } from '../models/project-media';

interface StoredFileResponse
{
  id:string,
  message:string,
  fileName:string,
  fileUrl:string,
  fileType:string
}

@Injectable({
  providedIn: 'root',
})
export class Api 
{
  private baseApiUrl = ENVIRONMENT.apiBaseUrl;
  private submitContactFormURL = this.baseApiUrl+"/submit-form/emails";
  private experienceUrl = this.baseApiUrl+"/experience";
  private jobExperienceUrl = this.experienceUrl+"/job";
  // private learningExperience =  this.baseApiUrl+"/experience/learning";
  private aboutMeInfoUrl = this.baseApiUrl+"/personal-info/about-me";
  private projectsUrl = this.baseApiUrl+"/projects";

  private personalInfoCache$?:Observable<AboutInfo>;
  private projectsCache$?:Observable<Project[]>;

  constructor(private http:HttpClient){}

  //get ----------------------------------------------------------------------------------------
  getPersonalInfo():Observable<AboutInfo>
  {
    if(!this.personalInfoCache$)
    {
      this.personalInfoCache$ = this.http.get<AboutInfo>(this.aboutMeInfoUrl).pipe(
        shareReplay({
          bufferSize:1,
          refCount:false
        })
      );
    }

    return this.personalInfoCache$;
    //return this.http.get<AboutInfo>(this.aboutMeInfoUrl);
  }

  getJobExpItems():Observable<JobExperienceItem[]>
  {
    return this.http.get<JobExperienceItem[]>(this.jobExperienceUrl);
  }

   getLearningExpItems():Observable<LearningExperienceItem[]>
  {
    const learningExperience = this.experienceUrl+"/learning";

    return this.http.get<LearningExperienceItem[]>(learningExperience);
  }

  getAllProjectsItems():Observable<Project[]>
  {
    if(!this.projectsCache$)
    {
      this.projectsCache$ = this.http.get<Project[]>(this.projectsUrl).pipe(
        map(projects => projects.map(normalizeProject)),
        shareReplay({
          bufferSize:1,
          refCount:false
        })
      );
    }

    return this.projectsCache$;
  }

  //get by id-----------------------------------------------------------------------------------
  getJobById(id:string):Observable<JobExperienceItem>
  {
    return this.http.get<JobExperienceItem>(this.jobExperienceUrl+"/"+id);
  }

  getProjectById(id:string):Observable<Project>
  {
    return this.http.get<Project>(this.projectsUrl+"/project/"+id).pipe(map(normalizeProject));
  }

  getLessonById(id:string):Observable<LearningExperienceItem>
  {
    const lessonExperienceUrl = this.experienceUrl+"/lesson/"+id;
    return this.http.get<LearningExperienceItem>(lessonExperienceUrl);
  }

  // post --------------------------------------------------------------------------------------
  editPersonalInfo(updatedInfo:AboutInfo):Observable<string>
  {
    const editUrl = ADMIN_API_URLS.editPersonalInfoUrl;
    return this.http.post<string>(editUrl,updatedInfo);
  }

  submitContactFormData(formData:EmailSchema):Observable<string>
  {
    return this.http.post<string>(this.submitContactFormURL,formData);
  }

  addProject(newProject:Project):Observable<Map<string,Object>>
  {
    const addUrl = ADMIN_API_URLS.addProjectUrl;
    return this.http.post<Map<string,Object>>(addUrl,newProject).pipe(tap(() => this.refreshProjects()));
  }
  
  addJob(newJOb:JobExperienceItem):Observable<Map<string,Object>>
  {
    const addUrl = ADMIN_API_URLS.addJobUrl;
    return this.http.post<Map<string,Object>>(addUrl,newJOb);
  }
  
  addLearningInfo(newCourse:LearningExperienceItem):Observable<Map<string,Object>>
  {
    const addUrl = ADMIN_API_URLS.addLearningUrl;
    return this.http.post<Map<string,Object>>(addUrl,newCourse);
  }

  uploadFile(newFile:FormData):Observable<StoredFileResponse>
  {
    const addUrl:string = ADMIN_API_URLS.addFileUrl;
    return this.http.post<StoredFileResponse>(addUrl,newFile);
  }

  uploadFiles(newFiles:FormData):Observable<Array<StoredFileResponse>>
  {
    const addUrl:string = ADMIN_API_URLS.addFilesUrl;
    return this.http.post<Array<StoredFileResponse>>(addUrl,newFiles);
  }

  //put----------------------------------------------------------------------------------------
  editJobInfo(id:string,updatedInfo:JobExperienceItem):Observable<string>
  {
    const editUrl = ADMIN_API_URLS.editJobInfoUrl+"/"+id;
    return this.http.put<string>(editUrl,updatedInfo);
  }

  editLearningInfo(id:string,updatedInfo:LearningExperienceItem):Observable<string>
  {
    const editUrl = ADMIN_API_URLS.editLearningInfoUrl+"/"+id;
    return this.http.put<string>(editUrl,updatedInfo);
  }

  editProjectInfo(id:string,updatedInfo:Project):Observable<string>
  {
    const editUrl = ADMIN_API_URLS.editProjectInfoUrl+"/"+id;
    console.log("test link");
    console.log(editUrl);
    return this.http.put<string>(editUrl,updatedInfo).pipe(tap(() => this.refreshProjects()));
  }

  //Delete--------------------------------------------------------------------------------------------
  deleteFile(fileId:string):Observable<string>
  {
    const deleteUrl:string = ADMIN_API_URLS.deleteFileUrl+"/"+fileId;
    return this.http.delete<string>(deleteUrl);
  }

  deleteJob(jobId:string):Observable<Map<string,string>>
  {
    const deleteUrl:string = ADMIN_API_URLS.deleteJobUrl+"/"+jobId;
    return this.http.delete<Map<string,string>>(deleteUrl);
  }

  deleteLesson(lessonId:string):Observable<Map<string,string>>
  {
    const deleteUrl:string = ADMIN_API_URLS.deleteLearningUrl+"/"+lessonId;
    return this.http.delete<Map<string,string>>(deleteUrl);
  }

  deleteProject(projectId:string):Observable<Map<string,string>>
  {
    const deleteUrl:string = ADMIN_API_URLS.deleteProjectUrl+"/"+projectId;
    return this.http.delete<Map<string,string>>(deleteUrl);
  }
  // clear cache -------------------------------------------------------------------------------------
  refreshProjects():void
  {
    this.projectsCache$ = undefined;
    this.personalInfoCache$ = undefined;
  }
}
