import { Component, inject, signal, OnInit } from '@angular/core';
import { LearningExperienceItem } from '../../models/learning-experience-item';
import { applyEach, form, FormField, readonly, required } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { Api } from '../../services/api';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { ENVIRONMENT } from '../../../environment/environment';
import { ResourceInfo } from '../../models/resource';

@Component({
  selector: 'app-edit-learning-exp',
  imports: [FormField],
  templateUrl: './edit-learning-exp.html',
  styleUrl: './edit-learning-exp.css',
})
export class EditLearningExp implements OnInit
{
  private pageAction:string|null = "";
  private pageTitle:string|null = "";
  // private route = inject(ActivatedRoute);
  private lessonId:string|null = "";
  private learningInfo$!:Observable<LearningExperienceItem>;
  private isInfoLoaded = signal<boolean>(false);
  private selectedFile:File | null = null;
  private selectedFileType:'image' | 'pdf' | null = null;
  // private certInfo:ResourceInfo|null = {id:'',path:''};
  private certInfo=signal<ResourceInfo>({id:'',path:''});
  private dataToSubmit:LearningExperienceItem | null= 
  {
    id:"",
    workFor:"",
    courseName:"",
    courseDescription:"",
    category:"",
    skills:[], //tech stack
    start:"",
    end:"",
    certInfo: {id:'',path:''}
  }

  learningExperienceModel = signal<{
    "id":string,
    "workFor":string,
    "courseName":string,
    "courseDescription":string,
    "category":string,
    "skills":Array<string>,
    "start":string,
    "end":string,
    "certPath":string,
  }>(
  {
    id: "",
    workFor: "",
    courseName: "",
    courseDescription: "",
    category: "",
    skills:[""], 
    start: "",
    end: "",
    certPath: '', 
  });

  learningExperienceForm = form(this.learningExperienceModel, (validationSchema) => 
  {
    // Basic Information
    readonly(validationSchema.id);
    required(validationSchema.workFor, { message: "Purpose is required" });
    required(validationSchema.courseName, { message: "Course name is required" });
    required(validationSchema.courseDescription, { message: "Course Description is required" });
    readonly(validationSchema.category);

    applyEach(validationSchema.skills, (skill) => 
    {
      required(skill, { message: "Skills are required" });
    });
    
    required(validationSchema.start, { message: "Start is required" });
    // required(validationSchema.end, { message: "End is required" });    
  });
  
  constructor(private apiService:Api,private router:Router, private route:ActivatedRoute){}

  ngOnInit()
  {
    this.isInfoLoaded.set(false);
    // console.log("ng on init started");
    // console.log("Current URL:", this.router.url);
    // console.log("Snapshot params:", this.route.snapshot.params);
    // console.log("Snapshot param keys:", this.route.snapshot.paramMap.keys);
    // console.log("Snapshot query params:", this.route.snapshot.queryParams);

    //get id from url
    this.route.paramMap.subscribe(
    { 
      next:(params) => 
      {
      this.pageAction = params.get('action');

      if(this.pageAction == "add")
      {
        this.pageTitle = "Add Learning Experience";
        console.log("Learning "+this.pageAction);

        this.learningExperienceForm.category().value.set("Training");
      }
      else if(this.pageAction=="edit")
      {
        this.lessonId = params.get('id');
        this.pageTitle = "Edit Learning Experience";

        console.log("Learning "+this.pageAction +" page open for id:"+this.lessonId);

        this.learningInfo$ = this.apiService.getLessonById(this.lessonId!).pipe(shareReplay(1));

        this.learningInfo$.subscribe(
        {
          next:(responce)=>
          {
            const info = (
            {
              "id":responce.id,
              "workFor": responce.workFor,
              "courseName": responce.courseName,
              "courseDescription": responce.courseDescription,
              "category": responce.category,
              "skills": responce.skills,
              "start": responce.start,
              "end": responce.end,
              "certPath": responce.certInfo.path,
            });

            this.learningExperienceModel.set(info);
            console.log("Learning Info:");
            console.log(info);

            this.isInfoLoaded.set(true);
            console.log("isInfoLoaded: "+this.isInfoLoaded);

            this.certInfo.set(responce.certInfo);
            
          },
          error: (error) => 
          {
            alert('An error occurred.');
            console.error(error);
          }
        })
      }
    }});
  }

