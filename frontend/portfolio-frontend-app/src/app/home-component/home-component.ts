import { Component, signal, OnInit, inject, input } from '@angular/core';
import { Introduction } from './introduction/introduction';
import { AboutMe } from './about-me/about-me';
import { InteractiveTerminal } from "./interactive-terminal/interactive-terminal";

// import { Skills,JobExperience,learningExperience,ProjectsInfo,EngineeringProcess } from '../../assets/data/info';
import { Skills,JobExperience,learningExperience,ProjectsInfo,EngineeringProcess } from '../../assets/data/revised_info';

import { JobExperienceItem } from '../models/job-experience-item.model';
import { JobExp } from './job-exp/job-exp';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { Contact } from "./contact/contact";

import { Api } from '../services/api';
import { AboutInfo } from '../models/AboutInfo';
import { forkJoin, Observable, shareReplay } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { LearningExperienceItem } from '../models/learning-experience-item';
// import { Projects } from '../projects/projects';
import { Project } from '../models/project.model';
import { Experience } from '../models/experience.model';
import { AuthService } from '../security/auth.service';

export interface ProjectsList
{
    "projectCategory": string;
    "projects": Array<Project>;
}

@Component({
  selector: 'app-home-component',
  imports: [Introduction, AboutMe, InteractiveTerminal, JobExp, RouterLink, Contact],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent implements OnInit
{
  private aboutInfo$!:Observable<AboutInfo>;
  private aboutInfo:AboutInfo=({
    id:"",
    name :"",
    firstName :"",
    lastName :"",
    greeting :"",
    role :"",
    yearsOfExperience :"",
    startWorkingDate :"",
    desiredRole :"",
    tagline :"",
    shortTagline :"",
    introImgPath :"",
    email :"",
    aboutDescription :"",
    aboutMeFeatures:[],
    metrics:[],
    skills:[],
    engineeringProcess:[],
    funFacts:[],
  });

  private jobList$!:Observable<JobExperienceItem[]>;
  private learningExpList$!:Observable<LearningExperienceItem[]>;
  private projectList$!:Observable<Project[]>;

  private timelineExperiences:Experience[] = [];
  private projects:ProjectsList[] = [];
  private interactiveTerminalExperience:Experience[] = [];

  // protected isAdmin = input.required<boolean>();

  private route = inject(ActivatedRoute);
  private isInfoLoaded = signal<boolean>(false);
  private isjobSelected = signal<boolean>(false);
  private selectedJobId: string="";
  private selectedJob = signal<JobExperienceItem>
  ({
    id:"",
    role: "",
    category: "",
    tagLine: "",
    company: "",
    start: "",
    end: "",
    shortDescription: "",
    companyDescription: "",
    fullRoleDescription: [],
    skills: [],
    lessonLearned: [],
  });

  constructor(private infoService: Api, private authService:AuthService, private router:Router){}

  //full timelineEXP arry
  // void settimelineExp(){
  ngOnInit()
  {
    console.log('the home Component has been initialized!');

    //check if admin is logged in

    this.isjobSelected.set(false);
    this.isInfoLoaded.set(false);

    // console.log(this.isjobSelected);

    //get info from backend files
    // this.aboutInfo$ = this.infoService.getPersonalInfo();
    
    // this.jobList$ = this.infoService.getJobExpItems().pipe(shareReplay(1));
    // this.learningExpList$ = this.infoService.getLearningExpItems().pipe(shareReplay(1));
    // this.projectList$ = this.infoService.getAllProjectsItems().pipe(shareReplay(1));

    //add job exp to timeline experience
    // this.jobList$.subscribe(
    // {
    //   next: (jobs)=>
    //   {
    //     // console.log(jobs);

    //     jobs.map((job) => 
    //     {
    //       // console.log(job);

    //       const exp:Experience= 
    //       {
    //         "id": job.id,
    //         "expTitle": job.role,
    //         "workFor":job.company,
    //         "description": job.shortDescription,
    //         "category": job.category,
    //         // "skills": [],
    //         "start": job.start,
    //         "end": job.end,
    //       }
    //       // console.log("exp");
    //       // console.log(exp);

    //       this.timelineExperiences.push(exp);
    //       // console.log("timelineExperiences 1");
    //       // console.log(this.timelineExperiences);
    //     });
    //   },
    //   error: (error)=>
    //   {
    //     console.error('Failed to load jobs', error);
    //   }
    // });   

    // // //add learning to timeline experience
    // this.learningExpList$.subscribe(
    // {
    //   next: (cources)=>
    //   {
    //     console.log(cources);

    //     cources.map((cource) => 
    //     {
    //       // console.log(cource);

    //       const exp:Experience= 
    //       {
    //         "id": cource.id,
    //         "expTitle": cource.courseName,
    //         "workFor":cource.workFor,
    //         "description": cource.courseDescription,
    //         "category": cource.category,
    //         // "skills": [],
    //         "start": cource.start,
    //         "end": cource.end,
    //       }
    //       // console.log("exp");
    //       // console.log(exp);

    //       this.timelineExperiences.push(exp);
    //       // console.log("timelineExperiences 2");
    //       // console.log(this.timelineExperiences);
    //     });
    //   },
    //   error: (error)=>
    //   {
    //     console.error('Failed to load course info', error);
    //   }
    // });

    // //add projects to timeline experience
    // this.projectList$.subscribe(
    // {
    //   next: (projects)=>
    //   {
    //     console.log("projects");

    //     console.log(projects);

    //     //add projects to timeline experience
    //     projects.map((project) => 
    //     {
    //       console.log(project);

    //       const exp:Experience= 
    //       {
    //         "id": project.id,
    //         "expTitle": project.name,
    //         "workFor":project.workFor,
    //         "description": project.shortDescription,
    //         "category": project.category,
    //         "start": project.start,
    //         "end": project.end,
    //       }
    //       console.log("exp");
    //       console.log(exp);

    //       this.timelineExperiences.push(exp);
    //       console.log("timelineExperiences 2");
    //       console.log(this.timelineExperiences);

    //       // const projList:ProjectsList=
    //       // {
    //       //   "projectsCategory": project.category,
    //       //   "projects":[]
    //       // }
    //       // projList.projects.push(project);



    //     });

    //     //Group projects by category
    //     this.projects = projects.reduce((projectGroups: ProjectsList[], project) => 
    //     {
    //       const existingCategory = projectGroups.find(
    //         (group) => group.projectCategory === project.category
    //       );

    //       if (existingCategory) 
    //       {
    //         existingCategory.projects.push(project);
    //       } 
    //       else 
    //       {
    //         projectGroups.push(
    //         {
    //           projectCategory: project.category,
    //           projects: [project],
    //         });
    //       }

    //       return projectGroups;
    //   }, []);

    //     console.log("grouped projects");
    //     console.log(this.projects);
    //   },
    //   error: (error)=>
    //   {
    //     console.error('Failed to load projects info', error);
    //   }
    // });

    //add job exp/learning/projects to timeline experience and sort it
    forkJoin(
    {
      //about info
      about: this.infoService.getPersonalInfo(),
      
      //exp
      jobs: this.infoService.getJobExpItems(),
      projects: this.infoService.getAllProjectsItems(),
      learning: this.infoService.getLearningExpItems(),
    }).subscribe(
    {
      next: ({ about, jobs, projects, learning }) => 
      {
        //about
        if(about)
        {
          this.aboutInfo = about;
        }
        else 
        {
          console.log("About info is empty or null");
        }

        //timeline exp
        const jobExperiences: Experience[] = jobs.map((job) => (
        {
          id: job.id,
          expTitle: job.role,
          workFor: job.company,
          description: job.shortDescription,
          category: job.category,
          start: job.start,
          end: job.end,
        }));

        const learningExperiences: Experience[] = learning.map((course) => (
        {
          id: course.id,
          expTitle: course.courseName,
          workFor: course.workFor,
          description: course.courseDescription,
          category: course.category,
          start: course.start,
          end: course.end,
        }));

        const projectExperiences: Experience[] = projects.map((project) => (
        {
          id: project.id,
          expTitle: project.name,
          workFor: project.workFor,
          description: project.shortDescription,
          category: project.category,
          start: project.start,
          end: project.end,
        }));

        this.timelineExperiences = 
        [
          ...jobExperiences,
          ...learningExperiences,
          ...projectExperiences,
        ];

        this.interactiveTerminalExperience = [... jobExperiences];

        console.log("timelineExperiences 2");
        console.log(this.timelineExperiences);
        //sort timeline experience by start/end
        this.sortTimelineExperiences();

        //Group projects by category
        this.projects = projects.reduce((projectGroups: ProjectsList[], project) => 
        {
          const existingCategory = projectGroups.find(
            (group) => group.projectCategory === project.category
          );

          if (existingCategory) 
          {
            existingCategory.projects.push(project);
          } 
          else 
          {
            projectGroups.push(
            {
              projectCategory: project.category,
              projects: [project],
            });
          }

          return projectGroups;
        }, []);

        console.log("grouped projects");
        console.log(this.projects);

        //check all info to be displayed is recieved
        if(about && jobExperiences.length>0 && learningExperiences.length>0 && projectExperiences.length>0 && projects.length>0)
        {
          this.isInfoLoaded.set(true);
          console.log("LoadingStatus:"+ this.isInfoLoaded);

        }
      },
      error: (error) => {
        console.error('Failed to load timeline data', error);
      },
    });
  }

  ngAfterViewInit() 
  {
  
    this.route.fragment.subscribe(fragment => 
    {
      if (fragment) 
      {
          // Scroll to the element smoothly
          document.getElementById(fragment)
            ?.scrollIntoView({ behavior: 'smooth' });
      } 
      else 
      {
          // No fragment → start at top
          window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  //private methods----------------------------------------------
  private isOngoingDate(value: string): boolean
  {
    if (!value) return false;

    const cleanedValue = value.trim().toLowerCase();

    return (
      cleanedValue === 'ongoing' ||
      cleanedValue === 'present' ||
      cleanedValue === 'current' ||
      cleanedValue === 'now'
    );
  }

  private parseMonthYear(value: string): number 
  {
    if (!value) return 0;

    const cleanedValue = value.trim().toLowerCase();

    if (this.isOngoingDate(cleanedValue)) 
    {
      return Number.MAX_SAFE_INTEGER;
    }
  
    const monthMap: Record<string, number> = 
    {
      january: 0,
      jan: 0,
      february: 1,
      feb: 1,
      march: 2,
      mar: 2,
      april: 3,
      apr: 3,
      may: 4,
      june: 5,
      jun: 5,
      july: 6,
      jul: 6,
      august: 7,
      aug: 7,
      september: 8,
      sept: 8,
      sep: 8,
      october: 9,
      oct: 9,
      november: 10,
      nov: 10,
      december: 11
    };
  
    const parts = cleanedValue.split(/\s+/);

    if (parts.length >= 2) {
      const month = monthMap[parts[0]];
      const year = Number(parts[1]);

      if (month !== undefined && !Number.isNaN(year)) {
        return new Date(year, month, 1).getTime();
      }
    }

    // fallback if the value is only a year
    const yearMatch = cleanedValue.match(/\d{4}/);

    if (yearMatch) {
      return new Date(Number(yearMatch[0]), 0, 1).getTime();
    }

    return 0;
  }

  private sortTimelineExperiences(): void 
  {
    this.timelineExperiences = [...this.timelineExperiences].sort((a, b) => 
    {
      const aIsOngoing = this.isOngoingDate(a.start) || this.isOngoingDate(a.end);
      const bIsOngoing = this.isOngoingDate(b.start) || this.isOngoingDate(b.end);

      if (aIsOngoing && !bIsOngoing) return -1;
      if (!aIsOngoing && bIsOngoing) return 1;

      const aEndDate = this.parseMonthYear(a.end);
      const bEndDate = this.parseMonthYear(b.end);

      if (aEndDate !== bEndDate) {
        return bEndDate - aEndDate;
      }

      const aStartDate = this.parseMonthYear(a.start);
      const bStartDate = this.parseMonthYear(b.start);

      return bStartDate - aStartDate;
    });
  }

  //getters -----------------------------------------------------
  get personalInfo()//personalInfoText()
  {
    // return this.aboutInfo$;
    return this.aboutInfo;

  }
  
  get timelineExp()
  {
    return this.timelineExperiences;
  }

  get getProjects()
  {
    return this.projects;
  }

  get getisjobSelected()
  {
    return this.isjobSelected;
  }

  get getJobSelected()
  {
    return this.selectedJob();
  }

  get interactiveTerminalExp()
  {
    return this.interactiveTerminalExperience;
  }

  get canEdit()
  {
    console.log("isAdminSession");
    console.log(this.authService.isAdmin());
    return this.authService.isAdmin();
  }

  get LoadingStatus()
  {
    // console.log("LoadingStatus");
    // console.log(this.isInfoLoaded);
    return this.isInfoLoaded();
  }

  // public methods ------------------------------------------------
  public onjobSelect(selJob:Experience)
  {
    // const jobId = job.id;

    //---- call service 
    const job$ = this.infoService.getJobById(selJob.id).pipe(shareReplay(1));

    job$.subscribe(
    {
      next: (job)=>
      {
        console.log(job);

        if(job) this.selectedJob.set(job);

        console.log(this.selectedJob);
        this.isjobSelected.set(true);
        console.log(this.isjobSelected);

      }
    }
    )

    // const job = this.jobList.find((job)=>job.id === selJob.id);
    // if(job$) this.selectedJob.set(job);
    // this.isjobSelected = true;
  }

  public onCancelTask(isCancel:boolean)
  {
    // this.isjobSelected = false;
    this.isjobSelected.set(false);

    
  }

  public onEdit(id:string, category:string)
  {
    if(category==="Full Time" || category==="Part Time" || category==="Internship")//job exp
    {
      this.router.navigate(['admin/edit/job-exp/'+id]);
    }
    else if(category==="Training") // learning exp
    {
      this.router.navigate(['admin/edit/learning-exp/'+id]);
    }
    else //project
    {
      this.router.navigate(['admin/edit/project/'+id]);
    }
  }

}
