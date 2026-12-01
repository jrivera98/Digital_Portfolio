import { Component, inject, signal } from '@angular/core';
import { applyEach, form, FormField, readonly, required, validate } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { Project } from '../../models/project.model';
import { Observable } from 'rxjs';
import { Api } from '../../services/api';
import { shareReplay } from 'rxjs/operators';
import { ResourceInfo } from '../../models/resource';

@Component({
  selector: 'app-add-edit-project',
  imports: [FormField],
  templateUrl: './add-edit-project.html',
  styleUrl: './add-edit-project.css',
})
export class AddEditProject 
{
  private pageAction:string|null = "";
  private pageTitle:string|null = "";
  private projectId:string|null="";
  private route = inject(ActivatedRoute)
  private project$!:Observable<Project>;

  private mainProjectImgFile:File | null = null;
  private projectVideoFile:File | null = null;
  private sysFlowImgFile:File | null = null;  
  private mainProjectImgFileInfo=signal<ResourceInfo>({id:'',path:''});
  private projectVideoFileInfo=signal<ResourceInfo>({id:'',path:''});
  private sysFlowImgFileInfo=signal<ResourceInfo>({id:'',path:''});
  

  projectModel = signal<Project>(
  {
    id:"",
    workFor:"",
    category:"",
    name:"",
    role:"",
    start:"",
    end:"",
    shortDescription:"", //tagline
    longDescription:"", //overview
    problemStatment:"",
    responsibilities:[], //my role
    skills:[], //tech stack
    features:[],
    challenges:[],
    decisions:[],
    codeSnippets:[
    {
      title: "",
      language: "",
      code: ""
    }],
    logUpdates:[],
    futureUpdates:[],

    //resource paths
    liveDemoPath:"",
    liveDemoUrl:"",
    githubUrl:"",
    imageFileInfo: {id:'',path:''},
    videoFileInfo: {id:'',path:''},
    sysFlowDiagramFileInfo: {id:'',path:''},
    galleryImagesInfo:[],
  });