  //private methods ---------------------------------------------------------------------------
  private formatDataToSubmit():void
  {
    if(this.learningExperienceForm().valid())
    {
      const formData = this.learningExperienceForm().value();
      console.log("formData test");
      console.log(formData);

      if(this.certInfo())
      {
        const info = (
        {
          "id":formData.id,
          "workFor": formData.workFor,
          "courseName": formData.courseName,
          "courseDescription": formData.courseDescription,
          "category": formData.category,
          "skills": formData.skills,
          "start": formData.start,
          "end": formData.end,
          "certInfo":this.certInfo(),
        });

        this.dataToSubmit = info;
      }
      else
      {
        const info = (
        {
          "id":formData.id,
          "workFor": formData.workFor,
          "courseName": formData.courseName,
          "courseDescription": formData.courseDescription,
          "category": formData.category,
          "skills": formData.skills,
          "start": formData.start,
          "end": formData.end,
          "certInfo":{id:"",path:""},
        });

        this.dataToSubmit = info;
      }
    } 
  }

  // private editLearningExperience(event:Event)
  // {

  //   if(this.learningExperienceForm().valid())
  //   {
  //     const formData = this.learningExperienceForm().value();
  //     console.log("formData test");
  //     console.log(formData);

  //     const info = (
  //     {
  //       "id":formData.id,
  //       "workFor": formData.workFor,
  //       "courseName": formData.courseName,
  //       "courseDescription": formData.courseDescription,
  //       "category": formData.category,
  //       "skills": formData.skills,
  //       "start": formData.start,
  //       "end": formData.end,
  //       "certPath":this.certInfo!,
  //     });

  //     // call edit service
  //     this.apiService.editLearningInfo(this.lessonId!,info).subscribe({
  //       next: (response) => 
  //       {
  //         this.learningExperienceForm().reset();

  //         alert('Info was updated!');
  //         console.log(response);

  //         // this.router.navigate(['/']);
  //       },
  //       error: (error) => 
  //       {
  //         alert('An error occurred.');
  //         console.error(error);
  //       }
  //     });
  //   }

  // }

  // private addLearningExperience(event:Event)
  // {
  //   event.preventDefault();

  //   if(this.learningExperienceForm().valid())
  //   {
  //     const formData = this.learningExperienceForm().value();
  //     console.log("formData");
  //     console.log(formData);

  //     // call edit service
  //     this.apiService.addLearningInfo(this.learningExperienceForm().value()).subscribe(
  //     {
  //       next: (response) => 
  //       {
  //         this.learningExperienceForm().reset();

  //         alert('Info was added!');
  //         console.log(response);

  //         this.router.navigate(['/']);
  //       },
  //       error: (error) => 
  //       {
  //         alert('An error occurred.');
  //         console.error(error);
  //       }
  //     });
  //   }
  // }

  private addSkill(): void 
  {
    this.learningExperienceModel.update((current) => (
    {
      ...current,
      skills: [
        ...current.skills,
        ""
      ]
    }));
  }

