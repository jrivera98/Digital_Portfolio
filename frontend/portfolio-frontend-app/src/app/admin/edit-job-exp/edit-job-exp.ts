import { Component, inject, signal } from '@angular/core';
import { applyEach, form, required, FormField, readonly } from '@angular/forms/signals';
import { JobExperienceItem } from '../../models/job-experience-item.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Api } from '../../services/api';
import { Observable, shareReplay } from 'rxjs';

@Component({
  selector: 'app-edit-job-exp',
  imports: [FormField],
  templateUrl: './edit-job-exp.html',
  styleUrl: './edit-job-exp.css',
})

export class EditJobExp 
{
  private pageAction:string|null = "";
  private pageTitle:string|null = "";
  private route = inject(ActivatedRoute);
  private jobId:string|null = "";
  private jobInfo$!:Observable<JobExperienceItem>;

  readonly jobCategories = 
  [
    {
      id: 'internship',
      label: 'Internship',
      value: 'Internship'
    },
    {
      id: 'part-time',
      label: 'Part Time',
      value: 'Part Time'
    },
    {
      id: 'full-time',
      label: 'Full Time',
      value: 'Full Time'
    }
  ] as const;

  jobExperienceModel = signal<JobExperienceItem>(
  {
    id:"",
    role: "",
    category: "",
    tagLine: "",
    company: "",
    start: "",
    end: "",
    shortDescription: "",
    companyDescription: "",
    fullRoleDescription: [""],
    skills: [""],
    lessonLearned: [""]
  });

  jobExperienceForm = form(this.jobExperienceModel,(validationSchema) => 
  {
    // Basic Information
    readonly(validationSchema.id);
    required(validationSchema.role, { message: "Role is required" });
    required(validationSchema.category, { message: "Category is required" });
    required(validationSchema.tagLine, { message: "Tag line is required" });
    required(validationSchema.company, { message: "Company is required" });
    required(validationSchema.start, { message: "Start is required" });
    required(validationSchema.end, { message: "End is required" });
    required(validationSchema.shortDescription, { message: "Description is required" });
    required(validationSchema.companyDescription, { message: "Description is required" });
    
    applyEach(validationSchema.fullRoleDescription, (roleDescription) => 
    {
      required(roleDescription, { message: "Description is required" });
    });
    applyEach(validationSchema.skills, (skill) => 
    {
      required(skill, { message: "Skills are required" });
    });
    applyEach(validationSchema.lessonLearned, (lesson) => 
    {
      required(lesson, { message: "Description is required" });
    });
    // required(validationSchema.fullRoleDescription, { message: "Description is required" });
    // required(validationSchema.skills, { message: "Skills is required" });
    // required(validationSchema.lessonLearned, { message: "Description is required" });
  });

  constructor(private apiService:Api, private router:Router){}

  ngOnInit()
  {
    //get id from url
    this.route.paramMap.subscribe(params => 
    {
      this.pageAction = params.get('action');

      if(this.pageAction == "add")
      {
        this.pageTitle = "Add Job Experience";
        console.log("Job "+this.pageAction);
      }

      else if(this.pageAction=="edit")
      {
        this.jobId = params.get('id');
        this.pageTitle = "Edit Job Experience";

        console.log("Project "+this.pageAction +" page open for id:"+this.jobId);

        this.jobInfo$ = this.apiService.getJobById(this.jobId!).pipe(shareReplay(1));

        this.jobInfo$.subscribe({
          next:(info)=>
          {
            this.jobExperienceModel.set(info);
          }
        })
      }
    });

  }

  //getter ------------------------------------------------------------------------------
  get title()
  {
    return this.pageTitle;

  }

  get isEdit()
  {
    if(this.pageAction =="edit") return true;
    else return false;
  }