  projectForm = form(this.projectModel, (validationSchema) => 
  {
    // ID should not be edited
    readonly(validationSchema.id);

    // Basic Information
    required(validationSchema.workFor, { message: "Work for is required" });
    required(validationSchema.category, { message: "Category is required" });
    required(validationSchema.name, { message: "Project name is required" });
    required(validationSchema.role, { message: "Role is required" });
    required(validationSchema.start, { message: "Start date is required" });
    required(validationSchema.end, { message: "End date is required" });
    required(validationSchema.shortDescription, { message: "Short description is required" });
    required(validationSchema.longDescription, { message: "Long description is required" });
    required(validationSchema.problemStatment, { message: "Problem statement is required" });

    // Responsibilities / My Role
    applyEach(validationSchema.responsibilities, (responsibility) => {
      required(responsibility, { message: "Responsibility is required" });
    });

    // Skills / Tech Stack
    applyEach(validationSchema.skills, (skill) => {
      required(skill, { message: "Skill is required" });
    });

    // Features
    applyEach(validationSchema.features, (feature) => {
      required(feature, { message: "Feature is required" });
    });

    // Challenges
    applyEach(validationSchema.challenges, (challenge) => {
      required(challenge, { message: "Challenge is required" });
    });

    // Decisions
    applyEach(validationSchema.decisions, (decision) => {
      required(decision, { message: "Decision is required" });
    });

    // Code Snippets
    applyEach(validationSchema.codeSnippets, (snippet) => {
      required(snippet.title, { message: "Code snippet title is required" });
      required(snippet.language, { message: "Code snippet language is required" });
      required(snippet.code, { message: "Code snippet code is required" });
    });

    // Log Updates
    applyEach(validationSchema.logUpdates, (logUpdate) => {
      required(logUpdate, { message: "Log update is required" });
    });

    // Future Updates
    applyEach(validationSchema.futureUpdates, (futureUpdate) => {
      required(futureUpdate, { message: "Future update is required" });
    });

    // Resource Paths
    required(validationSchema.imageFileInfo, { message: "Image URL is required" });
    // required(validationSchema.liveDemoPath, { message: "Live demo path is required" });
    // required(validationSchema.liveDemoUrl, { message: "Live demo URL is required" });
    // required(validationSchema.githubUrl, { message: "GitHub URL is required" });
    // required(validationSchema.videoURL, { message: "Video URL is required" });
    // required(validationSchema.sysFlowDiagramPath, { message: "System flow diagram path is required" });

    // Gallery Images
    // applyEach(validationSchema.galleryImages, (galleryImage) => {
    //   required(galleryImage, { message: "Gallery image path is required" });
    // });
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
        this.pageTitle = "Add Project";
        console.log("Project "+this.pageAction);

      }
      else if(this.pageAction=="edit")
      {
        this.projectId = params.get('id');

        console.log("Project "+this.pageAction +" page open for id:"+this.projectId);

        this.pageTitle = "Edit Project";

        this.project$ = this.apiService.getProjectById(this.projectId!).pipe(shareReplay(1));

        this.project$.subscribe(
        {
          next:(info)=>
          {
            this.projectModel.set(info);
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

  get mainProjectImgName()
  {
    return this.mainProjectImgFile?.name;
  }

  get projectVideoName()
  {
    return ""
  }

  get sysFlowImgName()
  {
    return ""
  }

  get isEdit()
  {
    if(this.pageAction =="edit") return true;
    else return false;
  }

  //private methods-----------------------------------------------------------------------
  private editProject(event:Event)
  {
    event.preventDefault();

    if(this.projectForm().valid())
    {
      const formData = this.projectForm().value();
      console.log("formData");
      console.log(formData);

      // call edit service
      this.apiService.editProjectInfo(this.projectId!,this.projectForm().value()).subscribe(
      {
        next: (response) => 
        {
          this.projectForm().reset();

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

  private addProject(event:Event)
  {
    event.preventDefault();

    if(this.projectForm().valid())
    {
      const formData = this.projectForm().value();
      console.log("formData");
      console.log(formData);

      // call edit service
      this.apiService.addProject(this.projectForm().value()).subscribe(
      {
        next: (response) => 
        {
          this.projectForm().reset();

          alert('Info was added!');
          console.log(response);

          // this.router.navigate(['/']);
        },
        error: (error) => 
        {
          alert('An error occurred.');
          console.error(error);
        }
      });
    }
  }

  private addCodeSnippet()
  {
    this.projectModel.update((current) => (
    {
      ...current,
      codeSnippets: [
        ...current.codeSnippets,
        {
          title: "",
          language: "",
          code: ""
        }
      ]
    }));
  }

  private removeCodeSnippet(index:number)
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.codeSnippets.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        codeSnippets: updatedInfo.length > 0 ? updatedInfo : [
        {
          title: "",
          language: "",
          code: ""
        }]
      };
    }); 
  }

  private addResponsibilities()
  {
    this.projectModel.update((current) => (
    {
      ...current,
      responsibilities: [
        ...current.responsibilities,
        ""
      ]
    }));
  }

  private deleteResponsibilities(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.responsibilities.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        responsibilities: updatedInfo.length > 0 ? updatedInfo : [""]
      };
    });  
  }

  private addSkill(): void {
    this.projectModel.update((current) => ({
      ...current,
      skills: [
        ...current.skills,
        ""
      ]
    }));
  }

  private deleteSkill(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.skills.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        skills: updatedInfo.length > 0 ? updatedInfo : [""]
      };
    });
  }

  private addProjectFeatures(): void {
    this.projectModel.update((current) => ({
      ...current,
      features: [
        ...current.features,
        ""
      ]
    }));
  }