  private deleteSkill(index:number): void 
  {
    this.learningExperienceModel.update((current) => 
    {
      const updatedSkills = current.skills.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        skills: updatedSkills.length > 0 ? updatedSkills : [""]
      };
    });
  }

  private uploadFile(event:Event): void 
  {
    // event.preventDefault();

    if (!this.selectedFile) 
    {
      alert('Please select an image or PDF file.');
      return;
    }

    const formData = new FormData();

    formData.append(
      'file',
      this.selectedFile,
      this.selectedFile.name
    );

    this.apiService.uploadFile(formData).subscribe(
    {
      next: (response) => 
      {
        console.log('File uploaded:', response);

        // this.learningExperienceForm.certPath().value.set(response.fileUrl);
        this.certInfo.set({id:response.id,path:response.fileUrl});

        this.formatDataToSubmit();

        alert('File uploaded successfully.');

        if(this.pageAction=="edit") this.editLearningExperience(event);
        else if(this.pageAction=="add") this.addLearningExperience(event);
      },
      error: (error) =>
      {
        console.error('File upload failed:', error);
        // alert('File upload failed.');
      }
    });
  }

  private editLearningExperience(event:Event)
  {
    if(this.dataToSubmit && this.lessonId)
    {
      // call edit service
      this.apiService.editLearningInfo(this.lessonId,this.dataToSubmit).subscribe({
        next: (response) => 
        {
          this.learningExperienceForm().reset();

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

  private addLearningExperience(event:Event)
  {
    if(this.dataToSubmit)
    {
      // call edit service
      this.apiService.addLearningInfo(this.dataToSubmit).subscribe(
      {
        next: (response) => 
        {
          this.learningExperienceForm().reset();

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
    else
    {
      console.log("no data to submit");
    }
  }

  private deleteLearningExperience(event:Event)
  {
    event.preventDefault();

    if(this.lessonId)
    {
      this.apiService.deleteLesson(this.lessonId).subscribe(
      {
        next:(response)=>
        {
          alert(response)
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
  
  //getter---------------------------------------------------------------------------
  get title()
  {
    return this.pageTitle;

  }
  
  get isEdit()
  {
    if(this.pageAction =="edit") return true;
    else return false;
  }

  get loadingStatus()
  {
    return this.isInfoLoaded();
  }

  get fileCertName()
  {
    return this.certInfo().path;
  }

  //public methods--------------------------------------------------------------------
  public cancelEdit()
  {
    //back to home
    this.router.navigate(['/']);
  }

  // public submitLearningExperience(event:Event)
  // {
  //   if(this.learningExperienceForm().valid())
  //   {
  //     event.preventDefault();

  //     const formData = this.learningExperienceForm().value();
  //     console.log("formData test");
  //     console.log(formData);

  //     const info = (
  //     {
  //       "id":formData.id,
  //       "workFor": formData.workFor,
  //       "courseName": formData.courseName,
  //       "courseDescription": formData.courseDescription,
  //       "category": formData.category,
  //       "skills": formData.skills,
  //       "start": formData.start,
  //       "end": formData.end,
  //       "certPath":this.certInfo!,
  //     });

  //     if(this.selectedFile)
  //     {
  //       console.log("test condiction1")

  //       this.uploadFile(event, info);
  //     }
  //     else if(!this.selectedFile)
  //     {
  //       console.log("test condiction2")
  //       // if(this.pageAction=="edit") this.editLearningExperience(event ,info);
  //       // else if(this.pageAction=="add") this.addLearningExperience(event, info);
  //     }

  //   }
  // }

  public addToSkills()
  {
    this.addSkill();
  }

  public removeSkill(index:number)
  {
    this.deleteSkill(index);
  }

  public removeSelectedFile():void
  {
    this.selectedFile = null;
    this.selectedFileType = null;

    const fileInput = document.getElementById(
      'fileUpload'
    ) as HTMLInputElement | null;

    if (fileInput) {
      fileInput.value = '';
    }
  }

  public onFileSelected(event: Event): void 
  {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    this.selectedFile = null;
    this.selectedFileType = null;

    if (!file) 
    {
      return;
    }

    const isImage = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

    if (!isImage && !isPdf) 
    {
      alert('Please select an image or PDF file.');
      input.value = '';
      return;
    }

    this.selectedFile = file;
    // this.certName = file.name;

    if (isImage) 
    {
      this.selectedFileType = 'image';

      const reader = new FileReader();

      // reader.onload = () => {
      //   this.filePreview = reader.result as string;
      // };

      reader.readAsDataURL(file);
    } 
    else 
    {
      this.selectedFileType = 'pdf';
    }
    console.log("onFileSelected",this.selectedFile,this.selectedFileType)
  }

  deleteSavedFile(filePath:string, event:Event)
  {
    event.preventDefault();

    if(!this.certInfo)
    {
      alert('No file retrieved.');
      return;
    }

    const certId = this.certInfo().id;

    console.log(certId);

    this.apiService.deleteFile(certId).subscribe(
    {
      next:(response)=>
      {
        // alert(response);
        console.log(response);
        this.certInfo.set({id:'',path:''});
      },
      error:(error)=>
      {
        console.error('File delete failed:', error);
      }
    })
  }

  public submitLearningExperience(event:Event)
  {
    event.preventDefault();

    if(this.selectedFile)
    {
      console.log("test condiction1")

      this.uploadFile(event);
    }
    else if(!this.selectedFile)
    {
      console.log("test condiction2")

      this.formatDataToSubmit();
      if(this.pageAction=="edit") this.editLearningExperience(event);
      else if(this.pageAction=="add") this.addLearningExperience(event);
    }
  }

  public deleteLesson(event:Event)
  {
    this.deleteLearningExperience(event);
  }
}