  //private methods ---------------------------------------------------------------------------
  private editJobExperience(event:Event)
  {
    event.preventDefault();

    if(this.jobExperienceForm().valid())
    {
      const formData = this.jobExperienceForm().value();
      console.log("formData");
      console.log(formData);

      // call edit service
      this.apiService.editJobInfo(this.jobId!,this.jobExperienceForm().value()).subscribe({
        next: (response) => 
        {
          this.jobExperienceForm().reset();

          alert('Info was updated!');
          console.log(response);

          this.router.navigate(['/']);
        },
        error: (error) => 
        {
          alert('An error occurred.');
          console.error(error);
        }
      });
    }

  }

  private addJobExperience(event:Event)
  {
    event.preventDefault();

    if(this.jobExperienceForm().valid())
    {
      const formData = this.jobExperienceForm().value();
      console.log("formData");
      console.log(formData);

      // call edit service
      this.apiService.addJob(this.jobExperienceForm().value()).subscribe({
        next: (response) => 
        {
          this.jobExperienceForm().reset();

          alert('Info was added!');
          console.log(response);

          this.router.navigate(['/']);
        },
        error: (error) => 
        {
          alert('An error occurred.');
          console.error(error);
        }
      });
    }

  }

  private deleteJobExperience(event:Event)
  {
    event.preventDefault();

    if(this.jobId)
    {
      this.apiService.deleteJob(this.jobId).subscribe(
      {
        next:(response)=>
        {
          console.log(response)
          this.router.navigate(['/']);
        },
        error:(error)=>
        {
          console.log(error);
        }
      }
      )
    }
  }

  private addRoleDescription(): void 
  {
    this.jobExperienceModel.update((current) => (
    {
      ...current,
      fullRoleDescription: [
        ...current.fullRoleDescription,
        ""
      ]
    }));
  }

  private deleteRoleDescription(index:number): void 
  {
    this.jobExperienceModel.update((current) =>
    {
      const updatedDescriptions =
          current.fullRoleDescription.filter((_, itemIndex) => itemIndex !== index);

        return {
          ...current,
          fullRoleDescription:
            updatedDescriptions.length > 0 ? updatedDescriptions : [""]
        };
    });
  }

  private addSkill(): void {
    this.jobExperienceModel.update((current) => ({
      ...current,
      skills: [
        ...current.skills,
        ""
      ]
    }));
  }

  private deleteSkill(index:number): void 
  {

    this.jobExperienceModel.update((current) => 
    {
      const updatedSkills = current.skills.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        skills: updatedSkills.length > 0 ? updatedSkills : [""]
      };
    });

  
  }

  private addLessonLearned(): void {
    this.jobExperienceModel.update((current) => ({
      ...current,
      lessonLearned: [
        ...current.lessonLearned,
        ""
      ]
    }));
  }

  private deleteLessonLearned(index:number): void 
  {
    this.jobExperienceModel.update((current) => 
    {
      const updatedLessons =
          current.lessonLearned.filter((_, itemIndex) => itemIndex !== index);

        return {
          ...current,
          lessonLearned:
            updatedLessons.length > 0 ? updatedLessons : [""]
        };
    });
  }

  //public methods-----------------------------------------------------------------------------
  public cancelEdit()
  {
    //back to home
    this.router.navigate(['/']);
  }

  public submitJobExperience(event:Event)
  {
    if(this.pageAction=="edit") this.editJobExperience(event);
    else if(this.pageAction=="add") this.addJobExperience(event);
  }

  public addFeatures(feature:string)
  {

    switch(feature)
    {
      case "lessons": 
        this.addLessonLearned();
        break;

      case "skills": 
        this.addSkill();
        break;

      case "roleDescriptions": 
        this.addRoleDescription();
        break;
    }
  }

  public removeFeature(id:string, index:number)
  {
    switch(id)
    {
      case "lessons": 
        this.deleteLessonLearned(index);
        break;

      case "skills": 
        this.deleteSkill(index);
        break;

      case "roleDescriptions": 
        this.deleteRoleDescription(index);
        break;
    }
  }

  public deleteJob(event:Event)
  {
    this.deleteJobExperience(event);
  }
}