  private deleteProjectFeatures(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.features.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        features: updatedInfo.length > 0 ? updatedInfo : [""]
      };
    });
  }

  private addChallenges(): void {
    this.projectModel.update((current) => ({
      ...current,
      challenges: [
        ...current.challenges,
        ""
      ]
    }));
  }

  private deleteChallenges(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.challenges.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        challenges: updatedInfo.length > 0 ? updatedInfo : [""]
      };
    });
  }

  private addDecisions(): void {
    this.projectModel.update((current) => ({
      ...current,
      decisions: [
        ...current.decisions,
        ""
      ]
    }));
  }

  private deleteDecisions(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.decisions.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        decisions: updatedInfo.length > 0 ? updatedInfo : [""]
      };
    });
  }

  private addLogUpdates(): void {
    this.projectModel.update((current) => ({
      ...current,
      logUpdates: [
        ...current.logUpdates,
        ""
      ]
    }));
  }

  private deleteLogUpdates(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.logUpdates.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        logUpdates: updatedInfo.length > 0 ? updatedInfo : [""]
      };
    });
  }

  private addFutureUpdates(): void {
    this.projectModel.update((current) => ({
      ...current,
      futureUpdates: [
        ...current.futureUpdates,
        ""
      ]
    }));
  }

  private deleteFutureUpdates(index:number): void 
  {
    this.projectModel.update((current) => 
    {
      const updatedInfo = current.futureUpdates.filter((_, itemIndex) => itemIndex !== index);

      return{
        ...current,
        futureUpdates: updatedInfo.length > 0 ? updatedInfo : [""]
      };
    });
  }

  private deleteProjectInfo(event:Event)
  {
    event.preventDefault();

    if(this.projectId)
    {
      this.apiService.deleteProject(this.projectId).subscribe(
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

  private uploadFiles(event:Event)
  {
     // event.preventDefault();

    // if (!this.selectedFile) 
    // {
    //   alert('Please select an image or PDF file.');
    //   return;
    // }

    const formData = new FormData();
    const formDataList:Array<FormData> = [];

    if(this.mainProjectImgFile)
    {
      formData.append(
      'file',
      this.mainProjectImgFile,
      this.mainProjectImgFile.name);

      formDataList.push(formData);
    }

    if(this.projectVideoFile)
    {
      formData.append(
      'file',
      this.projectVideoFile,
      this.projectVideoFile.name);

      formDataList.push(formData);
    }

    if(this.sysFlowImgFile)
    {
      formData.append(
      'file',
      this.sysFlowImgFile,
      this.sysFlowImgFile.name);

      formDataList.push(formData);
    }
    
    this.apiService.uploadFiles(formDataList).subscribe(
    {
      next: (response) => 
      {
        console.log('File uploaded:', response);

        response.forEach((next)=>
        {
          if(this.mainProjectImgFile)
          {
            if(next.fileName.includes(this.mainProjectImgFile.name))
            {
              this.mainProjectImgFileInfo.set({id:next.id,path:next.fileUrl});
            }
          }
          else if(this.projectVideoFile)
          {
            if(next.fileName.includes(this.projectVideoFile.name))
            {
              this.projectVideoFileInfo.set({id:next.id,path:next.fileUrl});
            }
          }
          else if(this.sysFlowImgFile)
          {
            if(next.fileName.includes(this.sysFlowImgFile.name))
            {
              this.sysFlowImgFileInfo.set({id:next.id,path:next.fileUrl});
            }
          }
        });      

        // this.formatDataToSubmit();

        alert('File(s) uploaded successfully.');

        if(this.pageAction=="edit") this.editProject(event);
        else if(this.pageAction=="add") this.addProject(event);
      },
      error: (error) =>
      {
        console.error('File upload failed:', error);
        alert('File upload failed.');
      }
    });
  }
  //public methods------------------------------------------------------------------------
  public cancelEdit()
  {
    this.router.navigate(['/']);
  }

  public submitProject(event:Event)
  {
    event.preventDefault();

    if(this.mainProjectImgFile || this.projectVideoFile || this.sysFlowImgFile)
    {
      console.log("test condiction1")

      this.uploadFiles(event);
    }
    else if(!this.mainProjectImgFile && !this.projectVideoFile && !this.sysFlowImgFile)
    {
      console.log("test condiction2")

      if(this.pageAction=="edit") this.editProject(event);
      else if(this.pageAction=="add") this.addProject(event);
    }
  }

  public onFileSelected(event: Event): void 
  {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    const idName = input.id;
    console.log(idName);

    if (!file) 
    {
      console.log("no file");
      return;
    }

    const isImage = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const isVideo = file.type === 'video/' || file.name.toLowerCase().endsWith('.mp4');
    let selectedFileType = null;

    if (!isImage && !isPdf && !isVideo) 
    {
      alert('Please select a vaild file format ;image,PDF, video file.');
      input.value = '';
      return;
    }

    if(idName=="mainProjectImgName") 
    {
      console.log("id is mainProjectImgName");

      this.mainProjectImgFile = null;
      this.mainProjectImgFile = file;

      //
      // this.projectVideoFile = null;


    }
    else if(idName=="projectVideoName") 
    {
      console.log("id is projectVideoName");

      this.projectVideoFile = null;
      this.projectVideoFile = file;

    }
    else if(idName=="sysFlowImgName") 
    {
      console.log("id is sysFlowImgName");

      this.sysFlowImgFile = null;
      this.sysFlowImgFile = file;

    }

    // if (isImage) 
    // {
    //   selectedFileType = 'image';

    //   // const reader = new FileReader();

    //   // reader.readAsDataURL(file);
    // } 
    // else if(isPdf)
    // {
    //   selectedFileType = 'pdf';
    // }
    // else //video
    // {
    //   selectedFileType = 'video';
    // }
    // console.log("onFileSelected",selectedFileType)
  }

  public removeSelectedFile(event:Event):void
  {

    const btn = event.target as HTMLButtonElement;
    const idName = btn.id;
    let inputEleId:string = "";

    if(idName=="mainProjectImgBtn") 
    {
      this.mainProjectImgFile = null;
      inputEleId = "mainProjectImgName";
    }
    else if(idName=="projectVideoBtn") 
    {
      this.projectVideoFile = null;
      inputEleId = "projectVideoName";
    }
    else if(idName=="sysFlowImgBtn") 
    {
      this.sysFlowImgFile = null;
      inputEleId = "sysFlowImgName";
    }

    const fileInput = document.getElementById(inputEleId) as HTMLInputElement | null;

    if (fileInput) {
      fileInput.value = '';
    }
  }

  public deleteSavedFile(filePath:string, event:Event)
  {
    event.preventDefault();

    const btn = event.target as HTMLButtonElement;
    const idName = btn.id;

    if(!filePath)
    {
      alert('No file retrieved.');
      return;
    }

    let fileId:string = "";

    if(idName=="mainProjectImgDelBtn") 
    {
      fileId = this.mainProjectImgFileInfo().id;
    }
    else if(idName=="projectVideoDelBtn") 
    {
      fileId = this.projectVideoFileInfo().id;
    }
    else if(idName=="sysFlowImgDelBtn") 
    {
      fileId = this.sysFlowImgFileInfo().id;
    }

    console.log(fileId);

    this.apiService.deleteFile(fileId).subscribe(
    {
      next:(response)=>
      {
        // alert(response);
        console.log(response);
      
        if(idName=="mainProjectImgDelBtn") 
        {
          this.mainProjectImgFileInfo.set({id:'',path:''});
        }
        else if(idName=="projectVideoDelBtn") 
        {
          this.projectVideoFileInfo.set({id:'',path:''});
        }
        else if(idName=="sysFlowImgDelBtn") 
        {
          this.sysFlowImgFileInfo.set({id:'',path:''});
        }

      },
      error:(error)=>
      {
        console.error('File delete failed:', error);
      }
    })
  }

  public deleteProject(event:Event)
  {
     this.deleteProjectInfo(event);
  }
  //
  public addFeature(feature:string)
  {
    switch(feature)
    {
      case "responsibilities": 
        this.addResponsibilities();
        break;

      case "skills": 
        this.addSkill();
        break;

      case "projectFeatures": 
        this.addProjectFeatures();
        break;

      case "challenges": 
        this.addChallenges();
        break;

      case "decisions": 
        this.addDecisions();
        break;

      case "logUpdates": 
        this.addLogUpdates();
        break;

      case "futureUpdates": 
        this.addFutureUpdates();
        break;

      case "codeSnippet": 
        this.addCodeSnippet();
        break;
    }
  }

  public removeFeature(feature:string, index:number)
  {
    switch(feature)
    {
      case "responsibilities": 
        this.deleteResponsibilities(index);
        break;

      case "skills": 
        this.deleteSkill(index);
        break;

      case "projectFeatures": 
        this.deleteProjectFeatures(index);
        break;

      case "challenges": 
        this.deleteChallenges(index);
        break;

      case "decisions": 
        this.deleteDecisions(index);
        break;

      case "logUpdates": 
        this.deleteLogUpdates(index);
        break;

      case "futureUpdates": 
        this.deleteFutureUpdates(index);
        break;

      case "codeSnippet": 
        this.removeCodeSnippet(index);
        break;
    }
  }
  //----------------------------------
  public addToGallery(event:Event)
  {}
  
  public removeGalleryImage(index:number)
  {}

}
